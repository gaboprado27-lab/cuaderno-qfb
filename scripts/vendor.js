const fs=require('fs'),path=require('path');
const out=path.join(__dirname,'..','vendor');fs.mkdirSync(out,{recursive:true});
const nm=p=>path.join(__dirname,'..','node_modules',p);
for(const [s,d] of [['pdfjs-dist/build/pdf.min.js','pdf.min.js'],['pdfjs-dist/build/pdf.worker.min.js','pdf.worker.min.js'],['three/build/three.min.js','three.min.js'],['three/examples/js/controls/OrbitControls.js','OrbitControls.js']]){fs.copyFileSync(nm(s),path.join(out,d));console.log('copiado',d)}
const f=path.join(__dirname,'..','index.html');let h=fs.readFileSync(f,'utf8');
fs.writeFileSync(f,h.replace('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js','vendor/pdf.worker.min.js'));
