// Run from the project root with Node.js 22+. No installed modules needed.
const fs = require('node:fs'), assert = require('node:assert/strict'), vm = require('node:vm')
const html = fs.readFileSync('Nika_Vector.html','utf8')
const script = html.split('<script>')[1].split('</script>')[0]
new vm.Script(script)
const context = vm.createContext({})
vm.runInContext(script.split('const $=id')[0] + '\n' + script.slice(script.indexOf('function stripedRaster('),script.indexOf('function applyPreset(')), context)
const w=640,h=360
const rgba=new Uint8ClampedArray(4*w*h)
for(let y=0;y<h;y++) for(let x=0;x<w;x++){
  const v=Math.sin((x + 25*Math.sin(y/65+x/86) + 18*Math.cos(y/40-x/94))*.18)>0?255:0
  rgba.set([v,v,v,255],(y*w+x)*4)
}
assert.equal(context.stripedRaster(rgba,w,h),true)
const out=context.vector(rgba,w,h,2,.55,10,200,true,0,null,{stripes:true,bridges:true,level:122,local:75,shading:true})
assert(out.subpaths>0)
assert.equal(out.orphans,0)
assert.equal(out.shades,0)
assert.equal(out.svg.includes('id="stripes"'),true)
assert(!/NaN|Infinity|<image|id="shading"/.test(out.svg))
assert.equal(out.svg,fs.readFileSync('examples/waves.svg','utf8'))
console.log(out.objects+' objects, '+out.subpaths+' subpaths, '+(out.lines+out.curves)+' segments')
