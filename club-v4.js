// Đảo Mây. The main TV dispatcher owns all remote events.
const Club = (() => {
  "use strict";
  const box=document.getElementById("club"), esc=Study.esc;
  const pages={home:"Nhiệm vụ",pet:"Thú cưng",shop:"Cửa hàng",boss:"Đấu Boss"};
  let page,notice,round,confirming,token=0;
  const button=(id,text,cls="")=>`<button type="button" data-act="${id}" class="${cls}">${text}</button>`;
  const track=(a,b)=>`<div class="track"><i style="width:${Math.min(100,100*a/b)}%"></i></div>`;
  const stageName=["Trứng","Bé con","Trưởng thành","Siêu sao"];

  function scene(s,boss=false){
    const dusk=boss||s.wear.sky,kind=boss?"boss":s.pet;
    const color=({cat:"#ffbd69",rabbit:"#fff6ee",dragon:"#76e5aa",boss:"#ae8fff"})[kind];
    const ears={
      cat:"M-57 -18 L-54 -77 Q-50 -86 -15 -54 M57 -18 L54 -77 Q50 -86 15 -54",
      rabbit:"M-39 -30 Q-70 -115 -37 -109 Q-17 -108 -13 -43 M39 -30 Q70 -115 37 -109 Q17 -108 13 -43",
      dragon:"M-52 -28 Q-82 -49 -71 -64 L-23 -45 M52 -28 Q82 -49 71 -64 L23 -45",
      boss:"M-48 -32 Q-78 -44 -70 -84 L-21 -41 M48 -32 Q78 -44 70 -84 L21 -41"
    };
    const pin=kind==="cat"?"#8e5126":kind==="rabbit"?"#bc8397":kind==="boss"?"#442684":"#246c54";
    const buddy= !boss && (!s.stage||!kind) ?
      '<path d="M0 -70 C-54 -70 -84 54 0 54 C84 54 54 -70 0 -70Z" fill="#fff9cc" stroke="#cf8b43" stroke-width="4"/><path d="M-44 -8L-23 9L-5 -8L13 8L30 -9L44 1" stroke="#ffc66c" fill="none" stroke-width="8"/><circle cx="0" cy="-40" r="10" fill="#ffbd74"/><circle cx="15" cy="27" r="7" fill="#ffc680"/>' :
      `<g stroke="${pin}" stroke-width="4" fill="${color}" stroke-linejoin="round">
        ${s.stage===3||boss?'<path d="M-34 8L-100 -26Q-111 29 -36 36M34 8L100 -26Q111 29 36 36" fill="#ffdf95"/>':""}
        <ellipse cy="23" rx="43" ry="40"/><ellipse cy="33" rx="26" ry="24" fill="#fff5da" stroke="none"/>
        <ellipse cx="-30" cy="52" rx="18" ry="11"/><ellipse cx="30" cy="52" rx="18" ry="11"/>
        <path d="${ears[kind]}" fill="${boss?"#ffd567":color}"/>
        <rect x="-60" y="-58" width="120" height="93" rx="45"/>
        ${kind==="dragon"?'<path d="M-20 -55L-10 -78L2 -58L16 -75L23 -53" fill="#ffe387"/>':""}
        <g fill="#212645" stroke="none"><ellipse cx="-24" cy="-15" rx="7" ry="10"/><ellipse cx="24" cy="-15" rx="7" ry="10"/>
        <circle cx="-26" cy="-19" r="2.6" fill="white"/><circle cx="22" cy="-19" r="2.6" fill="white"/>
        <g fill="#ff9293"><ellipse cx="-39" cy="1" rx="10" ry="5"/><ellipse cx="39" cy="1" rx="10" ry="5"/></g></g>
        <path d="M-10 2Q0 14 10 2" fill="none" stroke="#342541" stroke-linecap="round"/>
        ${boss?'<path d="M-35 -36L-16 -28M35 -36L16 -28" stroke-width="6"/>':""}
        ${!boss&&s.wear.hat==="crown"?'<path d="M-25 -55L-33 -87L-11 -73L0 -97L13 -73L34 -87L26 -55Z" fill="#ffde51" stroke="#b27617"/>':""}
        ${!boss&&s.wear.hat==="bow"?'<path d="M-45 -57l-17 -15v27l34 -27v27Z" fill="#ff7baf" stroke="#aa356b"/>':""}
        ${!boss&&s.wear.hat==="scarf"?'<path d="M-30 31Q0 44 30 31L22 45L34 61L20 64L8 47Q-20 48 -30 31Z" fill="#ff7a64" stroke="#a94244"/>':""}
      </g>`;
    return `<svg class="land" viewBox="0 0 470 275" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${dusk?"#2d256a":"#6ac8ff"}"/><stop offset="1" stop-color="${dusk?"#b384e6":"#f3fcd9"}"/></linearGradient></defs>
      <rect width="470" height="275" fill="url(#sky)"/>
      <circle cx="365" cy="63" r="31" fill="#fff1b4"/>${dusk?'<circle cx="353" cy="53" r="27" fill="#51418d"/>':""}
      <g fill="white" opacity=".8">${dusk?Array.from({length:27},(_,i)=>`<circle cx="${i*71%460}" cy="${i*33%150}" r="${1+i%3}"/>`).join(""):'<path d="M32 82Q39 60 64 67C78 24 124 43 124 66Q160 61 164 82Z"/><path d="M320 113Q328 91 350 99Q371 63 391 97Q420 92 430 113Z"/>'}</g>
      <path d="M0 190 Q113 81 246 184Q396 112 470 163V275H0Z" fill="${dusk?"#6557a2":"#68bea6"}"/>
      <path d="M0 216Q103 165 224 205T470 188V275H0Z" fill="${dusk?"#413c87":"#348f88"}"/>
      <ellipse cx="235" cy="261" rx="201" ry="57" fill="${dusk?"#746ccc":"#97d775"}"/>
      ${!boss&&s.wear.home?'<path d="M71 164h85v65H71Z" fill="#ffe4a2"/><path d="M59 170L113 118L168 170Z" fill="#e76d51"/><path d="M100 229v-36h25v36" fill="#976052"/>':""}
      <ellipse cx="235" cy="233" rx="73" ry="12" fill="#182558" opacity=".19"/>
      <g transform="translate(235 168) scale(${boss?1.13:s.stage===1 ? 0.8 : 1})">${buddy}</g>
      ${!boss&&s.wear.yard?[80,114,345,389].map((x,i)=>`<g transform="translate(${x} ${226+10*(i%2)})"><path d="M0 25V0" stroke="#186449" stroke-width="4"/><path d="M0 0h1" stroke="#fff1cf" stroke-linecap="round" stroke-width="25"/><circle r="6" fill="#ff9b45"/></g>`).join(""):""}
    </svg>`;
  }
  function petCard(s){
    return `<section class="card4">${scene(s)}<div class="petinfo"><div class="between"><b>${s.pet?Study.pets[s.pet]:"Trứng bí ẩn"}</b><span class="sub">${stageName[s.stage]}</span></div>
      ${track(s.fed,s.next)}<div class="sub">${s.stage===3?"Đã tiến hóa tối đa":s.pet?"Thêm "+(s.next-s.fed)+" phần ăn để lớn lên":"Chọn một người bạn để cùng học nhé!"}</div></div></section>`;
  }
  function mission(icon,name,n,goal,gems){
    return `<div class="mission"><div class="num">${icon}</div><div class="progress"><div class="between"><b>${name}</b><span class="sub">${Math.min(goal,n)}/${goal}</span></div>${track(n,goal)}</div><span class="reward">${n>=goal?"✓":"+"+gems} 💎</span></div>`;
  }
  function home(s){
    const t=s.today;
    return `<div class="cols">${petCard(s)}<section class="card4 pad"><div class="between"><h2>Thử thách hôm nay</h2><div class="stat">🔥 ${s.streak} ngày</div></div>
      ${mission("✏️","Làm 3 câu",t.count,3,2)}${mission("🎯","Trả lời đúng 2 câu",t.right,2,2)}${mission("⚡","Đánh bại Boss",t.boss,5,5)}
      <p class="sub">Mỗi câu đúng nhận 1 🍎. Kim cương tự cộng khi đủ mục tiêu.</p>
      </section></div><div class="panel-foot">${button("lessons","Chọn bài học","primary")}${button("review","Ôn lại · "+s.due.length)}${button("world","Bản đồ")}${button("sync","Đồng bộ")}</div>`;
  }
  function pet(s){
    return `<div class="cols">${petCard(s)}<section class="card4 pad"><h2>Bạn đồng hành</h2><div class="grid">${Object.keys(Study.pets).map(k=>button("pet-"+k,Study.pets[k],s.pet===k?"current":"")).join("")}${button("feed","Cho ăn · "+s.food+" 🍎","primary")}</div>
      <div class="result">${s.fed} lần cho ăn · Kỷ lục ${s.best} ngày<br>${s.best>=7?"Đã mở khăn 7 ngày!":"Học 7 ngày liên tiếp để nhận khăn."}</div>
      <p class="sub">Nở sau 1 phần ăn, lớn sau 5, tiến hóa sau 12. Nghỉ học hay đổi bạn vẫn giữ cấp.</p></section></div>`;
  }
  function shop(s){
    const cards=Object.keys(Study.goods).map(k=>{
      const [name,cost,slot]=Study.goods[k];
      const text=s.owned[k]?(s.wear[slot]===k?"Tháo":"Dùng"):cost?cost+" 💎":"Chuỗi 7 ngày";
      return button("item-"+k,name+" · "+text);
    });
    for(const r of s.rewards)cards.push(button("gift-"+r.id,esc(r.title)+" · "+r.price+" 💎"));
    return `<div class="cols">${petCard(s)}<section class="card4 pad"><h2>Góc đổi quà</h2><div class="sub">Chỉ dùng kim cương. Điểm học tập giữ nguyên.</div>
      <div class="shop"><div class="grid">${cards.join("")}</div><p class="sub">${s.pending.map(x=>"Đang chờ bố mẹ trao • "+esc(x.title)).join("<br>")||"Bố mẹ có thể thêm quà từ điện thoại."}</p></div></section></div>`;
  }
  function makeQuestion(s){
    const n=s.today.tries, k=Study.day()+n, small=s.pid==="be1_lop1";
    const a=k%6+2,b=(k*3+1)% (10-a)+1, m=3+k%7, p=2+(k*5)%8;
    const bank=small?[
      ["toan",a+" + "+b+" = ?",a+b,a+b-1,a+b+1],
      ["vi","Tiếng nào có vần “ong”?","trong","ông","oan"],
      ["en","“Cat” là con gì?","Mèo","Cá","Chó"],
      ["khoahoc","Bộ phận nào giúp con nhìn?","Mắt","Tai","Tay"],
      ["toan",(a+b)+" − "+a+" = ?",b,b-1,b+1],
      ["vi","Từ nào chỉ con vật?","Thỏ","Đỏ","Bàn"],
      ["en","“Green” là màu gì?","Xanh lá","Đỏ","Vàng"],
      ["khoahoc","Cây hút nước qua đâu là chính?","Rễ","Hoa","Quả"],
      ["toan","Số liền sau "+a+" là số nào?",a+1,a-1,a],
      ["vi","Tiếng nào bắt đầu bằng âm m?","mưa","nắng","gió"],
      ["en","“Red” là màu gì?","Đỏ","Vàng","Xanh lá"],
      ["khoahoc","Bộ phận nào của cây thường có màu xanh?","Lá","Rễ","Hạt"],
      ["toan","Tìm số còn thiếu • "+a+" + ? = "+(a+b),b,b+2,b+1],
      ["vi","Chọn từ chỉ đồ dùng học tập.","Bút","Mây","Gió"],
      ["en","“Book” là gì?","Quyển sách","Bút chì","Thước kẻ"],
      ["khoahoc","Dùng giác quan nào để nhận biết mùi hoa?","Khứu giác","Thị giác","Thính giác"]
    ]:[
      ["toan",m+" × "+p+" = ?",m*p,m*p+2,m*p-2],
      ["vi","Tính từ trong câu “Bầu trời xanh.” là từ nào?","xanh","trời","bầu"],
      ["en","“I am a student.” có nghĩa là gì?","Tôi là học sinh","Tôi là bác sĩ","Tôi là giáo viên"],
      ["khoahoc","Hơi nước chuyển thành giọt nước gọi là gì?","Ngưng tụ","Bay hơi","Đông đặc"],
      ["toan","Tổng hai số là "+(2*m+2*p)+" và hiệu là "+(2*p)+". Tìm số lớn.",m+2*p,m,m+p],
      ["vi","Từ nào đồng nghĩa với “dũng cảm”?","Can đảm","Rụt rè","Chậm chạp"],
      ["en","Chọn từ đúng • She ___ a book.","has","have","are"],
      ["khoahoc","Vật nào dẫn nhiệt tốt nhất?","Thìa nhôm","Đũa gỗ","Cốc nhựa"],
      ["toan","Hình chữ nhật dài "+(m+2)+" cm, rộng "+m+" cm. Chu vi là bao nhiêu cm?",4*m+4,2*m+2,4*m],
      ["vi","Chủ ngữ trong câu “Đàn chim đang bay.” là gì?","Đàn chim","đang bay","bay"],
      ["en","Chọn từ đúng • They ___ playing.","are","is","am"],
      ["khoahoc","Âm thanh tạo ra khi vật thế nào?","Rung động","Đứng yên","Đổi màu"],
      ["toan","Một phần tư của "+(4*m)+" là bao nhiêu?",m,m+1,m*2],
      ["vi","Từ nào trái nghĩa với “tiết kiệm”?","Lãng phí","Dành dụm","Chăm chỉ"],
      ["en","“How many” dùng để hỏi về điều gì?","Số lượng","Màu sắc","Nơi chốn"],
      ["khoahoc","Chất khí nào cần cho sự cháy?","Ô-xi","Ni-tơ","Khí các-bô-níc"]
    ];
    const [subject,q,good,...other]=bank[(Study.day()*5+n)%bank.length];
    const index=(k*7+Math.floor(k/3))%3;
    other.splice(index,0,good);
    return {subject,q,index,options:other,day:Study.day(),started:performance.now()};
  }
  function boss(s){
    const hits=s.today.boss;
    const left=`<section class="card4">${scene(s,true)}<div class="petinfo"><div class="between"><b>Boss Mây Tím</b><b>${hits}/5</b></div>${track(hits,5)}<div class="sub">Đúng 5 câu nhận thêm 5 💎</div></div></section>`;
    let right;
    if(hits>=5)right='<h2>Chiến thắng! +5 💎</h2><div class="result">Con đã phá tan mây tím. Hẹn con ngày mai!</div>'+button("go-home","Xem nhiệm vụ","primary");
    else if(quizTimerLocked&&!quizAnswered)right='<h2>Con đang làm bài</h2><div class="result">Hãy trả lời câu đang tính giờ trước khi đấu Boss nhé.</div>'+button("exit","Về bài học","primary");
    else if(!round)right='<h2>Thử sức cùng Boss</h2><div class="result">Mỗi câu đúng được 10 điểm và 1 quả táo. Trả lời sai vẫn giữ số câu đúng. Không giới hạn thời gian.</div>'+button("start","Bắt đầu","primary");
    else right='<b class="stat">'+Study.names[round.subject]+'</b><h2 class="question">'+esc(round.q)+'</h2>'+(round.done?
      '<div class="result">'+esc(round.msg)+'</div>'+button("start","Câu tiếp theo","primary"):
      '<div class="grid">'+round.options.map((x,i)=>button("ans-"+i,esc(x))).join("")+'</div>');
    return '<div class="cols">'+left+'<section class="card4 pad">'+right+'</section></div>';
  }
  function focus(btn){
    if(!btn)return;
    const old=box.querySelector(".modal-focused");
    if(old)old.classList.remove("modal-focused");
    btn.classList.add("modal-focused");
    btn.focus();
    btn.scrollIntoView({block:"nearest",inline:"nearest"});
  }
  function render(target){
    const s=journal().model();
    let content;
    if(confirming){
      content='<section class="card4 pad"><h2>Đổi '+esc(confirming.name)+'?</h2><p class="result">Dùng '+confirming.price+' trong '+s.gems+' kim cương.</p><div class="grid">'+button("cancel","Quay lại")+button("yes","Đồng ý","primary")+"</div></section>";
      target="cancel";
    } else content=({home,pet,shop,boss})[page](s);
    box.innerHTML=`<div class="bar"><div><h1>Đảo Mây <span class="stat">5.0</span></h1><div class="sub">${esc(Study.display(s))} · ${s.points} điểm</div></div>
      <div class="metrics">🍎 ${s.food}　💎 ${s.gems}　⚡ ${s.bossWins} Boss</div>${button("exit","Đóng")}</div>
      <div class="rail">${Object.keys(pages).map(k=>button("go-"+k,pages[k],page===k?"current":"")).join("")}</div>${content}
      <div class="hint"><span class="note" role="status">${esc(notice||"◀ ▶ ▲ ▼ Chọn  ·  OK Mở  ·  Back Quay lại")}</span><span id="club-status">${esc(journal().status())}</span></div>`;
    const items=Array.from(box.querySelectorAll("button"));
    focus(items.find(b=>b.dataset.act===target)||box.querySelector(".primary")||box.querySelector(".current"));
  }
  function open(start="home"){
    page=start;notice="";round=null;confirming=null;
    const session=showModal(box);
    const j=journal();
    const seq=++token;
    render("go-"+page);
    // Keep the focused DOM node during a refresh unless visible data changed.
    const snapshot=()=>{const s=j.model();return JSON.stringify([s.today,s.points,s.gems,s.food,s.fed,s.pet,s.wear,s.owned,s.rewards,s.claims,s.streak,s.bossWins,s.due.length]);};
    const before=snapshot();
    j.refresh().then(()=>{
      if(session!==modalSession||seq!==token||before===snapshot())return;
      render(box.querySelector(".modal-focused")?.dataset.act);
    });
  }
  function action(id){
    if(getOpenModal()!==box || modalSession.profile!==currentChildProfile)return;
    const j=journal(),s=j.model();
    notice="";
    if(id==="exit")return closeAllModals();
    if(id.startsWith("go-")){if(typeof stopVoice==="function") stopVoice();page=id.slice(3);confirming=null;return render(id);}
    if(id==="lessons")return openSyllabus();
    if(id==="world")return openWorldMap();
    if(id==="review")return openSmartReview();
    if(id==="sync")return open();
    if(id==="start"){
      if(s.today.boss>=5||quizTimerLocked&&!quizAnswered)return render();
      round=makeQuestion(s);speak(round.q);return render("ans-0");
    }
    if(id.startsWith("ans-")){
      if(!round||round.done||s.today.boss>=5)return;
      if(quizTimerLocked&&!quizAnswered||round.day!==Study.day()){round=null;return render();}
      round.done=true;
      const ok=Number(id.slice(4))===round.index;
      const elapsedSec=Math.floor((performance.now()-round.started)/1000);
      j.append("answer",{boss:true,title:"Boss Mây Tím",subject:round.subject,question:round.q,isCorrect:ok,
        quiz:{question:round.q,options:round.options.map(String),correctIndex:round.index},
        wrongCount:ok?0:1,reason:ok?"correct":"wrong",points:ok?10:0,elapsedSec,nextReviewAt:Date.now()+Study.DAY});
      round.msg=ok?"Đúng rồi! +10 điểm và 1 quả táo.":"Cùng cô xem đáp án nhé! Đó là "+round.options[round.index]+". Cùng thử câu khác nhé!";
      speak(ok&&s.today.boss===4?"Chiến thắng! Con đã vượt qua Boss Mây Tím!":round.msg);
      return render("start");
    }
    if(id.startsWith("pet-")){
      const pet=id.slice(4);
      if(pet!==s.pet)j.append("pet",{pet});
      notice="Đã chọn "+Study.pets[pet];
    }else if(id==="feed"){
      if(!s.pet)notice="Chọn một bạn trước nhé!";
      else if(!s.food)notice="Trả lời đúng để nhận táo nhé!";
      else if(s.stage===3)notice="Bạn đã đạt cấp cao nhất!";
      else {j.append("feed");notice=s.fed+1===s.next?"Bạn đã lớn thêm một cấp!":"Ngon quá! Cảm ơn con.";}
    }else if(id==="cancel"){
      id=confirming.source;confirming=null;
    }else if(id==="yes" && confirming){
      const c=confirming;confirming=null;id=c.source;
      if(c.price>s.gems)notice="Chưa đủ kim cương.";
      else if(c.item&&!s.owned[c.item]){j.append("item",{item:c.item,equip:true});notice="Đã trang trí • "+c.name;}
      else if(c.gift&&s.rewards.some(r=>r.id===c.gift)&&!s.pending.some(r=>r.gift===c.gift)){
        j.append("claim",{target:c.gift});notice="Đã đổi! Chờ bố mẹ trao quà nhé.";
      }else notice="Quà đã thay đổi. Hãy chọn lại.";
    }else if(id.startsWith("item-")){
      const item=id.slice(5),[name,price,slot]=Study.goods[item];
      if(s.owned[item])j.append("item",{item,equip:s.wear[slot]!==item});
      else if(!price)notice="Học 7 ngày liên tiếp để mở khóa.";
      else if(s.gems<price)notice="Cần thêm "+(price-s.gems)+" kim cương.";
      else confirming={item,price,name,source:id};
    }else if(id.startsWith("gift-")){
      const gift=id.slice(5),g=s.rewards.find(r=>r.id===gift);
      if(!g)return render();
      if(s.pending.some(r=>r.gift===gift))notice="Con đang chờ bố mẹ trao quà này.";
      else if(s.gems<g.price)notice="Cần thêm "+(g.price-s.gems)+" kim cương.";
      else confirming={gift,price:g.price,name:g.title,source:id};
    }
    render(id);
  }
  function key(c){
    if([8,27,10009].includes(c)){
      if(confirming)return action("cancel");
      if(page!=="home")return action("go-home");
      return closeAllModals();
    }
    const here=box.querySelector(".modal-focused");
    if(!here)return render();
    if(c===13)return here.click();
    if(c<37||c>40)return;
    const buttons=Array.from(box.querySelectorAll("button"));
    const i=buttons.indexOf(here);
    if(c===37||c===39)return focus(buttons[(i+(c===37?-1:1)+buttons.length)%buttons.length]);
    const r=here.getBoundingClientRect();
    let best=null,cost=Infinity;
    for(const b of buttons){
      const t=b.getBoundingClientRect(),dy=(t.top-r.top)*(c===40?1:-1);
      if(dy<10)continue;
      const dx=Math.abs(t.left+t.width/2-r.left-r.width/2);
      if(dy+dx*.35<cost){best=b;cost=dy+dx*.35;}
    }
    if(best)focus(best);
  }
  box.addEventListener("click",e=>{
    const b=e.target.closest("button[data-act]");
    if(b)action(b.dataset.act);
  });
  return {open,key};
})();
