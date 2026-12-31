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
  const subject = s => {
    const code=String(s||"").trim().toLowerCase();
    if(code==="tv")return "vi";
    if(own(names,code))return code;
    return Object.keys(names).find(k=>names[k].toLowerCase()===code)||"other";
  };
  const entries = obj => Object.keys(obj||{}).filter(k=>obj[k] && typeof obj[k]==="object");
  const validPID = pid => { if (!own(profiles,pid)) throw Error("Hồ sơ không hợp lệ"); };
  // 4.2 keeps the old journal and appends separate, profile-scoped events.
  const intervals=[1,3,7,14,30];
  const cleanName=n=>typeof n==="string"?n.trim().replace(/\s+/g," ").slice(0,22):"";
  const display=s=>profiles[s.pid]+(s.nickname?" – "+s.nickname:"");
  const clean=x=>typeof x==="string"||typeof x==="number"?String(x).trim():"";
  function quizCopy(q){
    if(!q || !clean(q.question) || !Array.isArray(q.options) || q.options.length<2)return null;
    const options=Array.from(q.options,clean);
    const correctIndex=[q.correctIndex,q.answerIndex,q.correct,q.answer].find(n=>Number.isInteger(n)&&n>=0&&n<options.length);
    if(correctIndex===undefined||options.includes("")||new Set(options).size!==options.length)return null;
    const context=clean(q.context);
    const reasons=Array.isArray(q.reasons)?q.reasons.map(clean):[];
    return {question:clean(q.question),options,correctIndex,...(context?{context}:{}),
      ...(reasons.length===options.length?{reasons}:{}),explanation:clean(q.explanation||q.explain||q.solution)};
  }
  function canonical(value){
    if(Array.isArray(value))return value.map(canonical);
    if(!value||typeof value!=="object")return value;
    const out=Object.create(null);
    for(const key of Object.keys(value).sort())out[key]=canonical(value[key]);
    return out;
  }
  // Snapshot lesson content only. No upload, credentials or transient send time.
  function pack(item){
    const {title,grade,subject:code,steps,quiz,topic}=item;
    const copy={title,grade,subject:subject(code),steps,quiz,topic};
    return JSON.stringify(canonical(copy));
  }
  function unpack(value,pid){
    try{
      const item=JSON.parse(value);
      if(!item || !Array.isArray(item.steps) || (!item.steps.length && !item.quiz) ||
        item.steps.some(step=>!step||typeof step!=="object") || (item.quiz && !quizCopy(item.quiz)))return null;
      if((+item.grade===1&&pid!=="be1_lop1")||(+item.grade===4&&pid!=="be2_lop4"))return null;
      delete item.course;delete item.archiveId;
      return {...item,profile:pid,subject:subject(item.subject)};
    }catch(_){return null;}
  }
  function cardKey(title,code,q){
    return JSON.stringify([clean(title),subject(code),q.question,q.options,q.correctIndex,q.context||""]);
  }
  // Older records may omit the subject. Require the same profile, title,
  // question and any known subject. Refuse conflicting sources.
  function recover(row,lessons,pid){
    const ownQuiz=quizCopy(row.quiz)||quizCopy(row);
    if(ownQuiz)return ownQuiz;
    if(!clean(row.title)||!clean(row.question))return null;
    const found=new Map();
    for(const item of lessons){
      if(!item || (item.profile&&item.profile!==pid) || (row.subject!=="other"&&subject(item.subject)!==row.subject) ||
        clean(item.title)!==clean(row.title))continue;
      const q=quizCopy(item.quiz);
      if(q && q.question===clean(row.question))found.set(cardKey(item.title,item.subject,q),q);
    }
    return found.size===1?[...found.values()][0]:null;
  }
  function plan(row,correct){
    const advance=row.independent||row.lastReview===true||row.lastReview===false;
    const level=correct&&advance?Math.min(4,(row.levelReview||0)+1):0;
    return {level,days:intervals[level]};
  }
  function reviewPriority(row){
    if(row.lastReview===false)return 0;
    if(!row.reviewed&&!row.isCorrect)return 1;
    if(!row.independent)return 2;
    return 3;
  }
  function project(pid,old,events,now=Date.now()){
    validPID(pid);
    const today=day(now);
    const s={pid,points:0,level:0,food:0,fed:0,gems:0,pet:null,owned:{},wear:{},rewards:[],claims:[],
      rows:[],byDay:{},streak:0,best:0,bossWins:0,legacy:0,reviews:0};
    const questions=new Map(), archive=new Map();
    s.goal=15;s.seconds={};s.checks=[];s.readLessons=[];s.nickname=""; s.reviewCorrect=0; s.reviewAttempts=0;
    function bucket(d){
      return s.byDay[d] || (s.byDay[d]={count:0,right:0,boss:0,tries:0,earned:0});
    }
    function addRow(id,r,legacy){
      const row={...r,id,legacy,subject:subject(r.subject),createdAt:Number(r.createdAt)||0,
        isCorrect:r.isCorrect===true && !["timeout","wrong"].includes(r.reason),
        reviewed:false, due:Number(r.nextReviewAt)||0};
      row.independent=row.isCorrect && !r.wrongCount && !r.hinted;
      row.levelReview=0;
      row.quiz=quizCopy(r.quiz)||quizCopy(r);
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
        case "minutes":
          if(Number.isInteger(r.goal)&&r.goal>=1&&r.goal<=120)s.goal=r.goal;
          break;
        case "activity":
          if(Number.isInteger(r.seconds)&&r.seconds>0&&r.seconds<=300)
            s.seconds[d]=(s.seconds[d]||0)+r.seconds;
          break;
        case "checkpoint":
          if(typeof r.correct==="boolean")s.checks.push({subject:subject(r.subject),title:clean(r.title),correct:r.correct,help:!!r.help});
          break;
        case "nickname": s.nickname=cleanName(r.nickname);break;
        case "lesson":{
          if(typeof r.content!=="string" || archive.has(r.content))break;
          const item=unpack(r.content,pid);
          if(item)archive.set(r.content,{...item,archiveId:id});
          break;
        }
        case "readLesson":s.readLessons.push(r.target);break;
        case "practice":{
          const q=questions.get(r.target);
          if(!q || typeof r.correct!=="boolean")break;
          if(!q.quiz && r.recovered && r.recovered.question===q.question)q.quiz=quizCopy(r.recovered);
          const next=plan(q,r.correct);
          q.levelReview=next.level;
          q.due=r.createdAt+next.days*DAY;
          q.reviewed=true;
          q.lastReview=r.correct;
          q.reviewTime=r.createdAt;
          q.missed=(q.missed||0)+(r.correct?0:1);
          s.reviews++;s.reviewAttempts++;
          if(r.correct)s.reviewCorrect++;
          break;
        }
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
    s.lessons=Array.from(archive.values()).reverse();
    // Consolidate identical cards without changing any original attempt or score.
    const cards=new Map();
    for(const row of s.rows){
      if(!row.quiz && s.lessons.length)row.quiz=recover(row,s.lessons,pid);
      const q=row.quiz;
      const key=q?cardKey(row.title,row.subject,q):row.id;
      const previous=cards.get(key);
      if(!previous || (row.reviewTime||row.createdAt)>(previous.reviewTime||previous.createdAt))cards.set(key,row);
    }
    s.cards=Array.from(cards.values());
    s.due=s.cards.filter(x=>(!x.reviewed && !x.isCorrect) || (x.due && x.due<=now))
      .sort((a,b)=>reviewPriority(a)-reviewPriority(b)||(b.missed||0)-(a.missed||0)||a.due-b.due||a.createdAt-b.createdAt);
    s.focusSeconds=s.seconds[today]||0;
    s.pending=s.claims.filter(x=>!x.done);
    return s;
  }

  // Use the latest evidence for each topic. Original attempts and awards stay intact.
  function guidance(s,code){
    const recent=s.rows.filter(r=>!code||r.subject===code).slice(0,6);
    const steps=s.checks.filter(x=>!code||x.subject===code).slice(-4);
    const need=recent.filter(r=>r.lastReview===false || (r.lastReview!==true&&!r.independent)).length;
    const slow=recent.filter(r=>r.elapsedSec>=120).length>=2;
    const assist=need>=2||steps.filter(x=>!x.correct||x.help).length>=2;
    const up=recent.length>=3 && recent.slice(0,3).every(r=>r.independent&&r.lastReview!==false);
    return {level:assist?0:up?2:1,slow:slow||assist,assist,need};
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
    let remoteIds=new Set();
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
    // Reuse this profile's read-only view until a write, sync, due time or local day change.
    let view=null,computedAt=0,expires=0;
    function model(){
      const now=Date.now();
      if(!view||now<computedAt||now>=expires){
        view=project(pid,cache.old,{...cache.events,...pending},now);
        computedAt=now;
        expires=(day(now)+1)*DAY-7*3600000;
        for(const row of view.cards)if(row.due>now)expires=Math.min(expires,row.due);
      }
      return view;
    }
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
          cache.events[id]=r;remoteIds.add(id);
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
      view=null;
      pending[id]={...fields,profile:pid,kind,createdAt:t};
      if(!persist(prefix+id,pending[id]))storageError=true;
      emit();flush();
      return id;
    }
    function refresh(){
      if(loading)return loading;
      const result=(p)=>read(p).catch(()=>null);
      loading=Promise.all([result("history/"+pid),result("v4/"+pid)]).then(([old,events])=>{
        view=null;
        if(old)cache.old=old;
        if(events){remoteIds=new Set(Object.keys(events));Object.assign(cache.events,events);loaded=true;}
        offline=!old||!events;
        persist(key,cache);
        if(Object.keys(pending).length)flush();
      }).finally(()=>{loading=null;emit();});
      return loading;
    }
    function settled(){
      if(!busy)return Promise.resolve(status());
      return new Promise(resolve=>{
        function check(){if(!busy){listeners.delete(check);resolve(status());}}
        listeners.add(check);
      });
    }
    async function archiveLesson(item){
      if(item.profile!==pid)throw Error("Sai hồ sơ");
      const content=pack(item);
      if(!unpack(content,pid))throw Error("Bài chưa đủ dữ liệu");
      // The sender has already loaded the journal. Persist immediately after
      // the TV send succeeds, even if the next network request stalls.
      const exists=Object.values({...cache.events,...pending}).some(r=>r.profile===pid&&r.kind==="lesson"&&r.content===content);
      if(!exists)append("lesson",{content});
      else if(Object.keys(pending).length)flush();
      return settled();
    }
    function snapshot(){
      return JSON.parse(JSON.stringify({pid,old:cache.old,events:{...cache.events,...pending}}));
    }
    // Restore missing entries only. Never replace a live journal event.
    function missing(copy){
      if(!copy||copy.pid!==pid||!copy.events||!copy.old||Array.isArray(copy.events)||
          typeof copy.old!=="object"||typeof copy.events!=="object")throw Error("Sai định dạng hoặc sai hồ sơ.");
      if(!loaded||offline||busy||Object.keys(pending).length)throw Error("Cần đồng bộ xong trước khi khôi phục.");
      const rows=[];
      for(const [id,r] of Object.entries(copy.events)){
        if(!/^e[0-9a-z_]+$/.test(id)||!r||r.profile!==pid||typeof r.kind!=="string"||
            !Number.isFinite(r.createdAt)||r.createdAt<0||r.createdAt>Date.now()+DAY)
          throw Error("Có dữ liệu không thuộc hồ sơ này.");
        if(own(cache.events,id)){
          if(JSON.stringify(canonical(r))!==JSON.stringify(canonical(cache.events[id])))throw Error("Hai bản khác nhau cùng mã. Giữ nguyên dữ liệu đang có.");
        }
        if(!remoteIds.has(id))rows.push([id,r]);
      }
      project(pid,cache.old,{...cache.events,...copy.events});
      return rows;
    }
    async function restore(copy){
      const rows=missing(copy);
      for(const [id,r] of rows){
        const res=await fetch(root+"/v4/"+pid+"/"+id+".json",{
          method:"PUT",headers:{"Content-Type":"application/json","If-Match":"null_etag"},body:JSON.stringify(r)
        });
        if(!res.ok)throw Error("Dừng khôi phục. Tải lại báo cáo để đối chiếu. HTTP "+res.status);
        view=null;cache.events[id]=r;remoteIds.add(id);
        persist(key,cache);emit();
      }
      return rows.length;
    }
    const store={model,snapshot,missing,restore,refresh,append,flush,status,settled,archiveLesson,subscribe:cb=>listeners.add(cb)};
    stores.set(pid,store);
    window.addEventListener("online",()=>{refresh();flush();});
    if(Object.keys(pending).length)flush();
    return store;
  }
  return {open,project,guidance,cleanName,display,quizCopy,cardKey,plan,recover,profiles,names,goods,pets,esc,day,label,DAY,subject,legacy:()=>read("score")};
})();
