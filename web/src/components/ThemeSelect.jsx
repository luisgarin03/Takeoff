import React,{useEffect,useRef,useState} from 'react';
import {Button} from './ui/button.jsx';
import {Icon} from '../brand/icons.jsx';
import {APP_THEMES,themeDefinition} from '../lib/themeCatalog.js';
import {setTheme} from '../lib/theme.js';
import './themeSelect.css';
function ThemeIcon({name}){
 if(name==='layers')return <Icon name="layers" size={15}/>;
 return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">{name==='sun'?<><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>:<path d="M21 13A9 9 0 0 1 11 3 9 9 0 1 0 21 13Z"/>}</svg>;
}
function Preview({colors}){return <span className="theme-select-preview" aria-hidden="true">{colors.map(color=><span key={color} style={{background:color}}/>)}</span>;}
export default function ThemeSelect({value}){
 const [open,setOpen]=useState(false),[index,setIndex]=useState(0);const root=useRef(null),trigger=useRef(null),options=useRef([]);
 const active=themeDefinition(value)||APP_THEMES[0];
 useEffect(()=>{if(!open)return;const close=e=>{if(!root.current?.contains(e.target))setOpen(false);};document.addEventListener('pointerdown',close,true);options.current[index]?.focus();return()=>document.removeEventListener('pointerdown',close,true);},[open,index]);
 const choose=id=>{setTheme(id);setOpen(false);trigger.current?.focus();};
 return <div className="theme-select" ref={root}>
 <Button ref={trigger} variant="outline" className="theme-select-trigger" role="combobox" aria-label="App theme" aria-expanded={open} aria-controls="app-theme-options" aria-haspopup="listbox" onClick={()=>{setIndex(APP_THEMES.findIndex(t=>t.id===value));setOpen(!open);}} onKeyDown={e=>{if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();setIndex(APP_THEMES.findIndex(t=>t.id===value));setOpen(true);}}}><ThemeIcon name={active.icon}/><span>{active.label}</span><Preview colors={active.preview}/><Icon name="chevronDown" size={12}/></Button>
 {open&&<div id="app-theme-options" className="theme-select-options" role="listbox" aria-label="App themes" onKeyDown={e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();setOpen(false);trigger.current?.focus();}else if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){e.preventDefault();setIndex(e.key==='Home'?0:e.key==='End'?APP_THEMES.length-1:(index+(e.key==='ArrowDown'?1:-1)+APP_THEMES.length)%APP_THEMES.length);}else if(e.key==='Tab')setOpen(false);}}>
 {APP_THEMES.map((theme,i)=><Button ref={el=>{options.current[i]=el;}} key={theme.id} variant="ghost" role="option" aria-selected={value===theme.id} tabIndex={index===i?0:-1} onClick={()=>choose(theme.id)}><ThemeIcon name={theme.icon}/><span>{theme.label}</span><Preview colors={theme.preview}/><span className="theme-select-check">{value===theme.id&&<Icon name="check" size={14}/>}</span></Button>)}
 </div>}
 </div>;
}
