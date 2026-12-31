// One remote dispatcher in tv.html routes to the active screen.
const School=(()=>{
  const $=id=>document.getElementById(id),esc=Study.esc,box=$("school"),stage=$("stage");
  const key=k=>"cogiaotv5_"+currentChildProfile+"_"+k;
  const get=(k,f)=>{try{return JSON.parse(localStorage.getItem(key(k)))??f;}catch(_){return f;}};
  const save=(k,v)=>{try{localStorage.setItem(key(k),JSON.stringify(v));}catch(_){}};
  const speeds=[.72,1,1.32],speedNames=["Chậm","Vừa","Nhanh"];
  const speed=()=>speeds[get("speed",1)]||1;
  const tvDefault=/Tizen|Smart[ -]?TV|SMART-TV|Web0S|WebOS|HbbTV|Android TV|SamsungBrowser.*TV/i.test(navigator.userAgent)
    || !window.CSS || !CSS.supports || !CSS.supports("inset","0");
  const padKey="cogiaotv_voice_guard";
  let setting=null;
  try{setting=localStorage.getItem(padKey);}catch(_){}
  const tvGuard=()=>setting===null?tvDefault:setting!=="0";
  const skipWake=()=>setting==="0";
  const padMs=()=>setting==="long"?1400:900;
  const padLabel=()=>"Đệm · "+(tvGuard()?(padMs()===1400?"1,4 s":"0,9 s"):"Tắt");
  const localLabel=()=>LocalVoice.enabled()?"Đọc liền · Máy":"Giọng Google";
  function testSpeaker(){
    const hint=$("testVoice");
    if(!hint)return;
    const sample="Bảy quả táo. Chín quả cam.";
    hint.textContent=sample;
    speakWithLang("","vi",null,[{q:"Bảy quả táo.",tl:"vi"},{q:"Chín quả cam.",tl:"vi"}],
      mode=>{
        const current=$("testVoice");
        if(current)current.textContent=/^(Ghép tệp|Tua đầu|Đệm loa|Google trực tiếp|Tắt đệm|Đọc liền)$/.test(mode)?sample+" • "+mode:mode;
        positions=null;
      });
  }
  function preview(){
    speakWithLang("","vi",null,[{q:"Một, hai, ba.",tl:"vi"},{q:"Cô và con cùng học nhé!",tl:"vi"}]);
  }
  const pageStart=Date.now();
  let page="",fromHome=false,lastSeen=0,part=null,control=null;
  let active=false,lastTick=performance.now(),used=0,lastInput=performance.now();

  const paths={
    school:'M5 5h22v17H5z M10 27h12 M16 22v5 M12 10l8 4-8 4z',
    resume:'M9 5l17 11L9 27z',library:'M16 27Q10 22 3 24V6Q10 4 16 9Q22 4 29 6V24Q22 22 16 27V9',
    review:'M4 13a12 12 0 1 1 1 10M4 5v8h8 M16 9v8l5 3',play:'M10 8h12q5 0 6 7l2 9q0 6-7-1l-2-2H11l-2 2q-7 7-7 1l2-9q1-7 6-7 M8 15h6 M11 12v6 M23 13v.5 M20 17v.5',
    map:'M3 8l9-4 9 4 8-4v20l-8 4-9-4-9 4z M12 4v20 M21 8v20',
    pet:'M4 17L5 4l8 6h6l8-6 1 13q0 11-12 11T4 17 M10 16v1 M22 16v1 M14 21q2 3 4 0',
    prizes:'M4 12h24v6H4z M6 18v10h20V18 M16 12v16 M16 11Q3 10 9 4Q14 1 16 11Q18 1 23 4Q29 10 16 11',
    wins:'M9 5h14v6q0 9-7 10-7-1-7-10z M9 7H3q0 10 7 10 M23 7h6q0 10-7 10 M16 21v6 M10 28h12',
    leaf:'M6 24Q0 5 28 4Q28 30 6 24L3 29 M6 24L21 11',
    apple:'M16 10C-3 0 4 32 16 27C28 32 35 0 16 10 M16 9Q16 3 23 3',
    sticks:'M5 6v20 M12 6v20 M19 6v20 M26 6v20 M3 24L29 8',
    shape:'M4 27L16 4l12 23z',pie:'M15 3v14h14A13 13 0 1 1 15 3 M20 3v9h9Q28 4 20 3',
    bars:'M3 6h26v7H3z M3 19h18v7H3z',words:'M3 12h5l9-7v22l-9-7H3z M22 11q5 5 0 10 M26 7q9 9 0 18'
  };
  const icon=id=>'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(paths[id]||paths.library)+'"/></svg>';
  const cloud=`<svg viewBox="0 0 390 210" aria-hidden="true">
    <path d="M5 210Q74 110 160 174Q240 70 390 125V210" fill="#8edacc"/>
    <path d="M85 210Q175 128 275 183Q355 150 390 158V210" fill="#4db5ae"/>
    <g class="float5"><path d="M122 150C64 150 60 84 108 78C115 18 201 8 228 59C294 34 334 116 276 145Q214 171 122 150" fill="#fff" stroke="#b0e2f2" stroke-width="4"/>
    <g fill="#123758"><ellipse cx="155" cy="93" rx="6" ry="9"/><ellipse cx="207" cy="93" rx="6" ry="9"/></g>
    <g fill="#ffb4a7"><ellipse cx="136" cy="104" rx="12" ry="6"/><ellipse cx="226" cy="104" rx="12" ry="6"/></g>
    <path d="M170 102Q181 117 192 102" fill="none" stroke="#193a63" stroke-width="5" stroke-linecap="round"/>
    <path d="M125 43L169 16L230 34L184 59Z" fill="#354bab"/><path d="M144 44L146 59Q178 72 212 54L210 39L181 50" fill="#253783"/>
    <path d="M227 34L233 62" stroke="#ffb32d" stroke-width="4"/><circle cx="234" cy="65" r="6" fill="#ffb32d"/>
    <path d="M179 143Q130 117 95 120L110 170Q150 171 179 188Q220 166 254 170L267 120Q211 121 179 143" fill="#fff8dd" stroke="#f7a439" stroke-width="6"/><path d="M179 144v41" stroke="#ffbb5a" stroke-width="5"/>
    <g fill="#fff"><ellipse cx="110" cy="147" rx="14" ry="12"/><ellipse cx="254" cy="147" rx="14" ry="12"/></g></g>
    <path fill="#ffbf3c" d="M54 61l6 15 15 6-15 6-6 15-6-15-15-6 15-6z M318 22l6 15 15 6-15 6-6 15-6-15-15-6 15-6z"/></svg>`;
  function button(id,label,style=""){
    return '<button type="button" class="'+style+'" data-do="'+id+'">'+label+'</button>';
  }
  function tile(id,label,sub,art=id){
    return button(id,'<i>'+icon(art)+'</i><span>'+esc(label)+'<small>'+esc(sub)+'</small></span>',"tile5");
  }
  let canScroll=true;
  function measureDeck(){canScroll=box.scrollHeight>box.clientHeight+1;}
  window.addEventListener("resize",measureDeck);
  function focus(el){
    if(!el)return;
    const holder=el.closest("#school")||stage;
    const old=holder.querySelector(".sel5");
    if(old===el)return;
    if(old)old.classList.remove("sel5");
    el.classList.add("sel5");
    // Skip scrollIntoView on a single-screen grid. It would force layout on every key.
    if(holder!==box||canScroll)el.scrollIntoView({block:"nearest",inline:"nearest"});
  }
  // Cache only the geometry of the fixed home grid. Other screens may reflow with feedback.
  let positions=null;
  window.addEventListener("resize",()=>{positions=null;});
  function move(root,c){
    const items=Array.from(root.querySelectorAll("button[data-do]:not(:disabled)"));
    const b=root.querySelector(".sel5")||items[0];
    if(!b)return;
    if(c===13)return b.click();
    if(c<37||c>40)return;
    if(c===37||c===39)return focus(items[(items.indexOf(b)+(c===37?-1:1)+items.length)%items.length]);
    if(root===box&&!positions)positions=new Map(items.map(el=>[el,el.getBoundingClientRect()]));
    const rect=el=>(root===box&&positions.get(el))||el.getBoundingClientRect();
    const r=rect(b);
    let best=null,cost=Infinity;
    for(const i of items){
      const t=rect(i),y=(t.top+t.height/2-r.top-r.height/2)*(c===40?1:-1);
      if(y<14)continue;
      const v=y+Math.abs(t.left+t.width/2-r.left-r.width/2)*.6;
      if(v<cost){best=i;cost=v;}
    }
    if(best)focus(best);
  }
  function show(title,html,selected){
    if(getOpenModal()!==box)showModal(box);
    const s=journal().model();
    positions=null;
    box.innerHTML='<div class="deck5"><header><b><em>☁</em> Cô Giáo TV <small>6.0</small></b>'+
      (page==="home"?Object.keys(Study.profiles).map(pid=>button(pid,esc(Study.display(Study.open(pid).model())),s.pid===pid?"mine":"")).join(""):button("back","‹ Trang chủ"))+
      button("speed","Giọng · "+speedNames[speeds.indexOf(rate())])+button("reload","↻ Làm mới","reload5")+'</header>'+
      (title?'<h1>'+esc(title)+'</h1>':"")+html+
      '<footer><span id="testVoice">◀ ▲ ▼ ▶ Di chuyển　 OK Chọn　 ↶ Quay lại</span>'+button("guard",padLabel())+button("localvoice",localLabel())+button("soundcheck","Thử loa")+'<span id="state5">'+esc(journal().status())+'</span></footer></div>';
    box.scrollTop=0;measureDeck();
    focus(box.querySelector('[data-do="'+selected+'"]')||box.querySelector("button"));
  }
  function home(selected="school"){
    tick(true);page="home";fromHome=false;navMode=false;
    const s=journal().model(),name=s.nickname||Study.profiles[s.pid].toLowerCase();
    const resume=get("bookmark",null);
    const tiles=[["school","Học bài mới","Cùng cô khám phá"],["library","Học chủ đề",s.lessons.length+" bài đã gửi"],["review","Ôn tập hôm nay",s.due.length+" câu đến hạn"],["play","Trò chơi","Thử sức với Boss"],
      ["map","Bản đồ","Khám phá các môn"],["pet","Thú cưng","Chăm bạn nhỏ"],["wins","Thành tích",s.points+" điểm"],["prizes","Góc quà",s.gems+" kim cương"]];
    const newItem=lastSeen && currentLesson?.updatedAt===lastSeen&&!quizAnswered;
    const last=newItem?currentLesson:resume?.lesson||(currentLesson?.bookNo&&quizAnswered?null:currentLesson);
    show("",'<section class="hero5"><div><small>HÔM NAY　 •　 '+Math.floor(s.focusSeconds/60)+' / '+s.goal+' phút</small><h1>Chào '+esc(name)+'!</h1>'+
      (last?'<p>'+esc(last.title)+'</p>'+button("resume",newItem?"Mở bài vừa gửi  →":"Tiếp tục học  →","go5"):
      '<p>Mỗi lần thử là một lần tiến bộ.</p>'+button("school","Cùng học nào  →","go5"))+button("books","Toán theo SGK","books6")+'</div>'+cloud+'</section><main>'+tiles.map(t=>tile(...t)).join("")+'</main>',newItem&&selected==="school"?"resume":selected);
  }
  const bookPlan=()=>MathBook.plan(journal().model(),get("math6",null));
  let shelfVol=1,shelfChapter=1;
  function shelf(vol,selected){
    const p=bookPlan(),{list,resume,next,weak}=p;
    const lead=resume?list[resume.no-1]:next;
    const trouble=weak[0],work=trouble&&list[trouble.bookNo-1];
    const last=list[Array.from(p.attempts.keys())[0]-1];
    shelfVol=vol||lead.volume;
    page="books";
    const groups=list.filter(x=>x.volume===shelfVol).filter((x,i,a)=>!i||x.chapter!==a[i-1].chapter);
    const daily=(id,tag,x,note)=>button(id,'<small>'+esc(tag)+'</small><b>'+esc(x)+'</b><span>'+esc(note)+'</span>',"day6");
    const sub=x=>"Bài "+x.no+" · "+x.title;
    const dailyList=daily("continue6",resume?"Học tiếp":"Bài hôm nay",sub(lead),"Tập "+lead.volume+" · Trang "+lead.page+
      (resume?" · "+["Cô làm mẫu","Cùng làm","Tự làm"][resume.step]:""))+
      (trouble?daily("retry6","Cần luyện · "+weak.length+" dạng",sub(work),
        trouble.lastReview===false?"Ôn chưa đúng":trouble.reason==="timeout"?"Lần trước hết giờ":trouble.hinted?"Lần trước có gợi ý":"Thử lại với số liệu mới"):
        last?daily("practice6","Luyện thêm",sub(last),"Thử sức với một ví dụ khác"):
        daily("browse6","Chọn bài theo sách","Tìm đúng bài trên lớp","Chọn tập, chủ đề rồi chọn số bài"))+
      daily("review","Ôn tập hôm nay",journal().model().due.length+" câu đến hạn","Tất cả các môn");
    const tabs=[1,2].map(v=>button("vol"+v,"Tập "+v,v===shelfVol?"mine":"")).join("");
    const chapters=groups.map(x=>{
      const part=list.filter(y=>y.chapter===x.chapter);
      return button("group"+x.chapter,'<small>Chủ đề '+x.chapter+' · '+part.filter(y=>p.done(y.no)).length+'/'+part.length+' bài</small>'+esc(x.group),"unit6");
    }).join("");
    show("",'<section class="shelf6"><div class="line6"><h1>Toán '+p.grade+' · Kết nối tri thức</h1><span>Hôm nay đã làm '+p.today+' câu Toán SGK</span></div>'+
      '<div class="days6">'+dailyList+'</div><div class="line6">'+tabs+'<span>Bài tự soạn theo sách · Số trang theo bản in</span></div>'+
      '<div class="units6">'+chapters+'</div></section>',selected||"continue6");
  }
  function chapter(ch,selected){
    const p=bookPlan(),part=p.list.filter(x=>x.chapter===ch);
    if(!part.length)return shelf();
    page="chapter";shelfChapter=ch;shelfVol=part[0].volume;
    const list=part.map(x=>{
      const state=x.no===p.resume?.no?"Học tiếp":p.done(x.no)?"✓ Tự làm được":p.attempts.has(x.no)?"Luyện lại":"";
      return button("read"+x.no,'<small>Bài '+x.no+' · Tr. '+x.page+(x.source?" · "+x.source:"")+'</small>'+esc(x.title)+(state?'<span>'+state+'</span>':""),"unit6");
    }).join("");
    const active=part.find(x=>x.no===p.resume?.no)||part.find(x=>!p.done(x.no))||part[0];
    show("",'<section class="shelf6"><div class="line6">'+button("index6","‹ Tập "+shelfVol)+'<h1>'+esc(part[0].group)+'</h1></div>'+
      '<div class="units6 list6">'+list+'</div><div class="line6">Toán '+p.grade+' · Chủ đề '+ch+'　 ·　'+
      (shelfVol===1?"Bài tự soạn theo sách":"Bản mẫu đến trang "+(p.grade===1?54:61)+" · Phần sau tự soạn theo mục lục")+'</div></section>',selected||"read"+active.no);
  }
  function readBook(no,resume=true,skill){
    const p=bookPlan(),mark=resume&&p.resume?.no===no?p.resume:null;
    if(!p.list[no-1])return shelf();
    if(mark&&currentLesson?.bookNo===no&&!quizAnswered&&currentLesson.profile===currentChildProfile){
      fromHome=false;navMode=false;closeAllModals();return render();
    }
    const round=mark?mark.round:(p.attempts.get(no)||0);
    begin(MathBook.make(currentChildProfile,no,round,mark?.skill||skill),mark?.step||0);
  }
  function bookBack(){
    const n=currentLesson.bookNo;
    chapter(bookPlan().list[n-1].chapter,"read"+n);
  }
  function bookNext(){
    const l=currentLesson;
    if(!quizAnswered||quizRevealTimer!==null||performance.now()<nextAllowedAt)return;
    if(!bookPlan().done(l.bookNo))return readBook(l.bookNo,false,l.bookSkill);
    if(l.bookNo===bookPlan().list.length)return shelf();
    readBook(l.bookNo+1,false);
  }
  function catalog(){
    page="catalog";
    const s=journal().model(),small=s.pid==="be1_lop1";
    const entries=Courses.menu(small);
    const priority=s.due[0]?.subject;
    if(priority)entries.sort((a,b)=>Number(Courses.types[b][1]===priority)-Number(Courses.types[a][1]===priority));
    show("Hôm nay con muốn học gì?",'<main class="catalog5">'+entries.map(id=>{
      const [label,code,pic]=Courses.types[id],g=Study.guidance(s,code);
      return tile(id,label,Study.names[code]+" · "+["Từng bước","Vừa sức","Nâng cao"][g.level],pic);
    }).join("")+'</main>'+button("library","Mở kho bài gia đình và bài mẫu →","go5"),entries[0]);
  }
  function begin(item,index=0){
    if(!item||item.profile&&item.profile!==currentChildProfile)return;
    fromHome=false;navMode=false;closeAllModals();resetQuiz();resetHintLadder();
    currentLesson=item;currentIndex=Math.min(index,item.steps.length);lastSeen=0;
    render();
  }
  function choose(id){
    touch();
    positions=null;
    if(id==="reload")return forceReloadTV();
    if(id==="localvoice"){
      LocalVoice.toggle();
      box.querySelector('[data-do="localvoice"]').textContent=localLabel();
      return testSpeaker();
    }
    if(id==="soundcheck")return testSpeaker();
    if(id==="guard"){
      setting=!tvGuard()?"1":padMs()===900?"long":"0";
      try{localStorage.setItem(padKey,setting);}catch(_){}
      box.querySelector('[data-do="guard"]').textContent=padLabel();
      return testSpeaker();
    }
    if(id==="speed"){
      save("speed",(speeds.indexOf(rate())+1)%3);
      box.querySelector('[data-do="speed"]').textContent="Giọng · "+speedNames[get("speed",1)];
      preview();return;
    }
    if(id==="back")return home();
    if(id==="books")return shelf();
    if(id==="browse6")return shelf(shelfVol,"vol"+shelfVol);
    if(id==="index6")return shelf(shelfVol,"group"+shelfChapter);
    if(id==="vol1"||id==="vol2")return shelf(+id.slice(-1),id);
    if(/^group[0-9]+$/.test(id))return chapter(+id.slice(5));
    if(/^read[0-9]+$/.test(id))return readBook(+id.slice(4));
    if(id==="continue6"||id==="retry6"||id==="practice6"){
      const p=bookPlan();
      if(id==="retry6"&&p.weak.length)return readBook(p.weak[0].bookNo,false,p.weak[0].bookSkill);
      if(id==="practice6")return readBook(Array.from(p.attempts.keys())[0]||p.resume?.no||p.next.no,false);
      return readBook(p.resume?.no||p.next.no);
    }
    if(Object.keys(Study.profiles).includes(id)){
      if(id!==currentChildProfile){flushTime();lastSeen=0;setChildProfile(id);}
      home(id);return;
    }
    if(id==="resume"){
      if(lastSeen && currentLesson?.updatedAt===lastSeen){lastSeen=0;closeAllModals();return render();}
      if(currentLesson&&!quizAnswered&&(!currentLesson.bookNo||!get("bookmark",null)?.lesson)){closeAllModals();return render();}
      const mark=get("bookmark",null);
      if(mark?.lesson)return begin(mark.lesson,mark.index);
      return begin(currentLesson);
    }
    if(id==="school")return catalog();
    if(Object.hasOwnProperty.call(Courses.types,id))return begin(Courses.make(id,journal().model()));
    if(id==="wins"){
      page="wins";
      const s=journal().model();
      show("Thành tích của "+Study.display(s),'<main class="wins5">'+[["Điểm",s.points],["Tự làm đúng",s.first],["Ngày liên tiếp",s.streak],["Ôn đúng",s.reviewCorrect],["Bậc leo núi",s.level],["Thắng Boss",s.bossWins]].map(([label,n])=>'<div><b>'+n+'</b>'+label+'</div>').join("")+'</main>'+button("map","Xem huy hiệu →","go5"),"map");
      return;
    }
    fromHome=true;
    if(id==="library")return openSyllabus();
    if(id==="review")return openSmartReview();
    if(id==="map")return openWorldMap();
    if(id==="pet"||id==="prizes"||id==="play")return Club.open(({pet:"pet",prizes:"shop",play:"boss"})[id]);
  }
  box.onclick=e=>{const b=e.target.closest("button[data-do]");if(b&&getOpenModal()===box)choose(b.dataset.do);};
  function keyHome(c){
    if([27,8,10009].includes(c)){
      if(page==="chapter")return shelf(shelfVol,"group"+shelfChapter);
      if(page==="books")return home("books");
      if(page!=="home")return home();
      if(currentLesson){closeAllModals();render();}
      return;
    }
    const sel=box.querySelector(".sel5");
    if(c===38 && sel?.closest("header"))return focus(box.querySelector('[data-do="reload"]'));
    if(c===38 && sel?.closest(".hero5"))return focus(box.querySelector('[data-do="reload"]'));
    move(box,c);
  }
  function leaving(modal){
    if(modal===box)box.querySelectorAll(".sel5").forEach(el=>el.classList.remove("sel5"));
    if(modal&&modal!==box&&fromHome){
      queueMicrotask(()=>{
        if(fromHome&&!getOpenModal()){
          fromHome=false;
          if(page==="books")shelf(shelfVol,"review");else home();
        }
      });
    }
  }
  function received(item){
    if(getOpenModal()===box&&page==="home"){
      const saved=get("bookmark",null);
      if(saved?.lesson&&saved.cloud===item.updatedAt){
        currentLesson=saved.lesson;currentIndex=saved.index;lastSeen=0;
        home("resume");return true;
      }
      lastSeen=item.updatedAt;
      if(item.updatedAt>=pageStart-1000){lastSeen=0;closeAllModals();return false;}
      home("resume");return true;
    }
    return false;
  }
  function refresh(){
    if(getOpenModal()===box&&(page==="books"||page==="chapter")){
      const sel=box.querySelector(".sel5")?.dataset.do;
      if(page==="books")shelf(shelfVol,sel);else chapter(shelfChapter,sel);
      return;
    }
    if(getOpenModal()===box && page==="home"){
      const selected=box.querySelector(".sel5")?.dataset.do;
      home(selected);
    }
  }
  function remember(){
    if(!currentLesson||quizAnswered||getOpenModal()===box)return;
    if(currentLesson.bookNo){
      save("math6",{no:currentLesson.bookNo,skill:currentLesson.bookSkill,step:currentIndex,round:currentLesson.round});
      return;
    }
    save("bookmark",{lesson:currentLesson,index:currentIndex,cloud:lastUpdatedAt});
  }
  function finish(){
    tick(true);active=false;
    save(currentLesson?.bookNo?"math6":"bookmark",null);lastSeen=0;
  }
  function rate(){
    const adapt=get("speed",null)===null && currentLesson?.course && Study.guidance(journal().model(),currentLesson.subject).slow;
    return adapt ? speeds[0] : speed();
  }
  function clearSpoken(){
    document.querySelectorAll(".reading5").forEach(el=>el.classList.remove("reading5"));
  }
  function highlight(i){
    clearSpoken();
    stage.querySelector('[data-cue="'+i+'"]')?.classList.add("reading5");
    if(part?.picture?.count)stage.querySelectorAll(".piece5")[i-1]?.classList.add("reading5");
  }
  function narrate(){
    const pieces=control?.lines;
    if(pieces?.length)speakWithLang("", "vi",null,pieces);
  }
  function changeStep(delta){
    resetHintLadder();
    if(currentIndex+delta<0)return currentLesson.bookNo?bookBack():home();
    if(currentIndex+delta>=currentLesson.steps.length&&!currentLesson.quiz){finish();return home();}
    currentIndex+=delta;render();
  }
  function helper(st){
    if(st.simpler)return st.simpler;
    const d=st.diagram;
    if(d?.type==="bar")return "Hai thanh biểu diễn hai số. Con nhìn phần nhô ra. Nếu bỏ phần đó, hai thanh sẽ dài bằng nhau.";
    if(d?.type==="convert")return "Con đổi từng phần sang cùng một đơn vị trước. Sau đó mới cộng các phần lại.";
    if(st.check?.explanation)return st.check.explanation;
    const text=String(st.visual||st.speech||"").split(/[|\n]/).filter(Boolean);
    return text.length?"Đọc chậm ý đầu tiên nhé. "+text[0]+" Con thử nói lại ý đó bằng lời của con.":"Con thử quay lại bước trước rồi kể cho cô điều con đã biết.";
  }
  function lesson(st){
    const changed=part!==st;
    part=st;
    if(changed)control={attempts:0,help:!!st.support,solved:false};
    const ch=Study.quizCopy(st.check);
    const asking=ch&&!control.solved;
    const lines=String(st.speech||st.visual||"").split(/(?<=[.!?])\s+|\n+/).filter(Boolean).map(q=>({q,tl:st.lang==="en"?"en":"vi"}));
    if(st.english)lines.push({q:st.english,tl:"en",gap:st.sample?2400:400});
    if(st.sample)lines.push({q:st.sample,tl:"en"});
    if(st.picture?.count){
      const nums=["một","hai","ba","bốn","năm","sáu","bảy","tám","chín","mười"];
      nums.slice(0,st.picture.a+st.picture.b).forEach(q=>lines.push({q,tl:"vi"}));
    }
    // Read the checkpoint aloud for early readers. Use the heading as its caption.
    const readQuestion=ch&&!lines.some(line=>line.q.includes(ch.question));
    control.lines=readQuestion?[...lines,{q:ch.question,tl:"vi"}]:lines;
    let art=currentLesson.course?Courses.illustration(st.picture):"";
    // Keep the original teaching aids on imported interactive steps.
    const d=st.diagram;
    if(!art && st.svg)art=lessonDrawing(st.svg);
    if(!art && d?.type==="cards"&&Array.isArray(d.items))art='<div class="bits5">'+d.items.map(x=>'<b>'+esc(x)+'</b>').join("")+'</div>';
    if(!art && d?.type==="convert"&&Array.isArray(d.rows))art='<div class="bits5">'+d.rows.filter(Boolean).map(x=>'<b>'+esc([x.from,x.add,x.result].filter(Boolean).join(" → "))+'</b>').join("")+'</div>';
    if(!art && d?.type==="bar")art='<div class="bars5"><div><i style="width:66%">'+esc(d.item1)+'</i><b style="width:34%">'+esc(d.diff)+'</b></div><div><i style="width:66%">'+esc(d.item2)+'</i></div>'+esc(d.total)+'</div>';
    const text=esc(st.visual||"").replace(/\n/g,"<br>");
    const caption=lines.map((x,i)=>'<span data-cue="'+i+'">'+esc(x.tl==="en"&&st.listening?"🔊":x.q)+'</span>').join(" ");
    const feedback=control.feedback||(control.help?helper(st):"");
    stage.innerHTML='<div class="board5"><div class="scene5">'+art+'<strong>'+text+'</strong></div><div class="coach5"><small>'+esc(st.heading||st.title||"Cùng học")+'</small>'+
      '<div class="say5">'+caption+'</div>'+(ch?'<h2 data-cue="'+lines.length+'">'+esc(ch.question)+'</h2>':"")+
      (asking?'<div class="picks5">'+ch.options.map((a,i)=>button("ans"+i,esc(a))).join("")+'</div>':"")+
      '<div class="tip5" role="status">'+esc(feedback)+'</div></div></div>'+
      '<div class="tools5">'+button("prev","‹ Trước")+button("say","Nghe lại")+button("help","Con chưa hiểu")+button("pace",speedNames[speeds.indexOf(rate())])+
      (asking?"":button("next",currentIndex===currentLesson.steps.length-1?(currentLesson.quiz?"Con tự làm →":"Học xong ✓"):"Tiếp theo →","go5"))+'</div>';
    focus(stage.querySelector('[data-do="'+(asking?"ans0":"next")+'"]'));
    if(!getOpenModal()){
      if(control.feedback)speak(control.feedback);
      else narrate();
    }
  }
  function act(id){
    touch();
    if(id==="prev")return changeStep(-1);
    if(id==="next")return changeStep(1);
    if(id==="say")return narrate();
    if(id==="pace"){
      save("speed",(speeds.indexOf(rate())+1)%3);
      stage.querySelector('[data-do="pace"]').textContent=speedNames[get("speed",1)];return narrate();
    }
    if(id==="help"){
      control.help=true;control.feedback=helper(part);lesson(part);return;
    }
    if(id.startsWith("ans")&&!control.solved){
      const ch=Study.quizCopy(part.check),i=Number(id.slice(3)),ok=i===ch.correctIndex;
      if(!control.attempts)journal().append("checkpoint",{title:currentLesson.title,subject:currentLesson.subject,correct:ok,help:control.help});
      control.attempts++;
      control.solved=ok||control.attempts>=2;
      control.feedback=ok?(control.attempts===1?(control.help?"Con đã biết dùng gợi ý rồi! ":"Con tự tìm ra rồi! "):"Con đã sửa được rồi! ")+ch.explanation:
        control.solved?"Cùng xem lại nhé. "+ch.options[ch.correctIndex]+". "+ch.explanation:
        "Thử lại nhé. "+(ch.reasons?.[i]||helper(part));
      lesson(part);
    }
  }
  stage.addEventListener("click",e=>{
    if(getOpenModal())return;
    const b=e.target.closest("[data-do]");
    if(b&&part)act(b.dataset.do);
    if(e.target.closest("#again5"))again();
  });
  function setup(isQuiz){
    if(!getOpenModal())fromHome=false;
    document.body.classList.toggle("book6",!!currentLesson?.bookNo);
    if(isQuiz||!currentLesson?.steps?.[currentIndex]?.guided){part=null;control=null;}
    document.body.classList.toggle("guided5",!isQuiz&&!!currentLesson?.steps?.[currentIndex]?.guided);
    document.body.classList.toggle("testing5",!!isQuiz);
    remember();
    active=!getOpenModal()&&!quizAnswered;
    lastInput=performance.now();
  }
  function again(){
    if(!quizAnswered||quizRevealTimer!==null)return;
    const l=currentLesson;
    if(l.bookNo)return bookNext();
    if(l.course)return begin(Courses.make(l.course,journal().model(),l.round+1));
    const alt=Study.quizCopy(l.steps.find(x=>x.practice)?.practice);
    if(alt&&!l.isExtra)return begin({...l,quiz:alt,isExtra:true,steps:[],title:l.title+" • Luyện thêm"});
    if(l.subject==="toan"){
      const m=l.quiz.question.match(/^\s*(\d+)\s*([+×x*−-])\s*(\d+)\s*(?:=|bằng)?\s*(?:mấy)?\s*\??$/i);
      if(m&&+m[1]<10000&&+m[3]<10000){
        const a=Number(m[1])+1,b=Number(m[3]),op=m[2],n=op==="+"?a+b:"−-".includes(op)?a-b:a*b;
        const values=[n,n+1,n+2,n+3];values.push(...values.splice(0,Math.floor(Math.random()*4)));
        return begin({...l,title:"Luyện tính",steps:[],quiz:{question:a+" "+op+" "+b+" = ?",options:values.map(String),correctIndex:values.indexOf(n),explanation:a+" "+op+" "+b+" = "+n}});
      }
    }
    const q=Study.quizCopy(l.quiz),answer=q.options[q.correctIndex];
    q.options.push(q.options.shift());if(q.reasons)q.reasons.push(q.reasons.shift());q.correctIndex=q.options.indexOf(answer);
    begin({...l,quiz:q,steps:[]});
  }
  function isLearning(){
    const id=getOpenModal()?.id;
    return !document.hidden&&(id==="review-modal"&&rvList.length&&!modalSession.answered||
      id==="club"&&document.querySelector("#club [data-act^='ans-']")||(!id&&active&&!quizAnswered&&currentLesson&&!navMode));
  }
  function flushTime(){
    const seconds=Math.floor(used/1000);
    if(seconds>0){used-=seconds*1000;journal().append("activity",{seconds});}
  }
  function tick(flush=false){
    const now=performance.now();
    if(isLearning()&&now-lastInput<90000)used+=Math.min(5500,now-lastTick);
    lastTick=now;
    if(used>=60000||flush&&used>=5000)flushTime();
    if(isLearning()){
      const s=journal().model(),tag=Study.day()+"-"+s.goal;
      if(s.focusSeconds*1000+used>=s.goal*60000 && get("rest","")!==tag){
        save("rest",tag);$("pause5").hidden=false;
        setTimeout(()=>$("pause5").hidden=true,12000);
      }
    }
  }
  function touch(){lastInput=performance.now();}
  setInterval(tick,5000);
  document.addEventListener("visibilitychange",()=>{if(document.hidden)flushTime();else lastTick=performance.now();});
  window.addEventListener("pagehide",flushTime);
  function switchChild(){flushTime();used=0;lastSeen=0;part=null;control=null;active=false;$("pause5").hidden=true;}
  function remote(c){
    touch();
    if(getOpenModal())return false;
    if([8,27,10009].includes(c)&&!navMode){if(currentLesson?.bookNo)bookBack();else home();return true;}
    if(navMode)return false;
    if(currentLesson?.bookNo&&quizAnswered&&c>=37&&c<=40)return true;
    if(part){
      if(c===72||c===406){act("help");return true;}
      if(c===13||c>=37&&c<=40){move(stage,c);return true;}
    }
    if(quizAnswered&&quizRevealTimer===null&&c===13){if(performance.now()>=nextAllowedAt)again();return true;}
    return false;
  }
  return {padMs,skipWake,tvGuard,home,refresh,leaving,received,keyHome,remote,setup,lesson,finish,rate,clearSpoken,highlight,touch,switchChild,begin,again};
})();
