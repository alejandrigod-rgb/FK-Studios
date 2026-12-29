// Prepara las imágenes de la web (recorta, reduce y comprime a JPG). Acepta PNG, JPG y WebP.
// Uso, desde "Froku Games":  node node_modules/electron/cli.js "Froku Web/tools/imagenes.cjs"
// Coge de "Froku Web/gemini/" los archivos <id>-fondo.* (16:9) y <id>-portada.* (3:4),
// más los que tengan otro nombre y estén apuntados en tools/nombres.json.
const { app, BrowserWindow } = require('electron');
const fs = require('fs'), path = require('path');
const WEB = path.join(__dirname, '..'), GEM = path.join(WEB, 'gemini');
app.setPath('userData', path.join(require('os').tmpdir(), 'froku-web-img'));
app.whenReady().then(async () => {
  let lista = process.env.LISTA ? JSON.parse(fs.readFileSync(process.env.LISTA, 'utf8')) : null;
  if (!lista) {
    const nombres = JSON.parse(fs.readFileSync(path.join(__dirname, 'nombres.json'), 'utf8'));
    const mapa = {};
    for (const f of fs.readdirSync(GEM)) if (nombres[f]) mapa[nombres[f]] = f;
    for (const f of fs.readdirSync(GEM)) { const m = f.match(/^([a-z-]+-(?:fondo|portada))\.(png|jpe?g|webp)$/i); if (m) mapa[m[1]] = f; }
    lista = Object.entries(mapa).map(([d, f]) => [path.join(GEM, f), d + '.jpg', ...(d.endsWith('fondo') ? [1920, 1080] : [720, 960])]);
  }
  const w = new BrowserWindow({ show: false });
  await w.loadURL('data:text/html,<body>');
  for (const [o, d, W, H] of lista) {
    const tipo = /webp$/i.test(o) ? 'webp' : /png$/i.test(o) ? 'png' : 'jpeg';
    const src = `data:image/${tipo};base64,${fs.readFileSync(o).toString('base64')}`;
    const r = await w.webContents.executeJavaScript(`(async()=>{const im=new Image();im.src=${JSON.stringify(src)};await im.decode();
      const e=Math.min(im.width/${W},im.height/${H}),cw=${W}*e,ch=${H}*e,c=document.createElement('canvas'),k=Math.min(1,e);c.width=Math.round(${W}*k);c.height=Math.round(${H}*k);
      const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,(im.width-cw)/2,(im.height-ch)/2,cw,ch,0,0,c.width,c.height);
      return [im.width+'x'+im.height,c.width+'x'+c.height,c.toDataURL('image/jpeg',.85).split(',')[1]]})()`);
    const b = Buffer.from(r[2], 'base64');
    fs.writeFileSync(path.join(WEB, 'img', d), b);
    console.log(d, r[0], '->', r[1], Math.round(b.length / 1024) + ' KB');
  }
  app.quit();
});
