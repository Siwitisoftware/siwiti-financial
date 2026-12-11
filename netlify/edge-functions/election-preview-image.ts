const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw5fnPT0BmXbW_7b4S3eHea1xoslMJ9BcsKlLOaj4t28NhnF-BKPDMgkwcKrBl61IrGPA/exec";
function xml(value: unknown): string {
  return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;").replace(/'/g, "&apos;");
}
async function getMeta(token: string, electionNo: string, year: string) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 7000);
  try {
    const response = await fetch(SCRIPT_URL, {
      method: "POST", headers: { "content-type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "electionShareMetaGet", electionToken: token, electionNo, electionYear: year }),
      redirect: "follow", signal: controller.signal
    });
    if (!response.ok) return null;
    const data = await response.json();
    if (data?.status !== "success" || !String(data.accountName || "").trim()) return null;
    return { accountName: String(data.accountName).trim(), electionYear: String(data.electionYear || year) };
  } catch (_error) { return null; }
  finally { clearTimeout(timeout); }
}
type RGB = [number, number, number];
const W = 1200, H = 630;
const FONT: Record<string, string[]> = {
  A:["01110","10001","10001","11111","10001","10001","10001"],B:["11110","10001","10001","11110","10001","10001","11110"],C:["01111","10000","10000","10000","10000","10000","01111"],D:["11110","10001","10001","10001","10001","10001","11110"],E:["11111","10000","10000","11110","10000","10000","11111"],F:["11111","10000","10000","11110","10000","10000","10000"],G:["01111","10000","10000","10111","10001","10001","01111"],H:["10001","10001","10001","11111","10001","10001","10001"],I:["11111","00100","00100","00100","00100","00100","11111"],J:["00111","00010","00010","00010","10010","10010","01100"],K:["10001","10010","10100","11000","10100","10010","10001"],L:["10000","10000","10000","10000","10000","10000","11111"],M:["10001","11011","10101","10101","10001","10001","10001"],N:["10001","11001","10101","10011","10001","10001","10001"],O:["01110","10001","10001","10001","10001","10001","01110"],P:["11110","10001","10001","11110","10000","10000","10000"],Q:["01110","10001","10001","10001","10101","10010","01101"],R:["11110","10001","10001","11110","10100","10010","10001"],S:["01111","10000","10000","01110","00001","00001","11110"],T:["11111","00100","00100","00100","00100","00100","00100"],U:["10001","10001","10001","10001","10001","10001","01110"],V:["10001","10001","10001","10001","10001","01010","00100"],W:["10001","10001","10001","10101","10101","10101","01010"],X:["10001","10001","01010","00100","01010","10001","10001"],Y:["10001","10001","01010","00100","00100","00100","00100"],Z:["11111","00001","00010","00100","01000","10000","11111"],
  0:["01110","10001","10011","10101","11001","10001","01110"],1:["00100","01100","00100","00100","00100","00100","01110"],2:["01110","10001","00001","00010","00100","01000","11111"],3:["11110","00001","00001","01110","00001","00001","11110"],4:["00010","00110","01010","10010","11111","00010","00010"],5:["11111","10000","10000","11110","00001","00001","11110"],6:["01110","10000","10000","11110","10001","10001","01110"],7:["11111","00001","00010","00100","01000","01000","01000"],8:["01110","10001","10001","01110","10001","10001","01110"],9:["01110","10001","10001","01111","00001","00001","01110"],
  ' ':["00000","00000","00000","00000","00000","00000","00000"],'-':["00000","00000","00000","11111","00000","00000","00000"],'.':["00000","00000","00000","00000","00000","00110","00110"],',':["00000","00000","00000","00000","00110","00110","00100"],':':["00000","00110","00110","00000","00110","00110","00000"],'/':["00001","00010","00010","00100","01000","01000","10000"], '&':["01100","10010","10100","01000","10101","10010","01101"]
};
const pixels = new Uint8Array(W * H * 4);
function setPixel(x:number,y:number,c:RGB){ if(x<0||y<0||x>=W||y>=H)return; const i=(y*W+x)*4; pixels[i]=c[0];pixels[i+1]=c[1];pixels[i+2]=c[2];pixels[i+3]=255; }
function rect(x:number,y:number,w:number,h:number,c:RGB){const x0=Math.max(0,Math.floor(x)),y0=Math.max(0,Math.floor(y)),x1=Math.min(W,Math.ceil(x+w)),y1=Math.min(H,Math.ceil(y+h));for(let yy=y0;yy<y1;yy++)for(let xx=x0;xx<x1;xx++)setPixel(xx,yy,c);}
function circle(cx:number,cy:number,r:number,c:RGB,stroke?:RGB,sw=1){const r2=r*r,inner=(r-sw)*(r-sw);for(let y=Math.floor(cy-r);y<=cy+r;y++)for(let x=Math.floor(cx-r);x<=cx+r;x++){const d=(x-cx)*(x-cx)+(y-cy)*(y-cy);if(d<=r2&&(!stroke||d>=inner))setPixel(x,y,stroke&&d>=inner?stroke:c);}}
function line(x1:number,y1:number,x2:number,y2:number,c:RGB,th=3){const n=Math.max(Math.abs(x2-x1),Math.abs(y2-y1));for(let i=0;i<=n;i++){const x=x1+(x2-x1)*i/n,y=y1+(y2-y1)*i/n;rect(x-th/2,y-th/2,th,th,c);}}
function textWidth(text:string,scale:number){return Math.max(0,text.length*6*scale-scale);}
function drawText(text:string,centerX:number,y:number,scale:number,color:RGB){const clean=text.toUpperCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Z0-9 .,:/&-]/g,' ');let x=Math.round(centerX-textWidth(clean,scale)/2);for(const ch of clean){const glyph=FONT[ch]||FONT[' '];for(let row=0;row<7;row++)for(let col=0;col<5;col++)if(glyph[row][col]==='1')rect(x+col*scale,y+row*scale,scale,scale,color);x+=6*scale;}}
function wrap(value:string,maxChars:number,maxLines:number){const words=value.toUpperCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Z0-9 .,:/&-]/g,' ').replace(/\s+/g,' ').trim().split(' ').filter(Boolean);const out:string[]=[];let line='';for(const word of words){const next=line?line+' '+word:word;if(next.length>maxChars&&line){out.push(line);line=word;}else line=next;}if(line)out.push(line);if(out.length>maxLines){out.length=maxLines;out[maxLines-1]=out[maxLines-1].replace(/[.,;:!?-]*$/,'')+'...';}return out.length?out:['KIKUNDI CHAKO'];}
function crc32(data:Uint8Array){let c=0xffffffff;for(const b of data){c^=b;for(let k=0;k<8;k++)c=(c>>>1)^((c&1)?0xedb88320:0);}return(c^0xffffffff)>>>0;}
function chunk(type:string,data:Uint8Array){const t=new TextEncoder().encode(type),out=new Uint8Array(12+data.length);const dv=new DataView(out.buffer);dv.setUint32(0,data.length);out.set(t,4);out.set(data,8);dv.setUint32(8+data.length,crc32(out.subarray(4,8+data.length)));return out;}
function concat(parts:Uint8Array[]){const n=parts.reduce((a,b)=>a+b.length,0),out=new Uint8Array(n);let o=0;for(const p of parts){out.set(p,o);o+=p.length;}return out;}
async function encodePng(){const raw=new Uint8Array(H*(1+W*4));for(let y=0;y<H;y++){const off=y*(1+W*4);raw[off]=0;raw.set(pixels.subarray(y*W*4,(y+1)*W*4),off+1);}const cs=new CompressionStream('deflate');const writer=cs.writable.getWriter();await writer.write(raw);await writer.close();const compressed=new Uint8Array(await new Response(cs.readable).arrayBuffer());const ihdr=new Uint8Array(13);const dv=new DataView(ihdr.buffer);dv.setUint32(0,W);dv.setUint32(4,H);ihdr[8]=8;ihdr[9]=6;ihdr[10]=0;ihdr[11]=0;ihdr[12]=0;return concat([new Uint8Array([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',compressed),chunk('IEND',new Uint8Array())]);}
async function makePng(accountName:string,year:string,electionNo:string){
  // Deep-blue/gold election identity. Group name is deliberately at the TOP and year at the BOTTOM of the image itself.
  for(let y=0;y<H;y++){const t=y/(H-1);const c:RGB=[Math.round(5+3*t),Math.round(24+25*t),Math.round(57+48*t)];rect(0,y,W,1,c);}
  rect(0,0,W,12,[224,177,61]);rect(0,H-12,W,12,[224,177,61]);
  // Decorative diagonal gold ribbons and framing.
  for(let i=0;i<18;i++){line(0,18+i*2,280-i*4,0,[170,119,28],1);line(920+i*4,H-18-i*2,W,H-80-i*2,[170,119,28],1);}
  for(let x=24;x<W-24;x++){setPixel(x,25,[232,191,91]);setPixel(x,H-26,[232,191,91]);}
  // Top group name panel.
  rect(55,42,1090,132,[9,43,91]);rect(55,42,1090,4,[232,191,91]);rect(55,170,1090,4,[232,191,91]);
  const lines=wrap(accountName,27,2);const scale=lines.length===1?7:6;const totalH=lines.length*7*scale+(lines.length-1)*12;let ty=108-totalH/2;
  for(const l of lines){drawText(l,600,ty,scale,[255,255,255]);ty+=7*scale+12;}
  // Election title ribbon.
  drawText('UCHAGUZI WA VIONGOZI',600,194,5,[246,204,91]);
  // Central ballot emblem.
  circle(600,365,112,[9,53,108],[236,190,77],9);circle(600,365,94,[5,34,75],[248,221,151],3);
  // Ballot box.
  rect(515,354,170,88,[232,239,248]);rect(515,354,170,18,[224,174,51]);rect(529,372,142,65,[11,59,116]);
  // Ballot paper and green check.
  rect(566,282,68,86,[250,252,255]);line(579,323,596,341,[14,151,91],9);line(596,341,625,301,[14,151,91],9);
  // People symbol.
  circle(580,398,12,[255,255,255]);circle(620,398,12,[255,255,255]);circle(600,385,13,[255,255,255]);
  rect(562,414,36,13,[255,255,255]);rect(602,414,36,13,[255,255,255]);rect(584,402,32,25,[255,255,255]);
  // Bottom year panel: large, explicit, part of the image.
  rect(400,492,400,86,[218,169,55]);rect(408,500,384,70,[7,35,75]);
  drawText(String(year||'2026'),600,521,8,[255,222,128]);
  drawText('KIUNGO RASMI CHA UCHAGUZI',600,590,2,[255,239,193]);
  return await encodePng();
}
export default async (request: Request) => {
  const url = new URL(request.url);
  const match = url.pathname.match(/^\/election-preview\/([a-f0-9]{16})\/(\d{1,8})\/(20\d{2})\.png$/i);
  if (!match) return new Response("Not found", { status: 404 });
  const token = match[1].toLowerCase();
  const electionNo = String(Number(match[2])).padStart(2, "0");
  const year = match[3];
  const meta = await getMeta(token, electionNo, year);
  if (!meta) return new Response("Election preview unavailable", { status: 404, headers: { "cache-control": "no-store" } });
  try {
    const png = await makePng(meta.accountName, meta.electionYear, electionNo);
    return new Response(png, { status: 200, headers: {
      "content-type": "image/png",
      "content-length": String(png.length),
      "cache-control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
      "x-content-type-options": "nosniff",
      "access-control-allow-origin": "*"
    }});
  } catch (_error) {
    return new Response("Unable to render election image", { status: 500, headers: { "cache-control": "no-store" } });
  }
};
