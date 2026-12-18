const bytes=x=>new Uint8Array(x), concat=a=>new Blob(a).arrayBuffer().then(bytes)
const digest=async b=>Array.from(bytes(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join('')
const u32=n=>bytes([n,n>>>8,n>>>16,n>>>24]),u16=n=>u32(n).slice(0,2)
function wide(s){
 const b=bytes(s.length*2)
 for(let i=0;i<s.length;i++){let c=s.charCodeAt(i);b[i*2]=c;b[i*2+1]=c>>8}
 return b
}
const crcTable=Array.from({length:256},(_,n)=>{
 for(let j=0;j<8;j++) n=(n>>>1)^((n&1)?0xedb88320:0)
 return n
})
function zip(files){
 let local=[],central=[],offset=0
 for(const [path,b] of Object.entries(files)){
  let crc=-1
  for(const v of b)crc=crcTable[(crc^v)&255]^(crc>>>8)
  let name=new TextEncoder().encode(path)
  let common=[u16(20),u16(0),u16(0),u16(0),u16(33),u32(~crc),u32(b.length),u32(b.length),u16(name.length),u16(0)]
  local.push(u32(0x04034b50),...common,name,b)
  central.push(u32(0x02014b50),u16(20),...common,bytes(10),u32(offset),name)
  offset+=30+name.length+b.length
 }
 let count=u16(Object.keys(files).length)
 return new Blob([...local,...central,u32(0x06054b50),u32(0),count,count,u32(new Blob(central).size),u32(offset),u16(0)],{type:'application/zip'})
}
export async function build(files,data,font,license){
 const result={}
 for(const [id,file,offset,size,hash,diff,expected] of data){
  const wd=files[file.toLowerCase()]
  if(!wd)throw Error(file+' がありません。3ファイルを選んでください。')
  const stream=wd.slice(offset,offset+size).stream().pipeThrough(new DecompressionStream('deflate'))
  const b=bytes(await new Response(stream).arrayBuffer())
  if(await digest(b)!==hash)throw Error(file+' のバージョンが異なります。')
  const view=new DataView(b.buffer), read=i=>view.getUint32(i,true)
  let p=12,out=[b.slice(0,p)]
  for(let i=0;i<read(8);i++){
   const a=p;p+=4+read(p)
   out.push(b.subarray(a,p))
   let len=read(p)*2, start=p+4
   p=start+len
   if(!diff[i]){out.push(b.subarray(start-4,p));continue}
   const parts=diff[i].map(x=>typeof x==='string'?wide(x):b.subarray(start+x[0],start+x[0]+x[1]))
   out.push(u32(parts.reduce((s,x)=>s+x.length,0)/2),...parts)
  }
  out.push(b.subarray(p))
  const lan=await concat(out)
  if(await digest(lan)!==expected)throw Error('生成結果を検証できませんでした。')
  result['Language/'+id+'.lan']=lan
 }
 for(const i of ['0','0b','1','1b'])result['Fonts/Index_'+i+'.dat']=font
 result['Fonts/OFL.txt']=license
 return zip(result)
}
