// Local guided lessons. Number choices are generated from the same quantities
// as the diagrams. No network, model call or extra subscription is required.
const Courses=(()=>{
  const esc=Study.esc;
  function shuffle(list){
    const a=list.slice();
    for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
    return a;
  }
  function quiz(question,answer,others,explanation,more={}){
    const options=shuffle(Array.from(new Set([answer,...others].map(String))));
    return {...more,question,options,correctIndex:options.indexOf(String(answer)),explanation};
  }
  const num=(q,n,why,more)=>quiz(q,n,[n+1,n-1,n+2],why,more);
  const step=(heading,visual,speech,simpler,picture,check)=>({guided:true,heading,visual,speech,simpler,picture,check});
  const types={
    add:["Vườn táo biết đếm","toan","apple"],
    sticks:["Bó que tính","toan","sticks"],
    sums:["Tổng và hiệu","toan","bars"],
    parts:["Chia đều chiếc bánh","toan","pie"],
    shape:["Xưởng hình học","toan","shape"],
    words:["Nghe và chọn hình","en","words"],
    lang:["Thám tử tiếng Việt","vi","book"],
    nature:["Khám phá thiên nhiên","khoahoc","leaf"]
  };
  const menu=small=>small?["add","sticks","shape","words","lang","nature"]:["sums","parts","shape","words","lang","nature"];
  const fruit=[["Apple","quả táo","🍎","This is an apple."],["Banana","quả chuối","🍌","I like bananas."],["Orange","quả cam","🍊","This is an orange."],["Grape","quả nho","🍇","I like grapes."]];
  const jobs=[["Doctor","bác sĩ","🩺","A doctor treats patients."],["Teacher","giáo viên","📚","A teacher helps us learn."],["Farmer","nông dân","🌾","A farmer grows rice."],["Cook","đầu bếp","🍳","A cook makes soup."]];
  const colors=[["Red","màu đỏ","🔴","The apple is red."],["Blue","màu xanh dương","🔵","The sky is blue."],["Yellow","màu vàng","🟡","The sun looks yellow."],["Green","màu xanh lá","🟢","The leaf is green."]];
  const facts={
    lang:[
      [["Vần an","bàn","bút","Con đặt sách lên bàn.","Tiếng bàn có âm b và vần an."],["Vần ong","ong","ông","Con ong tìm hoa.","Vần ong bắt đầu bằng o, khác với vần ông bắt đầu bằng ô."],["Vần ai","tai","ta","Đôi tai giúp con nghe.","Khi đọc tiếng tai, con nghe vần ai ở cuối."]],
      [["Động từ","nhảy","mèo","Chú mèo nhảy qua rào.","Nhảy chỉ hoạt động. Mèo là tên con vật."],["Tính từ","xanh","trời","Bầu trời xanh.","Xanh miêu tả màu sắc của bầu trời."],["Danh từ","chim","hót","Chim hót líu lo.","Chim là tên con vật. Hót là hoạt động."]]
    ],
    nature:[
      [["Nghe tiếng chim","Tai","Mắt","Chú chim đang hót.","Tai đón nhận âm thanh."],["Nhìn thấy màu","Mắt","Mũi","Bông hoa màu đỏ.","Mắt giúp con nhìn thấy màu sắc."],["Ngửi hương hoa","Mũi","Tai","Hoa nhài thơm quá!","Mũi giúp con nhận biết mùi hương."]],
      [["Nước thành hơi","Bay hơi","Đông đặc","Nước trên áo ướt dần biến thành hơi.","Nước lỏng chuyển thành hơi gọi là bay hơi."],["Hơi nước thành giọt","Ngưng tụ","Nóng chảy","Mặt ngoài cốc lạnh có những giọt nước.","Hơi nước trong không khí gặp lạnh có thể ngưng tụ thành giọt."],["Nước thành đá","Đông đặc","Bay hơi","Nước trong khay đá chuyển sang thể rắn.","Chuyển từ thể lỏng sang thể rắn là đông đặc."]]
    ]
  };
  function make(id,s,round=0){
    const small=s.pid==="be1_lop1",grade=small?1:4;
    const [title,subject]=types[id], g=Study.guidance(s,subject),level=g.level;
    const lesson={title,subject,grade,profile:s.pid,course:id,round,level,topic:title};
    const steps=lesson.steps=[];
    const r=round%3;
    if(id==="add"||id==="sticks"){
      const a=[2,4,6][level]+round%2,b=level===0?1:Math.min(10-a,2+(round+1)%3);
      const stick=id==="sticks", noun=stick?"que tính":"quả táo";
      const pic=(x,y,count=false)=>({kind:stick?"sticks":"apple",a:x,b:y,count});
      steps.push(step("Con nhìn thấy bao nhiêu?",stick?"Đếm que tính":"Đếm táo","Con đếm từ trái sang phải nhé.","Mỗi lần chỉ vào một "+noun+", con đọc một số. Bắt đầu từ một.",pic(a,0),
        num("Có mấy "+noun+"?",a,"Mỗi "+noun+" chỉ đếm một lần.")));
      steps.push(step("Thêm một nhóm",a+" + "+b+" = ?","Cô thêm "+b+" "+noun+". Con đếm tiếp từ "+a+" nhé.","Giữ số "+a+" trong đầu. Mỗi lần thêm một, con đọc số tiếp theo.",pic(a,b),
        num("Tất cả có bao nhiêu?",a+b,"Sau "+a+", đếm thêm "+b+" lần là "+(a+b)+".")));
      steps.push(step("Cùng đếm lại",a+" + "+b+" = "+(a+b),"Mỗi hình sáng lên ứng với một số.","Con có thể giơ "+b+" ngón tay, gập từng ngón khi đếm tiếp.",pic(a,b,true)));
      const x=Math.max(1,a-1),y=b===1?2:b-1;
      lesson.quiz=num(x+" + "+y+" bằng mấy?",x+y,"Bắt đầu từ "+x+" và đếm thêm "+y+" lần, con được "+(x+y)+".",{context:"Có "+x+" quả chuối. Thêm "+y+" quả nữa."});
      lesson.quiz.picture={kind:"banana",a:x,b:y};
    }else if(id==="sums"){
      const n=[4,8,27][level]+r*2,d=[2,4,8][level]+r*2,t=n*2+d;
      const pic=phase=>({kind:"bars",n,d,t,phase});
      steps.push(step("Nhìn phần dài hơn","Tổng "+t+"   •   Hiệu "+d,"Thanh trên dài hơn thanh dưới. Phần màu cam là phần hơn.","Hiệu cho biết số lớn hơn số bé bao nhiêu. Con nhìn phần màu cam.",pic(0),
        num("Bớt mấy đơn vị thì hai thanh bằng nhau?",d,"Hiệu là "+d+", nên ta bớt "+d+" ở thanh dài.")));
      steps.push(step("Bớt phần hơn",t+" − "+d+" = "+(2*n),"Bây giờ hai thanh dài bằng nhau. Mỗi thanh là một số bé.","Lấy tổng mới chia đều cho hai thanh. Cả hai đều bằng số bé.",pic(1),
        num("Số bé là bao nhiêu?",n,"Hai phần bằng nhau nên lấy "+(2*n)+" chia 2 được "+n+".")));
      steps.push(step("Gắn phần hơn trở lại",n+" + "+d+" = "+(n+d),"Số lớn bằng số bé cộng phần hơn. Con kiểm tra lại tổng nhé.","Lấy "+n+" cộng "+(n+d)+" được "+t+". Lấy "+(n+d)+" trừ "+n+" được "+d+".",pic(2)));
      steps.push(step("Con đã tìm ra quy tắc","Số bé = (Tổng − Hiệu) : 2","Bớt phần hơn rồi chia đều. Muốn tìm số lớn, cộng lại phần hơn.","Cũng có thể thêm phần hơn vào số bé để được hai số lớn. Số lớn bằng tổng cộng hiệu, rồi chia hai.",pic(2)));
      const T=t+6,N=n+3;
      lesson.quiz=quiz("Số lớn là bao nhiêu?",N+d,[N,T/2,N+d+2],"Bớt "+d+" khỏi "+T+" rồi chia đôi được "+N+". Cộng lại "+d+" được "+(N+d)+".",{context:"Hai số có tổng "+T+" và hiệu "+d+"."});
      lesson.quiz.reasons=lesson.quiz.options.map(x=>+x===N?"Con đã tìm đúng số bé. Đề hỏi số lớn.":+x===T/2?"Chia đôi tổng ngay sẽ bỏ qua phần hơn.":"Hãy kiểm tra cả tổng lẫn hiệu.");
    }else if(id==="parts"){
      const d=[4,6,8][level],a=1+round%(d-1);
      const pic=n=>({kind:"pie",d,a:n});
      steps.push(step("Chia bánh đều nhau","Mỗi miếng to bằng nhau","Mẫu số cho biết chiếc bánh được chia thành mấy phần bằng nhau.","Con đếm tất cả các miếng, kể cả những miếng chưa tô.",pic(a),
        num("Mẫu số là mấy?",d,"Có "+d+" phần bằng nhau.")));
      steps.push(step("Đếm phần đã tô",a+" / "+d,"Tử số là số phần được tô màu. Mẫu số là tổng số phần bằng nhau.","Hãy đếm các miếng màu cam trước. Viết số đó lên trên.",pic(a)));
      const k=a===d-1?1:a+1;
      lesson.quiz=quiz("Phân số chỉ phần tô màu là gì?",k+"/"+d,[d+"/"+k,(d-k===k?0:d-k)+"/"+d,k+"/"+(d+1)],"Có "+k+" phần tô màu trong "+d+" phần bằng nhau.",{context:"Bánh được chia thành "+d+" phần bằng nhau, tô màu "+k+" phần."});
      lesson.quiz.picture=pic(k);
    }else if(id==="shape"){
      const w=[4,6,9][level]+r,h=w-2;
      const rect={kind:"shape",w,h};
      if(small){
        const sides=r===1?4:3;
        steps.push(step("Đi một vòng quanh hình","Đếm từng cạnh","Con theo dõi đường viền, đếm mỗi cạnh một lần.","Một cạnh là một đường thẳng nối hai góc liền nhau.",{...rect,sides},
          num("Hình này có mấy cạnh?",sides,"Mỗi đoạn nối hai góc liền nhau là một cạnh.")));
        steps.push(step("Gọi tên hình",sides===3?"Hình tam giác":"Hình chữ nhật","Hình tam giác có ba cạnh. Hình chữ nhật có bốn cạnh.","Dùng ngón tay vẽ theo các cạnh trên không nhé.",{...rect,sides}));
        lesson.quiz=quiz(sides===3?"Hình chữ nhật có bao nhiêu cạnh?":"Hình tam giác có bao nhiêu cạnh?",sides===3?4:3,[2,sides,5],"Tam giác có ba cạnh, hình chữ nhật có bốn cạnh.");
        lesson.quiz.picture={...rect,sides:sides===3?4:3};
      }else{
        steps.push(step("Đi quanh vườn","Dài "+w+" m  •  Rộng "+h+" m","Chu vi là độ dài một vòng quanh vườn.","Hãy đi dọc một cạnh dài rồi một cạnh rộng.",rect,num("Nửa chu vi là bao nhiêu mét?",w+h,"Cộng một chiều dài với một chiều rộng.")));
        steps.push(step("Hai cặp cạnh bằng nhau","("+w+" + "+h+") × 2 = "+(2*(w+h))+" m","Cạnh đối diện dài bằng nhau nên ta lấy hai lần tổng.","Con cộng lần lượt cả bốn cạnh cũng được.",rect));
        lesson.quiz=num("Chu vi bằng bao nhiêu mét?",2*(w+1+h),"Cộng chiều dài với chiều rộng, rồi nhân hai.",{context:"Vườn hình chữ nhật dài "+(w+1)+" m, rộng "+h+" m."});
      }
    }else if(id==="words"){
      const bank=small?(round%2?colors:fruit):jobs;
      const offset=Math.floor(round/(small?2:1))%4;
      const sets=bank.slice(offset).concat(bank.slice(0,offset));
      const n=level===0?2:level===1?3:4;
      for(const [word,meaning,symbol,sample] of sets.slice(0,n)){
        steps.push({...step("Nghe rồi nhắc lại",word+"  ·  "+meaning,"Con nghe rồi thử nói theo cô nhé.",meaning+" trong tiếng Anh là "+word+".",{kind:"word",symbol}),english:word,sample});
      }
      const target=sets[0];
      steps.push({...step("Tai ai tinh?","Nghe và chọn hình","Cô sẽ đọc một từ. Con chọn hình phù hợp nhé.","Từ cô đọc là "+target[0]+". Con nhớ lại hình ở bước trước nhé.",null,
        quiz("Con vừa nghe từ nào?",target[2],sets.slice(1,n).map(x=>x[2]),target[0]+" nghĩa là "+target[1]+".")),english:target[0],listening:true});
      const end=sets[n-1];
      lesson.quiz=quiz("“"+end[0]+"” nghĩa là gì?",end[1],sets.slice(0,n-1).map(x=>x[1]),end[0]+" nghĩa là "+end[1]+". "+end[3]);
    }else{
      const bank=facts[id][small?0:1], [name,a,b,sentence,why]=bank[r];
      const ask=([label,good,other,line,reason])=>quiz(id==="lang"?(small?"Tiếng nào có "+label.toLowerCase()+"?":"Từ nào là "+label.toLowerCase()+"?"):(small?"Con dùng bộ phận nào để "+label.toLowerCase()+"?":"Đây là hiện tượng gì?"),good,[other],reason,{context:line});
      steps.push(step("Quan sát thật kỹ",sentence,"Hãy cùng cô tìm hiểu "+name.toLowerCase()+" nhé.",why,null,ask(bank[r])));
      steps.push(step("Vì sao lại thế?",why,why,"Con thử nói lại bằng lời của mình nhé.",null));
      const another=bank[(r+1)%3];
      steps.push(step("Đến lượt con",another[3],"Con thử tìm "+another[0].toLowerCase()+" trong ví dụ mới.","Đọc chậm từng từ rồi thử loại từ chưa phù hợp.",null));
      lesson.quiz=ask(another);
    }
    if(g.assist)steps[0].support=true;
    if(id==="add"||id==="sticks"){
      lesson.quiz.reasons=lesson.quiz.options.map((x,i)=>i===lesson.quiz.correctIndex?"":+x<+lesson.quiz.options[lesson.quiz.correctIndex]?
        "Có thể con đếm thiếu. Chỉ vào từng quả khi đếm nhé.":"Hãy đếm mỗi quả đúng một lần nhé.");
    }
    return lesson;
  }
  function illustration(p){
    if(!p)return "";
    const {kind}=p;
    if(kind==="word")return '<div class="symbol5">'+esc(p.symbol)+'</div>';
    if(["apple","sticks","banana"].includes(kind)){
      const n=Math.min(12,p.a+p.b);
      const apple='<path d="M0 -15Q-22 -28 -23 -2Q-21 28 -6 22Q0 20 6 22Q21 28 23 -2Q22 -28 0 -15" fill="currentColor"/><path d="M0 -13L-1 -25" stroke="#735238" stroke-width="4"/><path d="M0 -20Q4 -35 18 -28Q13 -17 0 -20" fill="#358843"/><path d="M-15 0Q-16 -7 -10 -9" stroke="#fff9" stroke-width="5" stroke-linecap="round" fill="none"/>';
      return '<div class="fruit5">'+Array.from({length:n},(_,i)=>'<span class="piece5" style="--i:'+i+';color:'+(i<p.a?"#ee4859":"#76bb31")+'">'+(kind==="banana"?"🍌":kind==="sticks"?'<i></i>':'<svg viewBox="-30 -34 60 64">'+apple+'</svg>')+'</span>').join("")+'</div>';
    }
    if(kind==="bars"){
      const f=100*p.n/(p.n+p.d);
      return '<div class="bars5 phase'+p.phase+'"><div><i style="width:'+f+'%">'+(p.phase===2?p.n:"?")+'</i><b style="width:'+(100-f)+'%">+'+p.d+'</b></div><div><i style="width:'+f+'%">'+(p.phase===2?p.n:"?")+'</i></div></div>';
    }
    if(kind==="pie"){
      const xy=i=>[100+90*Math.sin(i*2*Math.PI/p.d),100-90*Math.cos(i*2*Math.PI/p.d)].join(" ");
      return '<svg viewBox="0 0 200 200">'+Array.from({length:p.d},(_,i)=>'<path class="wedge5" style="--i:'+i+'" d="M100 100 L'+xy(i)+' A90 90 0 0 1 '+xy(i+1)+'Z" fill="'+(i<p.a?"#ff8735":"#c3d9ed")+'" stroke="#fff" stroke-width="3"/>').join("")+'</svg>';
    }
    if(kind==="shape")return '<svg viewBox="0 0 300 190"><path d="'+(p.sides===3?"M150 15L270 165H30Z":"M30 20H270V170H30Z")+'" fill="#c0e9df" stroke="#047e74" stroke-width="9" stroke-linejoin="round" pathLength="1" class="outline5"/></svg>';
    return "";
  }
  return {types,menu,make,illustration};
})();
