const viewerOptions=document.getElementById('viewer-options');
const sizeSelect=document.getElementById('size');
const customSizeInput=document.getElementById('size-custom');
const customSizeOption=document.getElementById('size-custom-option');
const sizePresets=new Set([...sizeSelect.options].filter(option=>option!==customSizeOption).map(option=>option.value));
function setPreviewFontSize(value){
  const min=Number(customSizeInput.min),max=Number(customSizeInput.max);
  const parsed=Number(value);
  const size=String(Number.isInteger(parsed)&&parsed>0?Math.min(max,Math.max(min,parsed)):16);
  customSizeOption.hidden=sizePresets.has(size);
  if(!customSizeOption.hidden){
    customSizeOption.value=size;
    customSizeOption.textContent=size+' px';
  }
  sizeSelect.value=size;
  customSizeInput.value=size;
  preview.style.fontSize=size+'px';
  scheduleMathLayout();
}
function applyCustomSize(){
  setPreviewFontSize(customSizeInput.valueAsNumber||sizeSelect.value);
}
document.addEventListener('pointerdown',event=>{if(viewerOptions.open&&!viewerOptions.contains(event.target))viewerOptions.open=false;},true);
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&viewerOptions.open){event.preventDefault();event.stopPropagation();viewerOptions.open=false;viewerOptions.querySelector('summary').focus();}},true);
sizeSelect.addEventListener('change',()=>{
  setPreviewFontSize(sizeSelect.value);
  viewerOptions.open=false;
});
customSizeInput.addEventListener('change',applyCustomSize);
customSizeInput.addEventListener('keydown',event=>{
  if(event.key!=='Enter')return;
  event.preventDefault();
  applyCustomSize();
  viewerOptions.open=false;
  viewerOptions.querySelector('summary').focus();
});
setPreviewFontSize(sizeSelect.value);
document.getElementById('refresh').addEventListener('click',()=>viewerOptions.open=false);
window.addEventListener('blur',()=>viewerOptions.open=false);
