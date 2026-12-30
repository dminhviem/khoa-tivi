// Shared, deterministic projection of the same study journal on TV and phone.
const Study = (() => {
  "use strict";
  const root = "https://khoa-tivi-default-rtdb.asia-southeast1.firebasedatabase.app/hoc_tap";
  const profiles = {be1_lop1:"Bé lớp 1", be2_lop4:"Bé lớp 4"};
  const names = {toan:"Toán",vi:"Tiếng Việt",tv:"Tiếng Việt",en:"Tiếng Anh",khoahoc:"Khoa học",other:"Khác"};
  const pets = {cat:"Mèo Mây",rabbit:"Thỏ Bông",dragon:"Rồng Lá"};
  const goods = {
    bow:["Nơ hồng",4,"hat"], crown:["Vương miện",10,"hat"],
    flowers:["Vườn hoa",5,"yard"], stars:["Đêm sao",8,"sky"], house:["Nhà gỗ",12,"home"],
    scarf:["Khăn 7 ngày",0,"hat"]
  };
  const DAY = 86400000;
  const day = (t=Date.now()) => Math.floor((t+7*3600000)/DAY);
  const label = n => new Date(n*DAY).toISOString().slice(5,10).split("-").reverse().join("/");
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[x]);
  const own = (obj,key) => Object.prototype.hasOwnProperty.call(obj,key);
  const subject = s => s==="tv"?"vi":own(names,s)?s:"other";
  const entries = obj => Object.keys(obj||{}).filter(k=>obj[k] && typeof obj[k]==="object");
  const validPID = pid => { if (!own(profiles,pid)) throw Error("Hồ sơ không hợp lệ"); };
  function project(pid,old,events,now=Date.now()){
    validPID(pid);
    const today=day(now);
    const s={pid,points:0,level:0,food:0,fed:0,gems:0,pet:null,owned:{},wear:{},rewards:[],claims:[],
      rows:[],byDay:{},streak:0,best:0,bossWins:0,legacy:0,reviews:0};
    const questions=new Map();
    function bucket(d){
      return s.byDay[d] || (s.byDay[d]={count:0,right:0,boss:0,tries:0,earned:0});
    }
    function addRow(id,r,legacy){
      const row={...r,id,legacy,subject:subject(r.subject),createdAt:Number(r.createdAt)||0,
        isCorrect:r.isCorrect===true && !["timeout","wrong"].includes(r.reason),
        reviewed:false, due:Number(r.nextReviewAt)||0};
      row.independent=row.isCorrect && !r.wrongCount && !r.hinted;
      s.rows.push(row);
      questions.set(id,row);
      const d=bucket(day(row.createdAt));
      if(legacy){s.legacy++;return;}
      d.count++;
      function award(n){s.gems+=n;d.earned+=n;}
      if(d.count===3) award(2);
      if(r.boss)d.tries++;
      if(row.isCorrect){
        s.points+=r.points===20?20:10;
        s.level=Math.min(10,s.level+1);
        s.food++;
        if(++d.right===2) award(2);
        if(r.boss && d.boss<5 && ++d.boss===5){s.bossWins++;award(5);}
      }
    }
    for(const key of entries(old)){
      const r=old[key];
      if(!r.profile || r.profile===pid) addRow("old:"+key,r,true);
    }
    const sorted=entries(events).filter(id=>/^e[0-9a-z_]+$/.test(id) && events[id].profile===pid && Number.isFinite(events[id].createdAt))
      .sort((a,b)=>events[a].createdAt-events[b].createdAt || a.localeCompare(b));
    let last=-Infinity,chain=0;
    for(const id of sorted){
      const r=events[id], d=day(r.createdAt);
      switch(r.kind){
        case "answer":
          addRow(id,r,false);
          if(d!==last){chain=d===last+1?chain+1:1; last=d; s.best=Math.max(s.best,chain);}
          if(s.best>=7)s.owned.scarf=true;
          break;
        case "review":{
          const q=questions.get(r.target);
          if(q){q.reviewed=true;q.due=r.createdAt+3*DAY;s.reviews++;}
          break;
        }
        case "pet": if(own(pets,r.pet))s.pet=r.pet;break;
        case "feed": if(s.pet && s.food>0){s.food--;s.fed++;}break;
        case "item":{
          if(!own(goods,r.item))break;
          const [,price,slot]=goods[r.item];
          if(!s.owned[r.item]){
            if(!price || price>s.gems)break;
            s.gems-=price;s.owned[r.item]=true;
          }
          s.wear[slot]=r.equip?r.item:null;
          break;
        }
        case "reward":
          if(typeof r.title==="string" && r.title.trim() && Number.isInteger(r.price) && r.price>0 && r.price<=999)
            s.rewards.push({id,title:r.title.slice(0,48),price:r.price});
          break;
        case "retire":s.rewards=s.rewards.filter(x=>x.id!==r.target);break;
        case "claim":{
          const gift=s.rewards.find(x=>x.id===r.target);
          if(gift && s.gems>=gift.price && !s.claims.some(x=>x.gift===gift.id&&!x.done)){
            s.gems-=gift.price;s.claims.push({id,gift:gift.id,title:gift.title,price:gift.price,done:false});
          }
          break;
        }
        case "given":{
          const c=s.claims.find(x=>x.id===r.target);
          if(c)c.done=true;
          break;
        }
      }
    }
    s.streak=last===today||last===today-1?chain:0;
    s.today=bucket(today);
    s.stage=s.fed>=12?3:s.fed>=5?2:s.fed>=1?1:0;
    s.next=[1,5,12,12][s.stage];
    s.rows.sort((a,b)=>b.createdAt-a.createdAt);
    s.right=s.rows.filter(x=>x.isCorrect).length;
    s.first=s.rows.filter(x=>x.independent).length;
    s.due=s.rows.filter(x=>(!x.reviewed && !x.isCorrect) || (x.due && x.due<=now));
    s.pending=s.claims.filter(x=>!x.done);
    return s;
  }

  // Only append new IDs in v4. Original score and history paths are read-only.
  const stores=new Map();
  const readLocal=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))||fallback;}catch(e){return fallback;}};
  function persist(key,value){
    try{localStorage.setItem(key,JSON.stringify(value));return true;}catch(e){return false;}
  }
  async function read(path){
    const abort=new AbortController(), timer=setTimeout(()=>abort.abort(),12000);
    try{
      const res=await fetch(root+"/"+path+".json",{signal:abort.signal,cache:"no-store"});
      if(!res.ok)throw Error("HTTP "+res.status);
      const data=await res.json();
      if(data!==null && (typeof data!=="object" || Array.isArray(data)))throw Error("Không đọc được dữ liệu");
      return data||{};
    }finally{clearTimeout(timer);}
  }
  function open(pid){
    validPID(pid);
    if(stores.has(pid))return stores.get(pid);
    const key="cogiaotv_v4_"+pid;
    const data=readLocal(key,{});
    const cache={old:data.old||{},events:data.events||{}};
    // Each deferred operation has its own local key. Two open tabs cannot
    // replace one another's unsent queue when acknowledging a write.
    const prefix=key+"_out_",pending={};
    try{
      for(let i=0;i<localStorage.length;i++){
        const k=localStorage.key(i);
        if(k && k.startsWith(prefix)){
          const r=readLocal(k,null);
          if(r && r.profile===pid)pending[k.slice(prefix.length)]=r;
        }
      }
    }catch(e){}
    let busy=false,loading=null,offline=false,storageError=false,loaded=false,retry=null,backoff=10000,writeError="",lastTime=0;
    const listeners=new Set();
    const emit=()=>listeners.forEach(cb=>cb());
    const model=()=>project(pid,cache.old,{...cache.events,...pending});
    function status(){
      const n=Object.keys(pending).length;
      if(storageError)return "Bộ nhớ đầy • Chưa lưu, đừng đóng trang";
      if(n)return n+" lượt chờ đồng bộ"+(writeError?" • "+writeError:"");
      if(offline)return "Chưa tải đủ • Đang xem bản trên máy";
      return loaded?"Đã đồng bộ":"Đang tải tiến độ…";
    }
    function schedule(){
      if(retry!==null)return;
      retry=setTimeout(()=>{retry=null;flush();},backoff);
      backoff=Math.min(120000,backoff*2);
    }
    async function flush(){
      if(busy)return;
      busy=true;
      try{
        while(Object.keys(pending).length){
          const id=Object.keys(pending)[0],r=pending[id];
          if(!/^e[0-9a-z_]+$/.test(id) || !r || r.profile!==pid)throw Error("Sai hồ sơ");
          const abort=new AbortController(), timer=setTimeout(()=>abort.abort(),12000);
          try{
            const res=await fetch(root+"/v4/"+pid+"/"+id+".json?print=silent",{
              method:"PUT",signal:abort.signal,headers:{"Content-Type":"application/json"},body:JSON.stringify(r)
            });
            if(!res.ok){
              const err=new Error("HTTP "+res.status);
              err.denied=res.status===401||res.status===403;
              throw err;
            }
          }finally{clearTimeout(timer);}
          cache.events[id]=r;
          persist(key,cache);
          delete pending[id];
          try{localStorage.removeItem(prefix+id);}catch(e){}
          if(!Object.keys(pending).length)storageError=false;
          writeError="";
          backoff=10000;
        }
      }catch(e){
        writeError=e.denied?"Firebase từ chối ghi • Đã giữ trên máy":"Đã giữ trên máy";
        if(!e.denied)schedule();
      }
      finally{busy=false;emit();}
    }
    function append(kind,fields={}){
      const bytes=new Uint8Array(12);
      crypto.getRandomValues(bytes);
      const t=lastTime=Math.max(Date.now(),lastTime+1);
      const id="e"+t.toString(36)+"_"+Array.from(bytes,x=>x.toString(16).padStart(2,"0")).join("");
      pending[id]={...fields,profile:pid,kind,createdAt:t};
      if(!persist(prefix+id,pending[id]))storageError=true;
      emit();flush();
      return id;
    }
    function refresh(){
      if(loading)return loading;
      const result=(p)=>read(p).catch(()=>null);
      loading=Promise.all([result("history/"+pid),result("v4/"+pid)]).then(([old,events])=>{
        if(old)cache.old=old;
        if(events){Object.assign(cache.events,events);loaded=true;}
        offline=!old||!events;
        persist(key,cache);
        if(Object.keys(pending).length)flush();
      }).finally(()=>{loading=null;emit();});
      return loading;
    }
    const store={model,refresh,append,flush,status,subscribe:cb=>listeners.add(cb)};
    stores.set(pid,store);
    window.addEventListener("online",()=>{refresh();flush();});
    if(Object.keys(pending).length)flush();
    return store;
  }
  return {open,project,profiles,names,goods,pets,esc,day,label,DAY,subject,legacy:()=>read("score")};
})();
