const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
class Element{
 constructor(){this.hidden=false;this.style={setProperty(){}};this.children=[];this.events={};this.value='';this.textContent='';this.clientWidth=600;this.clientHeight=500;this.scrollTop=0;this.scrollLeft=0;this.offsetTop=0;this.offsetHeight=600;this.attrs={};this.options=[];}
 addEventListener(n,f){(this.events[n]??=[]).push(f);}
 setAttribute(n,v){this.attrs[n]=v;}
 append(...children){for(const child of children){if(child.fragment)this.append(...child.children);else{child.offsetTop=12+this.children.length*612;this.children.push(child);}}}
 replaceChildren(...children){this.children=[];this.append(...children);}
 decode(){return Promise.resolve();}
 emit(n,event={}){for(const fn of this.events[n]||[])fn({preventDefault(){},...event});}
}
const elements=new Map(),el=id=>{if(!elements.has(id))elements.set(id,new Element());return elements.get(id);},calls=[];
const ctx={document:{getElementById:el,createElement:()=>new Element(),createDocumentFragment:()=>Object.assign(new Element(),{fragment:true})},window:{devicePixelRatio:1},
 outlineEntries:[],outlineList:new Element(),outlineMessage:new Element(),setTimeout,clearTimeout,
 requestAnimationFrame:fn=>setTimeout(fn,0),cancelAnimationFrame:clearTimeout,
 clearOutline(){ctx.outlineEntries=[];ctx.outlineList.replaceChildren();},markOutlineCurrent(){},
 request:(method,params)=>new Promise(resolve=>calls.push({method,params,resolve}))};
vm.createContext(ctx);vm.runInContext(fs.readFileSync(__dirname+'/../src/viewer/pdf-surface.js','utf8'),ctx);
const run=s=>vm.runInContext(s,ctx);
const info=name=>({path:'C:/'+name+'.pdf',revision:'r',pageCount:2,pageWidth:600,pageHeight:800,outline:[]});
const page=blob=>({structuredContent:{mimeType:'image/png',blob,boxes:[]}});
async function waitFor(predicate){
 for(let i=0;i<30;i++){if(predicate())return;await new Promise(resolve=>setTimeout(resolve,5));}
 assert.fail('timed out waiting for PDF render');
}
async function main(){
 ctx.first=info('first');ctx.second=info('second');
 run('pdfSurface.show(first)');
 await waitFor(()=>calls.length===1);
 run('pdfSurface.show(second)');
 const row=()=>el('pdf-pages').children[0];
 await waitFor(()=>run('!!pdfSurface'));
 calls[0].resolve(page('OLD'));
 await waitFor(()=>calls.length===2);
 assert.equal(calls[1].params.arguments.path,'C:/second.pdf');
 assert.equal(row().children.length,0);
 calls[1].resolve(page('NEW'));
 await waitFor(()=>row().children[0]?.src);
 assert.equal(row().children[0].src,'data:image/png;base64,NEW');
 assert.equal(el('pdf-page').value,'1');
 await waitFor(()=>calls.length===3);
 assert.equal(calls[2].params.arguments.page,2);
 calls[2].resolve({isError:true,content:[{type:'text',text:'页面错误'}]});
 const failed=()=>el('pdf-pages').children[1].children[0];
 await waitFor(failed);
 assert.match(failed().textContent,/页面错误/);
 el('pdf-next').emit('click');
 assert.equal(el('pdf-stage').scrollTop,612);
 assert.equal(el('pdf-page').value,'2');
 assert.equal(row().children[0].src,'data:image/png;base64,NEW','other pages retain their own raster');
 el('pdf-search').value='needle';el('pdf-search-form').emit('submit');
 const search=calls.find(call=>call.params.arguments.action==='search');
 run('pdfSurface.clear()');
 search.resolve({structuredContent:{matches:[{page:2,count:1}],scanned:2,nextPage:null}});
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(el('pdf-view').hidden,true);
 assert.equal(el('pdf-pages').children.length,0);
 assert.equal(el('pdf-results').children.length,0);
 console.log('PASS: continuous page navigation, stale raster and search suppression, and page-local errors');
}
main().catch(error=>{console.error(error);process.exitCode=1;});
