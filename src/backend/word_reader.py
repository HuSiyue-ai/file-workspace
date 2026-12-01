"""Read a bounded subset of Word OOXML without invoking Office or external resources."""
import base64
from html import escape
from pathlib import PurePosixPath
import posixpath
import re
from xml.etree import ElementTree as ET
from zipfile import BadZipFile, ZipFile

from image_reader import image_mime

W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
A = '{http://schemas.openxmlformats.org/drawingml/2006/main}'
R = '{http://schemas.openxmlformats.org/officeDocument/2006/relationships}'
REL = '{http://schemas.openxmlformats.org/package/2006/relationships}'
MAX_WORD_BYTES = 32 * 1024 * 1024
MAX_XML_BYTES = 4 * 1024 * 1024
MAX_IMAGE_BYTES = 8 * 1024 * 1024
MAX_PREVIEW_CHARS = 8 * 1024 * 1024
RASTER_EXTENSIONS = {'.png', '.jpg', '.jpeg', '.gif', '.bmp', '.webp'}
RASTER_TYPES = {'image/png', 'image/jpeg', 'image/gif', 'image/bmp', 'image/webp'}


def parse_xml(package, name, required=False):
    try:
        info = package.getinfo(name)
    except KeyError:
        if required:
            raise ValueError('文件缺少 Word 正文')
        return None
    if info.file_size > MAX_XML_BYTES:
        raise ValueError('Word 正文或样式超出预览大小限制')
    raw = package.read(info).decode('utf-8-sig')
    if re.search(r'<!\s*(?:DOCTYPE|ENTITY)\b', raw, re.I):
        raise ValueError('Word 文件包含不支持的 XML 声明')
    return ET.fromstring(raw)


def value(element, name):
    child = element.find(W + name) if element is not None else None
    return child.get(W + 'val', '') if child is not None else ''


def enabled(element, name):
    child = element.find(W + name) if element is not None else None
    return child is not None and child.get(W + 'val', '1').lower() not in ('0', 'no', 'false', 'off', 'none')


def heading_tag(outline, style):
    if outline in ('0', '1', '2', '3', '4', '5'):
        return 'h' + str(int(outline) + 1)
    match = re.fullmatch(r'(?:heading|标题)\s*([1-6])', style, re.I)
    return 'h' + match[1] if match else 'h1' if style.lower() == 'title' else 'p'


