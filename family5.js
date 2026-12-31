// Phone tools use the existing two learner journals. Never export API secrets.
const Family=(()=>{
  const $=id=>document.getElementById(id);
  let span=7,selected="",state;
  const pct=(n,d)=>d?Math.round(100*n/d)+"%":"—";
  const duration=n=>n<60?n+" giây":Math.floor(n/60)+" phút "+n%60+" giây";
  function render(s){
    if(s.pid!==pdCurrent)return;
    state=s;
    if(selected!==s.pid){
      selected=s.pid;
      $("family-note").textContent="";
      $("minutes5").value=s.goal;
      $("minutes5").dataset.dirty="";
    }
    if(!$("minutes5").dataset.dirty)$("minutes5").value=s.goal;
    const today=Study.day(),days=Array.from({length:span},(_,i)=>today+1-span+i);
    const daily=days.map(day=>({day,seconds:s.seconds[day]||0,rows:s.rows.filter(r=>r.createdAt&&Study.day(r.createdAt)===day)}));
    const rows=daily.flatMap(x=>x.rows), max=Math.max(1,...daily.map(x=>x.rows.length));
    const right=rows.filter(r=>r.isCorrect),withHelp=rows.filter(r=>r.hinted);
    const chart=daily.map(({day,seconds,rows})=>{
      const count=rows.length,first=rows.filter(x=>x.independent).length;
      return '<div class="pd-day" title="'+Study.label(day)+' · '+duration(seconds)+'"><b>'+count+'</b><div style="height:'+Math.round(73*count/max)+'px"><i style="height:'+100*first/(count||1)+'%"></i></div><small>'+Study.label(day)+'</small></div>';
    }).join("");
    const groups=new Map();
    for(const r of rows){
      const key=Study.names[r.subject]+" · "+(r.topic||r.title||"Bài tập");
      if(!groups.has(key))groups.set(key,{title:key,n:0,first:0,miss:0});
      const g=groups.get(key);g.n++;if(r.independent)g.first++;
      if(r.lastReview===false||(!r.independent&&r.lastReview!==true))g.miss++;
    }
    const topics=Array.from(groups.values()).sort((a,b)=>b.miss-a.miss||b.n-a.n);
    const topicList=list=>list.length?list.slice(0,5).map(g=>'<p>'+Study.esc(g.title)+' · '+g.first+'/'+g.n+' tự làm đúng</p>').join(""):"<p>Chưa đủ dữ liệu.</p>";
    const weak=topics.filter(g=>g.miss),strong=topics.filter(g=>!g.miss&&g.first>=2);
    const tomorrow=s.due[0]||s.cards.find(q=>q.due&&q.due<=Date.now()+Study.DAY);
    $("stats5").innerHTML='<strong>Hôm nay · '+duration(s.focusSeconds)+' / '+s.goal+' phút</strong>'+
      '<p>Trong '+span+' ngày · '+duration(daily.reduce((n,x)=>n+x.seconds,0))+' học trên TV</p>'+
      '<div class="chart5" tabindex="0"><div class="pd-chart" style="min-width:'+span*37+'px">'+chart+'</div></div>'+
      '<small>Xanh lá là tự làm đúng. Xanh nhạt là các lượt còn lại.</small>'+
      '<p>Đúng lần đầu không gợi ý <b>'+pct(rows.filter(r=>r.independent).length,rows.length)+'</b><br>Đúng trong các lượt có gợi ý <b>'+pct(withHelp.filter(r=>r.isCorrect).length,withHelp.length)+'</b> ('+withHelp.length+' lượt có gợi ý)<br>Đúng chung '+right.length+'/'+rows.length+' lượt</p>'+
      '<h3>Cần luyện thêm</h3>'+topicList(weak)+'<h3>Đã tự làm tốt</h3>'+topicList(strong)+
      '<div class="p-offline-tip"><b>Gợi ý ngày mai</b><br>'+Study.esc(tomorrow?"Ôn lại "+(tomorrow.title||tomorrow.question||"câu đến hạn")+".":weak.length?"Làm thêm một ví dụ về "+weak[0].title+".":"Chọn một bài mới rồi để con giảng lại bằng lời của mình.")+'</div>';
    const chartBox=$("stats5").querySelector(".chart5");chartBox.scrollLeft=chartBox.scrollWidth;
    $("week5").setAttribute("aria-pressed",span===7);$("month5").setAttribute("aria-pressed",span===30);
  }
  function notice(message){$("family-note").textContent=message;}
  $("week5").onclick=()=>{span=7;render(state);};
  $("month5").onclick=()=>{span=30;render(state);};
  $("minutes5").oninput=()=>{$("minutes5").dataset.dirty="yes";};
  $("goal5").onsubmit=async e=>{
    e.preventDefault();
    const j=Study.open(pdCurrent),goal=Number($("minutes5").value);
    if(!Number.isInteger(goal)||goal<1||goal>120)return;
    $("minutes5").dataset.dirty="";
    j.append("minutes",{goal});const status=await j.settled();
    if(j===Study.open(pdCurrent))$("goal-note").textContent=status==="Đã đồng bộ"?"Đã lưu. Làm mới TV để nhận mốc nhắc nghỉ.":status;
  };
  async function bundle(){
    const all={};
    for(const pid of Object.keys(Study.profiles)){
      const j=Study.open(pid);await j.refresh();await j.settled();
      if(j.status()!=="Đã đồng bộ")throw Error("Chờ đồng bộ đủ hai hồ sơ rồi sao lưu.");
      all[pid]=j.snapshot();
    }
    return {format:"cogiaotv-5",savedAt:Date.now(),profiles:all,legacyScore:await Study.legacy()};
  }
  async function inspect(data){
    if(data?.format!=="cogiaotv-5"||!data.profiles)throw Error("Không đúng tệp sao lưu Cô Giáo TV 5.");
    const pending=[];
    for(const pid of Object.keys(Study.profiles)){
      const j=Study.open(pid);await j.refresh();await j.settled();
      pending.push(j.missing(data.profiles[pid]).length);
    }
    return pending;
  }
  $("export5").onclick=async()=>{
    try{
      notice("Đang kiểm tra hai hồ sơ…");
      const data=await bundle(),link=document.createElement("a");
      link.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:"application/json"}));
      link.download="Co-Giao-TV-"+new Date().toISOString().slice(0,10)+".json";
      link.click();setTimeout(()=>URL.revokeObjectURL(link.href),20000);
      notice("Đã tạo bản sao hai hồ sơ. Hãy giữ tệp này ở nơi riêng tư.");
    }catch(e){notice(e.message);}
  };
  $("restore5").onchange=async e=>{
    const file=e.target.files[0];if(!file)return;
    try{
      notice("Đang kiểm tra tệp, chưa ghi dữ liệu…");
      const data=JSON.parse(await file.text()),counts=await inspect(data);
      if(!counts.some(Boolean))return notice("Không thiếu mục nào. Giữ nguyên hai hồ sơ.");
      if(!confirm("Thêm "+counts[0]+" mục lớp 1 và "+counts[1]+" mục lớp 4 còn thiếu? Chỉ dùng bản sao của gia đình."))return notice("Đã hủy.");
      for(const pid of Object.keys(Study.profiles))await Study.open(pid).restore(data.profiles[pid]);
      notice("Đã bổ sung mục thiếu. Không thay thế lịch sử cũ.");
      loadParentDash(pdCurrent);
    }catch(err){notice(err.message);}finally{e.target.value="";}
  };
  return {render,bundle,inspect};
})();
