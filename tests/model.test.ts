import {test} from 'node:test';
import assert from 'node:assert/strict';
import {visibleAt,nextYear,period} from '../src/model.ts';
import fs from 'node:fs';
test('inclusive date filtering at both edges',()=>{assert.equal(visibleAt({start:755,end:763},754),false);assert.equal(visibleAt({start:755,end:763},755),true);assert.equal(visibleAt({start:755,end:763},763),true);assert.equal(visibleAt({start:755,end:763},764),false)});
test('playback never escapes Tang range',()=>{assert.equal(nextYear(906,5),907);assert.equal(nextYear(618,-5),618);assert.equal(period(755),'中唐');assert.equal(period(835),'晚唐')});
test('sample records have valid unique ids, dates and explicit provenance status',()=>{const records=JSON.parse(fs.readFileSync(new URL('../src/data/records.json',import.meta.url),'utf8'));assert.equal(new Set(records.map((r:any)=>r.id)).size,records.length);for(const r of records){assert.equal(r.status,r.layer==='cities'?'draft':'example');assert.ok(r.start>=618&&r.end<=907&&r.start<=r.end);assert.equal(r.coordinates.length,2);assert.deepEqual(r.sources,[])}});
test('no invented historical boundary features',()=>{const data=JSON.parse(fs.readFileSync(new URL('../public/data/boundaries.geojson',import.meta.url),'utf8'));assert.deepEqual(data.features,[])});
