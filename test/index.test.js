import test from 'node:test'; import assert from 'node:assert/strict';
import {toChinese,fromChinese} from '../src/index.js';
test('toChinese basics',()=>{assert.equal(toChinese(0),'零');assert.equal(toChinese(10),'十');assert.equal(toChinese(15),'十五');assert.equal(toChinese(12345),'一萬二千三百四十五');assert.equal(toChinese(10001),'一萬零一');assert.equal(toChinese(100000000),'一億');});
test('fromChinese basics',()=>{assert.equal(fromChinese('十'),10);assert.equal(fromChinese('一萬二千三百四十五'),12345);assert.equal(fromChinese('兩百'),200);assert.equal(fromChinese('一億'),100000000);});
test('round trip',()=>{for(const n of [1,42,100,101,1000,2026,987654321])assert.equal(fromChinese(toChinese(n)),n);});
test('invalid input throws',()=>{assert.throws(()=>toChinese(-1));assert.throws(()=>fromChinese('abc'));});
