import test from 'node:test';
import assert from 'node:assert/strict';
import {searchProducts,cleanCart,orderMessage,whatsappUrl} from '../src/utils/catalogue.mjs';
const products=[{id:'a',name:'Brake Pads',part:'DEMO-03-001',oem:'SAMPLE-3001',category:'Braking Systems',make:'Toyota',model:'Corolla'},{id:'b',name:'Oil Filter',part:'DEMO-09-001',oem:'SAMPLE-9001',category:'Filters',make:'Nissan',model:'Patrol'}];
test('search supports partial and normalized part and OEM references',()=>{assert.equal(searchProducts(products,'demo030').length,1);assert.equal(searchProducts(products,'SAMPLE-300').length,1);assert.equal(searchProducts(products,'brake')[0].id,'a');});
test('combined vehicle and category filters and empty states',()=>{assert.equal(searchProducts(products,'','Braking Systems','Toyota','Corolla').length,1);assert.equal(searchProducts(products,'','Braking Systems','Nissan').length,0);assert.equal(searchProducts(products,'missing').length,0);});
test('stored cart rejects corrupt, stale and duplicate rows',()=>{assert.deepEqual(cleanCart([{id:'a',qty:2},{id:'a',qty:3},{id:'b',qty:-1},{id:'unknown',qty:4},null],['a','b']),[{id:'a',qty:2}]);assert.deepEqual(cleanCart({},['a']),[]);});
test('WhatsApp structured order includes quantities and customer and encodes text',()=>{const msg=orderMessage([{name:'Brake Pads',part:'DEMO-03-001',qty:3}],{Name:'A & B'});assert.match(msg,/Quantity: 3/);assert.match(msg,/Name: A & B/);assert.equal(whatsappUrl('',msg),null);assert.equal(new URL(whatsappUrl('+971 50 123 4567',msg)).searchParams.get('text'),msg);});
