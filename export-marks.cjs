const fs=require('node:fs')
const babel=require('@babel/core')
const React=require('react')
const {renderToStaticMarkup}=require('react-dom/server')
const {code}=babel.transformFileSync('src/components/Home/Insignia.jsx',{presets:['@babel/preset-react'],plugins:['@babel/plugin-transform-modules-commonjs']})
const mod={}
new Function('exports','require',code)(mod,require)
fs.mkdirSync('../emblems',{recursive:true})
for(const [key,mark] of Object.entries(mod.marks)){
 const svg=React.createElement('svg',{xmlns:'http://www.w3.org/2000/svg',viewBox:'0 0 80 80',width:80,height:80,fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinejoin:'round',strokeLinecap:'round'},mark)
 fs.writeFileSync('../emblems/'+key+'.svg',renderToStaticMarkup(svg))
}
