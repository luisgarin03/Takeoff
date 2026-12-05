import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {APP_THEMES} from '../src/lib/themeCatalog.js';
test('White Glass is independent and preserves existing theme choices',()=>{
 assert.deepEqual(APP_THEMES.map(t=>t.id),['light','dark','halcyon-glass','white-glass']);
 const css=fs.readFileSync(new URL('../src/styles/white-glass.css',import.meta.url),'utf8');
 assert.ok(!css.includes('data-theme="halcyon-glass"'));
 for(const m of css.matchAll(/#([a-f\d]{6})(?:[a-f\d]{2})?\b/gi))assert.equal(m[1].slice(0,2),m[1].slice(2,4),'neutral literal');
 assert.ok(!/filter:\s*(grayscale|invert)/.test(css));
});
test('prepaint restores every theme without a dark flash',()=>{
 const storageKey=fs.readFileSync(new URL('../src/lib/theme.js',import.meta.url),'utf8').match(/const KEY = "([^"]+)"/)![1];
 const code=fs.readFileSync(new URL('../public/theme-init.js',import.meta.url),'utf8');
 for(const theme of APP_THEMES){
  const attributes:Record<string,string>={};const meta:Record<string,string>={};
  vm.runInNewContext(code,{localStorage:{getItem:(key:string)=>key===storageKey?theme.id:null},document:{documentElement:{setAttribute:(k:string,v:string)=>{attributes[k]=v;}},querySelector:()=>({setAttribute:(k:string,v:string)=>{meta[k]=v;}})}});
  assert.equal(attributes['data-theme'],theme.id);assert.equal(meta.content,theme.browserColor);
 }
});