class WordPreview:
    def __init__(self, package):
        self.package = package
        self.remaining = MAX_PREVIEW_CHARS
        self.media_remaining = MAX_IMAGE_BYTES
        relationships = parse_xml(package, 'word/_rels/document.xml.rels')
        styles = parse_xml(package, 'word/styles.xml')
        self.styles = {
            style.get(W + 'styleId'): (value(style.find(W + 'pPr'), 'outlineLvl'), value(style, 'name'))
            for style in styles.findall(W + 'style')
        } if styles is not None else {}
        self.images = {
            rel.get('Id'): rel.get('Target', '')
            for rel in relationships.findall(REL + 'Relationship')
            if rel.get('TargetMode', '').lower() != 'external' and rel.get('Type', '').endswith('/image')
        } if relationships is not None else {}

    def limited(self, text):
        self.remaining -= len(text)
        if self.remaining < 0:
            raise ValueError('Word 预览内容超出大小限制')
        return text

    def drawing(self, element):
        blip = element.find('.//' + A + 'blip')
        target = self.images.get(blip.get(R + 'embed')) if blip is not None else None
        if not target or '\\' in target or ':' in target:
            return ''
        path = posixpath.normpath(target.lstrip('/') if target.startswith('/') else 'word/' + target)
        media = PurePosixPath(path)
        if not path.startswith('word/media/') or media.suffix.lower() not in RASTER_EXTENSIONS:
            return ''
        try:
            info = self.package.getinfo(path)
            if info.file_size <= 0 or info.file_size > self.media_remaining:
                return ''
            data = self.package.read(info)
            mime = image_mime(media, data)
        except (KeyError, ValueError):
            return ''
        if mime not in RASTER_TYPES:
            return ''
        self.media_remaining -= info.file_size
        encoded = base64.b64encode(data).decode('ascii')
        return self.limited(f'<img alt="Word 内嵌图片" data-word-image-src="data:{mime};base64,{encoded}">')

    def run(self, element):
        pieces = []
        for child in element:
            name = child.tag
            if name == W + 't':
                pieces.append(self.limited(escape(child.text or '')))
            elif name in (W + 'br', W + 'cr'):
                pieces.append(self.limited('<br>'))
            elif name == W + 'tab':
                pieces.append(self.limited('&#9;'))
            elif name == W + 'drawing':
                pieces.append(self.drawing(child))
        content = ''.join(pieces)
        properties = element.find(W + 'rPr')
        for name, tag in (('b', 'strong'), ('i', 'em'), ('u', 'u'), ('strike', 's')):
            if enabled(properties, name):
                self.limited(f'<{tag}></{tag}>')
                content = f'<{tag}>{content}</{tag}>'
        vertical = value(properties, 'vertAlign')
        if vertical in ('subscript', 'superscript'):
            tag = 'sub' if vertical == 'subscript' else 'sup'
            self.limited(f'<{tag}></{tag}>')
            content = f'<{tag}>{content}</{tag}>'
        return content

    def paragraph(self, element):
        properties = element.find(W + 'pPr')
        style = value(properties, 'pStyle')
        outline, style_name = self.styles.get(style, ('', style))
        tag = heading_tag(value(properties, 'outlineLvl') or outline, style_name)
        fragments = []
        # Scope runs to this paragraph. Field instructions and tracked deletions are skipped.
        for child in element:
            if child.tag == W + 'r':
                fragments.append(self.run(child))
            elif child.tag in (W + 'hyperlink', W + 'ins', W + 'fldSimple'):
                fragments.extend(self.run(run) for run in child.findall(W + 'r'))
        content = ''.join(fragments)
        if properties is not None and properties.find(W + 'numPr') is not None:
            content = self.limited('• ') + content
        self.limited(f'<{tag}></{tag}>')
        return f'<{tag}>{content or "<br>"}</{tag}>'

    def blocks(self, container, depth=0):
        if depth >= 12:
            return ''
        rendered = []
        for element in container:
            if element.tag == W + 'p':
                rendered.append(self.paragraph(element))
            elif element.tag == W + 'tbl':
                self.limited('<table><tbody></tbody></table>')
                rows = []
                for row in element.findall(W + 'tr'):
                    self.limited('<tr></tr>')
                    cells = []
                    for cell in row.findall(W + 'tc'):
                        span = value(cell.find(W + 'tcPr'), 'gridSpan')
                        attr = f' colspan="{int(span)}"' if re.fullmatch(r'[1-9][0-9]?', span) else ''
                        self.limited(f'<td{attr}></td>')
                        cells.append(f'<td{attr}>{self.blocks(cell, depth + 1)}</td>')
                    rows.append('<tr>' + ''.join(cells) + '</tr>')
                rendered.append('<table><tbody>' + ''.join(rows) + '</tbody></table>')
            elif element.tag == W + 'sdt':
                content = element.find(W + 'sdtContent')
                if content is not None:
                    rendered.append(self.blocks(content, depth + 1))
        return ''.join(rendered)


def read_word(path):
    if path.stat().st_size > MAX_WORD_BYTES:
        raise ValueError('Word 文件超过 32 MB，请用系统默认应用打开')
    try:
        with ZipFile(path) as package:
            body = parse_xml(package, 'word/document.xml', required=True).find(W + 'body')
            if body is None:
                raise ValueError('文件缺少 Word 正文')
            return WordPreview(package).blocks(body)
    except (BadZipFile, ET.ParseError, UnicodeError, RuntimeError, NotImplementedError) as error:
        raise ValueError('Word 文件可能损坏或已加密，请用系统默认应用打开') from error
