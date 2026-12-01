const test = require('node:test');
const assert = require('node:assert/strict');
const api = require('./core.js');
test('first newly fully covered control is identified',()=>assert.equal(api.firstHidden(['visible','visible'],['visible','hidden']),1));
test('partial coverage and previously covered controls are distinguished',()=>assert.equal(api.firstHidden(['hidden','visible'],['hidden','partial']),-1));
test('coverage classifications include edge cases',()=>{assert.equal(api.classify(0,9),'hidden');assert.equal(api.classify(3,9),'partial');assert.equal(api.classify(9,9),'visible')});
