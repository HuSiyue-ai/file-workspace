from pathlib import Path
import tempfile
import unittest
from zipfile import ZipFile

from file_reader import read_file
from word_reader import W


class WordTests(unittest.TestCase):
    def test_word_formatting_escapes_untrusted_text_and_preserves_source(self):
        document = f'''<w:document xmlns:w="{W[1:-1]}"><w:body>
        <w:p><w:pPr><w:pStyle w:val="Heading2"/></w:pPr><w:r><w:t>中文标题</w:t></w:r></w:p>
        <w:p><w:r><w:rPr><w:b/><w:i/></w:rPr><w:t>&lt;script&gt;原文&lt;/script&gt;</w:t></w:r></w:p>
        <w:tbl><w:tr><w:tc><w:tcPr><w:gridSpan w:val="2"/></w:tcPr><w:p><w:r><w:t>合并表格</w:t></w:r></w:p></w:tc></w:tr></w:tbl>
        </w:body></w:document>'''
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / '打开 Word.docx'
            with ZipFile(path, 'w') as package:
                package.writestr('word/document.xml', document)
            before = path.read_bytes()
            data = read_file({'_meta': {'openai/resource': {'path': str(path)}}})['structuredContent']
            self.assertEqual(data['kind'], 'word')
            self.assertIn('<h2>中文标题</h2>', data['html'])
            self.assertIn('<em><strong>&lt;script&gt;原文&lt;/script&gt;</strong></em>', data['html'])
            self.assertIn('<td colspan="2"><p>合并表格</p></td>', data['html'])
            self.assertEqual(path.read_bytes(), before)

    def test_document_xml_does_not_process_entities(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / 'blocked.docx'
            with ZipFile(path, 'w') as package:
                package.writestr('word/document.xml', '<!DOCTYPE doc [<!ENTITY data SYSTEM "file:///private.txt">]><doc>&data;</doc>')
            with self.assertRaisesRegex(ValueError, 'XML 声明'):
                read_file({'_meta': {'openai/resource': {'path': str(path)}}})
