import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {APP_THEMES} from '../src/lib/themeCatalog.js';
test('White Glass is independent and preserves existing theme choices',()=>{
 assert.deepEqual(APP_THEMES.map(t=>t.id),['light','dark','halcyon-glass','white-glass','light-glass','dark-glass']);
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

test('glass scrollbars follow native scrolling only in the two new themes',()=>{
 const source=fs.readFileSync(new URL('../src/lib/glassScrollActivity.js',import.meta.url),'utf8').replace('export function','function');
 class ElementStub {attrs=new Map<string,string>();setAttribute(k:string,v:string){this.attrs.set(k,v);}removeAttribute(k:string){this.attrs.delete(k);}}
 let theme='dark',next=0;const handlers:((event:{target:ElementStub})=>void)[]=[],timers=new Map<number,()=>void>(),cleared:number[]=[];
 const context=vm.createContext({HTMLElement:ElementStub,document:{documentElement:{getAttribute:()=>theme},addEventListener:(name:string,fn:(event:{target:ElementStub})=>void,options:{capture:boolean,passive:boolean})=>{assert.equal(name,'scroll');assert.equal(options.capture,true);assert.equal(options.passive,true);handlers.push(fn);}},setTimeout:(fn:()=>void,delay:number)=>{assert.equal(delay,600);timers.set(++next,fn);return next;},clearTimeout:(id:number|undefined)=>{if(id){cleared.push(id);timers.delete(id);}}});
 vm.runInContext(source+'\ninitGlassScrollActivity();initGlassScrollActivity();',context);
 assert.equal(handlers.length,1,'one listener even if startup repeats');
 const element=new ElementStub();handlers[0]({target:element});assert.equal(element.attrs.size,0,'legacy theme scrolling is untouched');
 for(theme of ['light-glass','dark-glass']){
  handlers[0]({target:element});assert.equal(element.attrs.has('data-glass-scrolling'),true);
  handlers[0]({target:element});assert.ok(cleared.length>0,'continued scrolling resets the hide delay');
  timers.get(next)!();assert.equal(element.attrs.has('data-glass-scrolling'),false);
 }
});
