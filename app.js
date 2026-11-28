const get=id=>document.getElementById(id);
const frames=['before','after'].map(get);
function setup(){
  get('status').textContent='Ready to replay';get('detail').textContent='';
  frames.forEach((frame,i)=>{
    frame.style.width=get('width').value+'px';
    const banner=i===1, fixed=get('layout').selectedIndex===1;
    frame.srcdoc='<style>*{box-sizing:border-box}body{margin:0;font:15px system-ui;color:#173538}main{display:grid;gap:10px;padding:12px;height:182px}input,button{height:32px;width:100%}footer{background:#123c42;color:white;padding:12px;height:52px;position:'+(fixed?'static':'fixed')+';bottom:0;width:100%} :focus{outline:3px solid #a4360c}</style><main><label>Name<input aria-label="Name"></label><label>Course<input aria-label="Course"></label><button>Review application</button></main>'+(banner?'<footer>Deadline · Friday at 17:00</footer>':'');
  });
}
function inspect(doc,element){
  element.focus();const r=element.getBoundingClientRect();let visible=0;
  for(const x of [.05,.5,.95])for(const y of [.05,.5,.95]){
    const top=doc.elementFromPoint(r.left+r.width*x,r.top+r.height*y);if(top && element.contains(top))visible++;
  }
  return api.classify(visible,9);
}
get('run').onclick=()=>{
  const states=frames.map(frame=>[...frame.contentDocument.querySelectorAll('input,button')].map(el=>inspect(frame.contentDocument,el)));
  const labels=['Name','Course','Review application'], first=api.firstHidden(...states);
  get('status').textContent=first<0?'No newly hidden control':'Newly hidden: '+labels[first];
  get('detail').textContent=labels.map((label,i)=>label+'   '+states[0][i]+' → '+states[1][i]).join('\n');
};
get('export').onclick=()=>{
  const script=`const {test,expect}=require('@playwright/test');
test('review stays visible during native keyboard traversal',async({page})=>{
  await page.goto(process.env.DEMO_URL);
  const frame=page.frameLocator('#after');
  await page.selectOption('#layout','Repaired layout');
  await frame.getByLabel('Name').focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  const review=frame.getByRole('button',{name:'Review application'});
  await expect(review).toBeFocused();
  expect(await review.evaluate(el=>{const r=el.getBoundingClientRect();return el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));})).toBe(true);
});`;
  const url=URL.createObjectURL(new Blob([script],{type:'text/javascript'})),a=document.createElement('a');a.href=url;a.download='keyboard.spec.js';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
};
get('layout').onchange=setup;get('width').onchange=setup;setup();
