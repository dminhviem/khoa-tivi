// Standalone local speech worker. Only static version-pinned resources leave the
// page as requests. Lesson text stays in this worker. eSpeak NG, GPL-3.0
// https://github.com/echogarden-project/espeak-ng-emscripten
"use strict";
const pkg="@echogarden/espeak-ng-emscripten@0.3.5/";
const hosts=["https://cdn.jsdelivr.net/npm/","https://unpkg.com/"];
async function asset(name,digest){
  for(const host of hosts){
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),30000);
    try{
      const result=await fetch(host+pkg+name,{credentials:"omit",signal:controller.signal,
        mode:"cors",cache:"force-cache",referrerPolicy:"no-referrer",integrity:"sha384-"+digest});
      if(!result.ok)continue;
      const bytes=await result.arrayBuffer();
      const actual=await crypto.subtle.digest("SHA-384",bytes);
      if(btoa(String.fromCharCode(...new Uint8Array(actual)))===digest)return bytes;
    }catch(_){}finally{clearTimeout(timer);}
  }
  throw Error("voice assets");
}
async function init(){
  const [js,data]=await Promise.all([
    asset("espeak-ng.js","JLvmAPor6i3wVrPC+HNHp/qniDdTj0DeVjHR47cLHSAlJoD8vwISNhstgYuNlKaO"),
    asset("espeak-ng.data","9+B4o8Ud2EfWWzyuvmsajiHHZvGDFq8muHdb2rr9Gi3cLCSOezoHMIpD7zEXc8cm")
  ]);
  // The pinned build is an ES module. Adapt its module wrapper and assignment
  // syntax for TV browsers with classic workers. Do this only after verification.
  const src=new TextDecoder().decode(js)
    .replace(/import\.meta\.url/g,JSON.stringify(hosts[0]+pkg+"espeak-ng.js"))
    .replace(/(Module\["\w+"\]|wasmBinaryFile|input|output|error|FS\.createDevice\.major)\?\?=/g,"$1=$1??")
    .replace(/(MEMFS\.ops_table|stream\.getdents)\|\|=/g,"$1=$1||")
    .replace("export default Module;","self.localSynthFactory=Module;");
  const url=URL.createObjectURL(new Blob([src],{type:"application/javascript"}));
  try{importScripts(url);}finally{URL.revokeObjectURL(url);}
  const engine=await self.localSynthFactory({getPreloadedPackage:()=>data});
  return new engine.eSpeakNGWorker();
}
function render(voice,request){
  const {id,lines,tempo}=request;
  const hz=voice.get_samplerate(),parts=[],cues=[];
  let count=0;
  const add=pcm=>{
    count+=pcm.length;
    if(count>hz*150)throw Error("too long");
    parts.push(pcm);
  };
  for(let i=0;i<lines.length;i++){
    const line=lines[i],next=lines[i+1];
    const lang=line.tl==="en"?"en-us":"vi";
    if(voice.set_voice(lang+"+f3")!==0&&voice.set_voice(lang)!==0)throw Error("voice");
    voice.set_rate(Math.round((lang==="vi"?158:147)*tempo));
    if(line.cue!==undefined)cues.push({index:line.cue,at:count/hz});
    voice.synthesize(line.q,(pcm)=>{
      if(pcm&&pcm.length)add(new Int16Array(pcm));
      return 0;
    });
    if(next){
      const gap=line.gap||(line.tl!==next.tl?400:tempo<1?230:95);
      add(new Int16Array(Math.round(hz*gap/1000)));
    }
  }
  if(count<100)throw Error("empty");
  const pcm=new Int16Array(count);let pos=0;
  for(const part of parts){pcm.set(part,pos);pos+=part.length;}
  postMessage({id,hz,cues,pcm},[pcm.buffer]);
}
let voice;
self.onmessage=({data})=>{
  if(!voice)return;
  try{render(voice,data);}catch(_){postMessage({id:data.id,error:true});}
};
init().then(v=>{voice=v;postMessage({ready:true});}).catch(()=>postMessage({error:true}));
