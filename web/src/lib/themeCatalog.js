// Add chrome themes here; persistence stays in the existing theme preference.
export const APP_THEMES=Object.freeze([
 {id:'light',label:'Light',icon:'sun',preview:['#ffffff','#e2e5ec','#3578ff'],browserColor:'#f4efe0'},
 {id:'dark',label:'Dark',icon:'moon',preview:['#242424','#474747','#7aa7ff'],browserColor:'#121c2c'},
 {id:'halcyon-glass',label:'Halcyon Glass',icon:'layers',preview:['#0e1424','#22344c','#3ad1e0'],browserColor:'#0e1424'},
 {id:'white-glass',label:'White Glass',icon:'layers',preview:['#ffffff','#e8e8e8','#444444'],browserColor:'#f5f5f5'},
 {id:'light-glass',label:'Light Glass',icon:'sun',preview:['#faf9f7','#ffffff','#0067d9'],browserColor:'#faf9f7'},
 {id:'dark-glass',label:'Dark Glass',icon:'moon',preview:['#1c1c1e','#2c2c2e','#0067d9'],browserColor:'#1c1c1e'},
]);
export const themeDefinition=id=>APP_THEMES.find(theme=>theme.id===id);
export const isAppTheme=id=>!!themeDefinition(id);
