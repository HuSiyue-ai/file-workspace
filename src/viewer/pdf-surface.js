// PDFium renders nearby pages on demand. Empty pages reserve their original dimensions.
const pdfSurface=(()=>{
  const el=id=>document.getElementById(id);
  const panel=el('pdf-view'),stage=el('pdf-stage'),pages=el('pdf-pages');
  const zoomSelect=el('pdf-zoom'),customZoom=el('pdf-zoom-custom');
  let doc=null,page=1,rows=[],zoom='fit-width',scale=1,maxWidth=1;
  let epoch=0,searchEpoch=0,query='',searching=false,frame=0,zoomTimer=0,lastWidth=0;
  let wanted=[],inFlight=false;

  function clear(){
    ++epoch;++searchEpoch;cancelAnimationFrame(frame);clearTimeout(zoomTimer);
    doc=null;page=1;rows=[];wanted=[];retained.clear();frame=0;zoomTimer=0;searching=false;lastWidth=0;
    panel.hidden=true;
    pages.replaceChildren();el('pdf-results').replaceChildren();el('pdf-results').hidden=true;
    el('pdf-search-status').textContent='';el('pdf-search-button').textContent='搜索';
  }
  async function call(action,args={}){
    const result=await request('tools/call',{name:'read_pdf_preview',arguments:{path:doc.path,revision:doc.revision,action,...args}});
    if(result.isError)throw new Error(result.content?.find(x=>x.type==='text')?.text||'PDF 读取失败');
    return result.structuredContent||{};
  }
  function fitWidth(){return Math.max(.05,(stage.clientWidth-24)/maxWidth);}
  function setPage(number){
    if(page!==number){page=number;updateBookmark();}
    el('pdf-prev').disabled=page<=1;
    el('pdf-next').disabled=page>=rows.length;
    if(document.activeElement!==el('pdf-page')||Number(el('pdf-page').value)!==page)el('pdf-page').value=String(page);
  }
  function pageAt(y){
    let low=0,high=rows.length-1;
    while(low<high){
      const middle=(low+high)>>1;
      const paper=rows[middle].paper;
      if(paper.offsetTop+paper.offsetHeight<y)low=middle+1;
      else high=middle;
    }
    return low;
  }
  function schedulePages(){
    if(!doc||frame)return;
    frame=requestAnimationFrame(()=>{
      frame=0;
      const top=stage.scrollTop,bottom=top+stage.clientHeight;
      const first=pageAt(top),last=pageAt(bottom);
      const current=pageAt(top+Math.min(stage.clientHeight*.3,140));
      setPage(current+1);
      const candidates=[];
      for(let i=Math.max(first-1,0);i<=Math.min(last+1,rows.length-1);i++)candidates.push(i);
      wanted=candidates.sort((a,b)=>Math.abs(a-current)-Math.abs(b-current)).slice(0,12).map(index=>rows[index]);
      const windowRows=new Set(wanted);
      for(const row of retained){
        if(windowRows.has(row))continue;
        row.paper.replaceChildren();row.key=null;retained.delete(row);
      }
      if(!zoomTimer)paintNext();
    });
  }
  const retained=new Set();
  async function paintNext(){
    if(!doc||inFlight||zoomTimer)return;
    const resolution=Math.max(.2,Math.min(4,scale*(window.devicePixelRatio||1)));
    const key=resolution.toFixed(3)+'|'+query;
    const row=wanted.find(item=>item.key!==key);
    if(!row)return;
    const token=epoch;
    inFlight=true;
    try{
      const data=await call('page',{page:row.number,scale:resolution,query});
      if(token!==epoch||!wanted.includes(row))return;
      if(!data.blob||!['image/png','image/jpeg'].includes(data.mimeType))throw new Error('未收到 PDF 页面图像');
      const image=document.createElement('img'),highlights=document.createElement('div');
      image.src='data:'+data.mimeType+';base64,'+data.blob;
      image.alt='PDF 第 '+row.number+' 页';
      await image.decode();
      if(token!==epoch||!wanted.includes(row))return;
      highlights.className='pdf-highlights';
      for(const box of data.boxes||[]){
        if(box.length!==4||!box.every(Number.isFinite))continue;
        const mark=document.createElement('span');
        [mark.style.left,mark.style.top,mark.style.width,mark.style.height]=box.map(value=>(value*100)+'%');
        highlights.append(mark);
      }
      row.paper.replaceChildren(image,highlights);
      row.key=key;retained.add(row);
    }catch(error){
      if(token!==epoch||!wanted.includes(row))return;
      const message=document.createElement('p');
      message.className='pdf-page-error';
      message.textContent='第 '+row.number+' 页：'+error.message;
      row.paper.replaceChildren(message);row.key=key;retained.add(row);
    }finally{
      inFlight=false;
      paintNext();
    }
  }
  function goToPage(number){
    if(!doc)return;
    const target=Math.max(1,Math.min(rows.length,Math.round(Number(number))||1));
    stage.scrollTop=rows[target-1].paper.offsetTop-12;
    setPage(target);
    schedulePages();
  }
  function applyZoom(mode,x=stage.clientWidth/2,y=stage.clientHeight/2){
    if(!doc)return;
    const bounds=stage.getBoundingClientRect(),row=rows[pageAt(stage.scrollTop+y)];
    const before=row.paper.getBoundingClientRect();
    const rx=(bounds.left+x-before.left)/before.width;
    const ry=(bounds.top+y-before.top)/before.height;
    zoom=mode;
    scale=mode==='fit-width'?fitWidth():mode;
    pages.style.setProperty('--pdf-scale',scale);
    const after=row.paper.getBoundingClientRect();
    stage.scrollLeft+=after.left+rx*after.width-bounds.left-x;
    stage.scrollTop+=after.top+ry*after.height-bounds.top-y;
    updateZoomControl();
    clearTimeout(zoomTimer);
    zoomTimer=setTimeout(()=>{zoomTimer=0;schedulePages();},150);
    schedulePages();
  }
  function updateZoomControl(){
    const value=String(zoom);
    const preset=Array.from(zoomSelect.options).some(option=>option!==customZoom&&option.value===value);
    customZoom.hidden=preset;
    if(!preset){customZoom.value=value;customZoom.textContent=Math.round(scale*100)+'%';}
    zoomSelect.value=value;
  }
  function stepZoom(factor,x,y){
    applyZoom(Math.min(4,Math.max(.2,Math.round(scale*factor*1000)/1000)),x,y);
  }
  function updateBookmark(){
    let current=null;for(const entry of outlineEntries)if(entry.pdfPage<=page)current=entry;
    if(current)markOutlineCurrent(current);
  }
  function buildOutline(items){
    clearOutline();const stack=[];
    for(const item of items||[]){
      const li=document.createElement('li'),button=document.createElement('button'),children=document.createElement('ul'),details=document.createElement('details'),summary=document.createElement('summary');
      const level=Math.max(1,Math.min(12,Number(item.level)||1));while(stack.length&&stack.at(-1).level>=level)stack.pop();
      const parent=stack.at(-1);(parent?parent.children:outlineList).append(li);
      if(parent&&!parent.hasChildren){parent.hasChildren=true;parent.li.replaceChildren(parent.details);parent.summary.append(parent.button);parent.details.append(parent.summary,parent.children);parent.entry.details=parent.details;}
      button.type='button';button.className='outline-link';button.textContent=item.title||'未命名书签';button.title='第 '+item.page+' 页';button.addEventListener('click',()=>goToPage(item.page));li.append(button);details.open=true;
      const entry={button,details:null,pdfPage:item.page};outlineEntries.push(entry);stack.push({level,li,button,children,details,summary,entry,hasChildren:false});
    }
    outlineMessage.textContent=outlineEntries.length?'':'这个 PDF 没有内置书签。';updateBookmark();
  }
  function show(data){
    clear();doc=data;zoom='fit-width';query='';panel.hidden=false;
    const fragment=document.createDocumentFragment();
    maxWidth=1;
    for(let index=0;index<doc.pageCount;index++){
      const [width,height]=doc.pageSizes?.[index]||[doc.pageWidth,doc.pageHeight];
      const paper=document.createElement('div');
      paper.className='pdf-paper';
      paper.style.setProperty('--pdf-page-width',width+'px');
      paper.style.aspectRatio=width+' / '+height;
      paper.setAttribute('aria-label','第 '+(index+1)+' 页');
      rows.push({number:index+1,paper,key:null});
      maxWidth=Math.max(maxWidth,width);
      fragment.append(paper);
    }
    pages.append(fragment);
    scale=fitWidth();
    pages.style.setProperty('--pdf-scale',scale);
    lastWidth=stage.clientWidth;
    stage.scrollTop=stage.scrollLeft=0;
    el('pdf-page').max=String(rows.length);el('pdf-page-count').textContent='/ '+rows.length;
    el('pdf-search').value='';
    buildOutline(doc.outline);setPage(1);updateZoomControl();schedulePages();
  }
  async function search(){
    if(!doc)return;
    if(searching){++searchEpoch;searching=false;el('pdf-search-button').textContent='搜索';el('pdf-search-status').textContent='已停止搜索。';return;}
    query=el('pdf-search').value.trim();schedulePages();el('pdf-results').replaceChildren();el('pdf-results').hidden=true;
    if(!query){el('pdf-search-status').textContent='请输入要查找的文字。';return;}
    const token=++searchEpoch,currentEpoch=epoch;searching=true;el('pdf-search-button').textContent='停止';let start=1,count=0,total=0,first=null;
    try{
      while(start&&doc&&currentEpoch===epoch&&token===searchEpoch){
        const data=await call('search',{page:start,query});if(currentEpoch!==epoch||token!==searchEpoch)return;
        for(const match of data.matches||[]){
          if(count>=200)break;const option=document.createElement('option');option.value=String(match.page);option.textContent='第 '+match.page+' 页 · '+match.count+' 处';el('pdf-results').append(option);count++;total+=match.count;if(first===null)first=match.page;
        }
        el('pdf-results').hidden=!count;el('pdf-search-status').textContent='已查找 '+data.scanned+' / '+doc.pageCount+' 页，找到 '+total+' 处';
        if(count>=200){el('pdf-search-status').textContent+='（仅列出前 200 个命中页）';break;}start=data.nextPage;
      }
      if(!count)el('pdf-search-status').textContent='没有找到文字。扫描图片型 PDF 暂不支持 OCR 搜索。';
      if(first!==null&&currentEpoch===epoch&&token===searchEpoch)goToPage(first);
    }catch(e){if(currentEpoch===epoch&&token===searchEpoch)el('pdf-search-status').textContent='搜索失败：'+e.message;}
    finally{if(currentEpoch===epoch&&token===searchEpoch){searching=false;el('pdf-search-button').textContent='搜索';}}
  }
  el('pdf-prev').addEventListener('click',()=>goToPage(page-1));
  el('pdf-next').addEventListener('click',()=>goToPage(page+1));
  el('pdf-page').addEventListener('change',event=>goToPage(event.target.value));
  el('pdf-page').addEventListener('keydown',event=>{
    if(event.key==='Enter'){event.preventDefault();goToPage(event.target.value);}
  });
  zoomSelect.addEventListener('change',event=>applyZoom(event.target.value==='fit-width'?'fit-width':Number(event.target.value)));
  el('pdf-zoom-in').addEventListener('click',()=>stepZoom(1.2));
  el('pdf-zoom-out').addEventListener('click',()=>stepZoom(1/1.2));
  el('pdf-search-form').addEventListener('submit',event=>{event.preventDefault();search();});
  el('pdf-results').addEventListener('change',event=>goToPage(event.target.value));
  stage.addEventListener('scroll',schedulePages,{passive:true});
  stage.addEventListener('wheel',event=>{
    if(!doc||!event.ctrlKey)return;
    event.preventDefault();
    const bounds=stage.getBoundingClientRect(),pixels=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?stage.clientHeight:1);
    stepZoom(Math.exp(-Math.max(-300,Math.min(300,pixels))*.002),event.clientX-bounds.left,event.clientY-bounds.top);
  },{passive:false});
  const resizeObserver=typeof ResizeObserver==='undefined'?null:new ResizeObserver(()=>{
    if(!doc||Math.abs(stage.clientWidth-lastWidth)<2)return;
    lastWidth=stage.clientWidth;
    if(zoom==='fit-width')applyZoom(zoom);
    else schedulePages();
  });
  resizeObserver?.observe(stage);
  function dispose(){clear();resizeObserver?.disconnect();}
  return {clear,show,dispose};
})();
