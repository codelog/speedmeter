// Bundles everything into a single index.html: one file to publish, and it opens offline
import {build} from 'esbuild';
import {readFileSync as read,writeFileSync as write,rmSync,cpSync,mkdirSync} from 'node:fs';
const {version}=JSON.parse(read('package.json','utf8'));
const css=['base','layout','start','dialogs','settings','skins'].map(n=>read(`src/css/${n}.css`,'utf8')).join('\n')
  .replace('ORBITRON',()=>read('fonts/orbitron-subset.woff2').toString('base64'));
async function page(out,preview){
  const r=await build({entryPoints:['src/js/main.js'],bundle:true,write:false,format:'iife',target:'es2019',charset:'utf8',
    define:{PREVIEW:String(preview),VERSION:JSON.stringify(version.split('.')[0])}});
  let html=read('src/index.html','utf8').replace('/*CSS*/',()=>css).replace('/*JS*/',()=>r.outputFiles[0].text);
  html=preview?html.replace(/<!--pwa-->[\s\S]*?<!--\/pwa-->\n/,'').replace('<title>Velocímetro GPS</title>',()=>read('src/preview-head.html','utf8').trim())
    :html.replace(/<!--\/?pwa-->\n/g,'');
  rmSync(out,{recursive:true,force:true});mkdirSync(out);
  if(!preview)cpSync('public',out,{recursive:true});
  write(out+'/index.html',html);
}
await page('dist',false);await page('previo',true);
console.log('Listo: dist/ y previo/');
