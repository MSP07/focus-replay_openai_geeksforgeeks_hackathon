'use strict';
function classify(visible,total) {
  if (total <= 0 || visible < 0 || visible > total) throw Error('Invalid visibility measurement');
  if (visible === 0) return 'hidden';
  return visible === total ? 'visible' : 'partial';
}
function firstHidden(before,after) {
  return after.findIndex((state,i)=>state==='hidden' && before[i]!=='hidden');
}
const api={title:'Focus Replay',classify,firstHidden};
if(typeof module!=='undefined') module.exports=api;
