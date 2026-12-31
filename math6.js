// Kết nối tri thức · page numbers refer to printed pages. All activities are original.
// Each line is one chapter. Repeating a review rotates its skills.
const MathBook=(()=>{
  "use strict";
  const books={1:[],4:[]};
  function index(grade,volume,first,text){
    let chapter=first-1,group;
    for(const line of text.trim().split("\n")){
      if(line.startsWith("#")){chapter++;group=line.slice(1);continue;}
      const [p,keys,...words]=line.split(" "),page=Number(p),list=books[grade];
      const source=volume===1?"":grade===1&&page===52?"Mẫu đến tr. 54":page>(grade===1?54:61)?"Theo mục lục":"";
      list.push({grade,volume,chapter,group,page,no:list.length+1,title:words.join(" "),skills:keys.split(","),source});
    }
  }
  index(1,1,1,`
#Các số từ 0 đến 10
8 count Đếm từ 0 đến 5
14 ten Đếm từ 6 đến 10
20 groups Nhiều hơn, ít hơn, bằng nhau
24 compare So sánh số
32 split Tách số thành hai nhóm
38 ten,compare,split Cùng luyện đếm và tách số
#Hình phẳng
46 shape Nhận biết bốn hình phẳng
50 build Ghép hình
54 shape,build Luyện nhận biết và ghép hình
#Cộng và trừ đến 10
56 add Gộp lại để cộng
68 sub Bớt đi để trừ
80 fact Bảng cộng và bảng trừ
86 sub,add,fact Luyện cộng trừ đến 10
#Hình khối và vị trí
92 solid Khối lập phương và khối hộp chữ nhật
96 position Trái, phải, trên, dưới
100 position,solid Luyện hình khối và vị trí
#Ôn học kì 1
102 split,compare,ten Ôn số đến 10
106 fact,sub,add Ôn cộng và trừ
110 shape,solid,position Ôn hình học
112 add,split,shape,sub Thử sức cuối kì`);
  index(1,2,6,`
#Các số đến 100
4 tens Chục và đơn vị
16 cmp2 So sánh hai số có hai chữ số
22 grid Tìm số trong bảng từ 1 đến 100
24 cmp2,tens,grid Luyện số đến 100
#Độ dài
28 length Dài hơn và ngắn hơn
32 ruler Đo bằng xăng-ti-mét
36 measure Tập đo và ước lượng
40 ruler,length,measure Luyện đo độ dài
#Cộng trừ không nhớ đến 100
44 plus1 Cộng thêm một số có một chữ số
48 plus2 Cộng hai số có hai chữ số
52 minus1 Trừ đi một số có một chữ số
58 minus2 Trừ hai số có hai chữ số
64 minus2,plus2,minus1,plus1 Luyện tính không nhớ
#Giờ và lịch
72 clock Đọc giờ đúng
76 week Bảy ngày trong tuần
80 schedule Xem lịch và giờ
84 clock,week,schedule Luyện xem giờ và lịch
#Ôn cuối năm
88 sub,split,add Ôn tính đến 10
94 plus2,minus2,grid Ôn tính đến 100
100 ruler,shape,clock Ôn hình và đo lường
104 minus1,week,cmp2,plus2 Thử sức cuối năm`);
  index(4,1,1,`
#Ôn tập và bổ sung
6 place Ôn các số đến 100 000
9 basic Ôn tính đến 100 000
12 parity Số chẵn và số lẻ
14 letter Thay chữ bằng số
19 triple Giải toán bằng ba bước
21 letter,parity,triple Luyện tính và giải toán
#Góc và đơn vị đo góc
23 angle Đo góc theo độ
26 classify Góc nhọn, tù, bẹt
31 classify,angle Luyện đo và gọi tên góc
#Số có nhiều chữ số
33 six Sáu chữ số và một triệu
37 classes Hàng và lớp
41 million Đến lớp triệu
45 round Làm tròn đến hàng trăm nghìn
47 order So sánh số nhiều chữ số
50 natural Dãy số tự nhiên
52 order,six,round,classes Luyện đọc và so sánh số
#Đo lường
56 mass Yến, tạ và tấn
60 area Mét vuông và các đơn vị nhỏ hơn
66 time Giây và thế kỉ
69 use Đo trong đời sống
73 area,time,mass Luyện đổi đơn vị
#Phép cộng và phép trừ
76 bigadd Cộng số nhiều chữ số
79 bigsub Trừ số nhiều chữ số
82 pair Đổi thứ tự và nhóm phép cộng
86 sumdiff Tìm hai số biết tổng và hiệu
88 sumdiff,bigsub,pair Luyện cộng trừ và tổng hiệu
#Vuông góc và song song
91 right Hai đường thẳng vuông góc
94 square Dùng ê ke kiểm tra góc vuông
98 parallel Hai đường thẳng song song
101 draw Kẻ đường thẳng song song
105 diamond Hình bình hành và hình thoi
110 diamond,right,parallel Luyện hình học
#Ôn học kì 1
114 million,classes,round Ôn số đến lớp triệu
118 bigadd,bigsub,sumdiff Ôn cộng và trừ
121 classify,diamond,right Ôn hình học
125 mass,area,time Ôn đo lường
127 sumdiff,triple,order,angle Thử sức cuối kì`);
  index(4,2,8,`
#Phép nhân và phép chia
4 mul1 Nhân với số có một chữ số
6 div1 Chia cho số có một chữ số
9 factor Đổi thứ tự và nhóm phép nhân
14 scale Nhân chia với 10, 100, 1 000
17 distribute Nhân một số với một tổng
20 mul2 Nhân với số có hai chữ số
23 div2 Chia cho số có hai chữ số
27 estimate Ước lượng kết quả
29 average Số trung bình cộng
31 unit Rút về đơn vị
33 unit,average,mul2,div2 Luyện nhân chia và giải toán
#Thống kê và xác suất
36 series Đọc dãy số liệu
39 chart Đọc biểu đồ cột
43 event Đếm số lần xảy ra sự kiện
47 chart,event,series Luyện đọc dữ liệu
#Phân số
49 fraction Hiểu tử số và mẫu số
52 share Chia đều và viết phân số
56 equal Phân số bằng nhau
59 reduce Rút gọn phân số
62 denom Quy đồng mẫu số
64 cmpfrac So sánh phân số
69 reduce,denom,cmpfrac Luyện phân số
#Cộng trừ phân số
74 fadd Cộng phân số
80 fsub Trừ phân số
83 fsub,fadd Luyện cộng trừ phân số
#Nhân chia phân số
86 fmul Nhân phân số
91 fdiv Chia phân số
95 part Tìm phân số của một số
98 part,fmul,fdiv Luyện nhân chia phân số
#Ôn cuối năm
102 natural,order,million Ôn số tự nhiên
105 mul2,div2,bigadd Ôn tính với số tự nhiên
107 cmpfrac,reduce,denom Ôn phân số
110 fadd,fsub,fmul,fdiv Ôn tính với phân số
112 diamond,mass,angle Ôn hình và đo lường
114 event,chart,series Ôn thống kê và xác suất
116 part,average,sumdiff,unit Thử sức cuối năm`);

  // Static diagrams pass through the TV's SVG allowlist.
  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
  const svg=s=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 170">${s}</svg>`;
  const label=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="22" font-weight="700" fill="#183e66">${t}</text>`;
  const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${c}"/>`;
  const blue="#2061ba",green="#008675",gold="#f79926",pale="#afd5df";
  function dots(a,b=0,remove=false){
    return svg(seq(10,i=>{
      const x=60+i%5*70,y=i<5?48:120;
      return `<circle cx="${x}" cy="${y}" r="26" fill="${i<a?green:i<a+b?gold:pale}"/>`+
        (remove&&i>=a&&i<a+b?`<path d="M${x-21} ${y-21}l42 42m-42 0l42 -42" stroke="#9f2530" stroke-width="6"/>`:"");
    }));
  }
  const strip=(a,b)=>svg(seq(b,i=>rect(10+i*380/b,44,380/b-3,84,i<a?green:pale)));
  function bars(a,b){
    const scale=315/Math.max(a,b);
    return svg(rect(6,20,a*scale,50,blue)+rect(6,100,b*scale,50,green)+label(360,53,a)+label(360,133,b));
  }
  function dial(h){
    const x=i=>Math.sin(i*Math.PI/6),y=i=>-Math.cos(i*Math.PI/6);
    return svg('<circle cx="200" cy="85" r="82" fill="white" stroke="#196394" stroke-width="4"/>'+
      seq(12,i=>label(200+x(i)*65,92+y(i)*64,i||12))+
      `<path stroke="${blue}" stroke-width="5" d="M200 85V32"/><path stroke="${gold}" stroke-width="8" d="M200 85l${x(h)*39} ${y(h)*39}"/>`);
  }
  function angle(deg){
    const ray=(d,r)=>[200+r*Math.cos(d*Math.PI/180),151-r*Math.sin(d*Math.PI/180)].join(" ");
    return svg(seq(19,i=>`<path d="M${ray(i*10,126)}L${ray(i*10,137)}" stroke="${green}" stroke-width="3"/>`)+
      `<path d="M365 151H200L${ray(deg,143)}" stroke="${blue}" stroke-width="6" fill="none"/>`);
  }
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  function fraction(a,b){
    const g=gcd(a,b);
    return b===g?String(a/g):a/g+"/"+b/g;
  }
  const spaced=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g," ");
  const compare=(a,b)=>a===b?"=":a>b?">":"<";
  const signs=["<","=",">"];
  function task(key,n){
    const i=n%5,j=n%3,k=n%4,t=2+i,u=2+j;
    const pick=arr=>arr[n%arr.length];
    switch(key){
      case "count":case "ten":{
        const a=key==="count"?n%6:6+i;
        return ["Có mấy chấm đậm?",a,"Chỉ đếm chấm đậm, mỗi chấm một lần.",a?`Đếm đến ${a} thì dừng. Có ${a} chấm đậm.`:"Không có chấm đậm nên viết số 0.",dots(a),a===(key==="count"?5:10)?[a,a-1,a-2]:null];
      }
      case "groups":case "compare":case "cmp2":case "order":{
        const base=key==="order"?520000+i*1000:key==="cmp2"?40+i*10:0;
        const a=base+t,b=a+j-1,s=compare(a,b);
        if(key==="groups"){
          const rel=["ít hơn","bằng","nhiều hơn"];
          return [`Nhóm A có ${a} hạt, nhóm B có ${b} hạt. Số hạt nhóm A thế nào so với nhóm B?`,rel[2-j],
            "Ghép mỗi hạt ở hàng trên với một hạt ở hàng dưới.",j===1?"Ghép vừa đủ. Hai nhóm bằng nhau.":`Nhóm ${j?"B":"A"} dư một hạt nên nhiều hơn.`,
            svg(seq(a,m=>rect(24+50*m,20,42,42,blue))+seq(b,m=>rect(24+50*m,100,42,42,green))+label(385,49,"A")+label(385,129,"B")),rel];
        }
        const q=`${spaced(a)}  ?  ${spaced(b)}`;
        return [q,s,base?"So từng hàng từ trái sang phải.":"Đầu nhọn của dấu quay về số bé. Hai số bằng nhau dùng dấu bằng.",`${spaced(a)} ${s} ${spaced(b)}`,base?null:bars(a,b),signs];
      }
      case "split":return [`Có ${t+u} viên bi. Tay trái có ${t} viên. Tay phải có mấy viên?`,u,"Tách hai màu rồi đếm phần còn lại.",`${t+u} gồm ${t} và ${u}.`,dots(t,u)];
      case "shape":case "build":{
        const shapes=["hình vuông","hình tròn","tam giác","chữ nhật"];
        const clues=["4 cạnh bằng nhau và 4 góc vuông","đường bao tròn, không có góc","3 cạnh","4 góc vuông, dài hơn rộng"];
        const arts=['<rect x="130" y="15" width="140" height="140"/>','<circle cx="200" cy="85" r="75"/>','<polygon points="200,8 110,160 290,160"/>','<rect x="65" y="24" width="270" height="122"/>'];
        if(key==="build"){
          const a=2+j;
          return [`Ghép ${a} ô vuông thành một hàng. Cần bao nhiêu ô cho hai hàng như vậy?`,2*a,"Đếm một hàng rồi gộp thêm một hàng.",`${a} + ${a} = ${2*a} ô.`,svg(seq(2*a,r=>rect(200-a*38+r%a*76,r<a?11:87,70,70,r<a?green:blue)))];
        }
        return [`Hình nào có ${clues[k]}?`,shapes[k],"Nhìn đường bao rồi đếm các góc.",`${shapes[k]} có ${clues[k]}.`,svg(`<g fill="${green}">${arts[k]}</g>`),shapes];
      }
      case "fact":case "sub":case "add":{
        const plus=key==="add"||key==="fact"&&n%2===0,a=plus?t:t+u,r=plus?t+u:t;
        const exp=`${a} ${plus?"+":"−"} ${u}`;
        return [key==="fact"?exp+" = ?":`Có ${a} quả. ${plus?"Hái thêm":"Ăn mất"} ${u} quả. Bây giờ có mấy quả?`,r,plus?"Gộp hai màu lại rồi đếm.":"Gạch bớt phần đã ăn. Đếm phần còn lại.",exp+" = "+r,dots(t,u,!plus)];
      }
      case "solid":{
        const a=pick(["viên xúc xắc","hộp giày dài","khối rubik","hộp bút dài"]),cube=n%2===0;
        return [`Một ${a} có ${cube?"6 mặt vuông bằng nhau":"dạng hộp, mặt trên dài hơn rộng"}. Đó là khối nào?`,cube?"Lập phương":"Hộp chữ nhật","Xem các mặt có đều là hình vuông không.",cube?"Sáu mặt vuông bằng nhau tạo khối lập phương.":"Các mặt là hình chữ nhật, có mặt không vuông.",svg(`<g transform="translate(${cube?125:65} 40) scale(${cube?1:2} 1)"><path d="M0 0h115v115H0Z" fill="${blue}"/><path d="M0 0l30 -30h115l-30 30Z" fill="${green}"/><path d="M115 0l30 -30v115l-30 30Z" fill="#183e66"/></g>`),["Lập phương","Hộp chữ nhật","Hình tròn"]];
      }
      case "position":{
        const dirs=["trái","phải","trên","dưới"],x=[265,135,200,200][k],y=[85,85,137,33][k];
        return [`Bi đỏ ở phía ${dirs[k]} của bi xanh. Bi xanh ở phía nào của bi đỏ?`,dirs[k^1],"Đặt tay ở bi đỏ. Nhìn về phía bi xanh.","Hai hướng đối nhau. Bi xanh ở phía "+dirs[k^1]+".",svg(`<circle cx="${x}" cy="${y}" r="30" fill="${blue}"/><circle cx="${400-x}" cy="${170-y}" r="30" fill="#df3a51"/>`),dirs,"Bi xanh ở phía nào của bi đỏ?"];
      }
      case "tens":return [`${t} chục và ${i+1} đơn vị viết thành số nào?`,10*t+i+1,"Mỗi bó xanh có mười que. Que rời đứng bên phải.",`${t} chục là ${t*10}. Thêm ${i+1} được ${t*10+i+1}.`,svg(seq(t,h=>rect(10+h*44,20,39,130,"#84cabe")+label(30+h*44,100,10))+seq(i+1,h=>rect(300+h*18,20,10,130,gold)))];
      case "grid":return [`Bảng từ 1 đến 100 có 10 số mỗi hàng. Ngay dưới số ${t*10+u} là số nào?`,t*10+u+10,"Đi xuống một hàng là thêm một chục.",`${t*10+u} + 10 = ${t*10+u+10}.`];
      case "length":{
        const a=n%2?t:t+u,b=n%2?t+u:t;
        return [`Dây xanh dương dài ${a} ô. Dây xanh lá dài ${b} ô. Dây nào dài hơn?`,a>b?"Xanh dương":"Xanh lá","Đặt hai đầu dây ngang nhau. Xem dây nào nhô ra.",`${t+u} ô dài hơn ${t} ô.`,bars(a,b),["Xanh lá","Xanh dương","Dài bằng nhau"]];
      }
      case "ruler":case "measure":{
        const a=key==="ruler"?0:j+1;
        return [`Bút nằm từ vạch ${a} cm đến vạch ${a+t} cm. Bút dài mấy cm?`,t,"Đếm số khoảng giữa hai đầu bút.",`${a+t} − ${a} = ${t} cm.`,svg(rect(18+a*36,33,t*36,26,blue)+rect(6,65,388,82,"#ffdfa2")+seq(11,h=>rect(17+h*36,65,3,31,blue)+label(19+h*36,126,h)))];
      }
      case "plus1":case "plus2":case "minus1":case "minus2":{
        const plus=key.startsWith("plus"),a=(plus?20:50)+10*k+(plus?i:9-i),b=(key.endsWith("2")?10*(j+1):0)+u,r=plus?a+b:a-b;
        return [`${a} ${plus?"+":"−"} ${b} = ?`,r,"Tính đơn vị trước, rồi tính chục.",`${a%10} ${plus?"+":"−"} ${b%10} = ${r%10}. Có ${Math.floor(r/10)} chục và ${r%10} đơn vị, được ${r}.`,svg(label(120,40,"Chục")+label(268,40,"Đơn vị")+label(120,95,Math.floor(a/10))+label(268,95,a%10)+label(50,138,plus?"+":"−")+label(120,138,Math.floor(b/10))+label(268,138,b%10))];
      }
      case "clock":case "schedule":{
        const h=1+n%10;
        return [key==="clock"?`Kim dài chỉ 12, kim ngắn chỉ ${h}. Mấy giờ rồi?`:`Thứ Bảy, lớp vẽ bắt đầu lúc ${h} giờ và học 1 giờ. Mấy giờ tan lớp?`,key==="clock"?h:h+1,"Kim ngắn chỉ giờ. Sau một giờ, nó sang số tiếp theo.",key==="clock"?`Kim ngắn chỉ ${h}, vậy là ${h} giờ.`:`${h} + 1 = ${h+1} giờ.`,dial(h),null,key==="clock"?"Đồng hồ chỉ mấy giờ?":null];
      }
      case "week":{
        const days=["Thứ Hai","Thứ Ba","Thứ Tư","Thứ Năm","Thứ Sáu","Thứ Bảy","Chủ nhật"],a=n%7;
        return [`Hôm nay là ${days[a]}. Ngày mai là ngày nào?`,days[(a+1)%7],"Đọc các thứ trong tuần theo thứ tự.",`Sau ${days[a]} là ${days[(a+1)%7]}.`,null,[days[a],days[(a+1)%7],days[(a+6)%7]]];
      }
      case "place":case "six":case "classes":case "million":{
        const [unit,name]=({place:[1000,"nghìn"],six:[100000,"trăm nghìn"],classes:[10000,"chục nghìn"],million:[1000000,"triệu"]})[key];
        const num=(key==="classes"?700000:0)+unit*t+917;
        return [`Trong số ${spaced(num)}, chữ số ${t} có giá trị bao nhiêu?`,t*unit,"Tách từng lớp ba chữ số từ phải qua trái.",`${t} ở hàng ${name} nên có giá trị ${spaced(t*unit)}.`,null,[t*unit,t*unit/10,t*unit*10]];
      }
      case "basic":case "bigadd":case "bigsub":{
        const a=(key==="basic"?0:230000)+43780+t*100+j,b=1754+u*10+i;
        const minus=key==="bigsub"||key==="basic"&&n%2,op=minus?"−":"+",r=minus?a-b:a+b;
        return [`${spaced(a)} ${op} ${spaced(b)} = ?`,r,"Đặt các hàng thẳng cột. Tính từ phải sang trái.",`${spaced(a)} ${op} 1 000 = ${spaced(a+(minus?-1000:1000))}. ${minus?"Trừ":"Cộng"} tiếp ${b-1000} được ${spaced(r)}.`,null,[r,r-10,r+100]];
      }
      case "parity":{
        const a=5312+n%10;
        return [`Số liền sau ${a} là số chẵn hay lẻ?`,a%2?"Chẵn":"Lẻ","Tìm số kế tiếp. Các số chẵn tận cùng là 0, 2, 4, 6, 8.",`${a+1} tận cùng là ${(a+1)%10} nên là số ${a%2?"chẵn":"lẻ"}.`,null,["Chẵn","Lẻ"]];
      }
      case "letter":return [`Với a = ${t}, giá trị của ${u} × a + 7 là bao nhiêu?`,u*t+7,"Thay chữ bằng số. Nhân trước rồi cộng.",`${u} × ${t} = ${u*t}. Cộng 7 được ${u*t+7}.`];
      case "triple":return [`Có ${t} hộp, mỗi hộp 12 bút. Mua thêm ${u*2} bút rồi chia đều cho 2 nhóm. Mỗi nhóm có mấy bút?`,6*t+u,"Tính số bút trong các hộp, cộng phần mua thêm rồi chia đều.",`${t} × 12 = ${12*t}. Thêm ${2*u} được ${12*t+2*u}. Chia 2 được ${6*t+u}.`];
      case "angle":case "classify":case "right":case "square":{
        const d=key==="angle"?30+t*10:key==="classify"?[60,120,180,90][k]:[90,80,100,90][k];
        const types=["Nhọn","Vuông","Tù","Bẹt"],type=types[d===90?1:d===180?3:d<90?0:2];
        if(key==="angle")return [`Từ 0 độ, đếm được ${d/10} khoảng, mỗi khoảng 10 độ. Góc đo bao nhiêu độ?`,d,"Đặt tâm thước ở đỉnh. Đếm từ cạnh ngang bên phải.",`${d/10} × 10 = ${d} độ.`,angle(d),[d,d+10,d-10]];
        if(key==="classify")return [`Góc ${d} độ là góc gì?`,type,"So với góc vuông 90 độ và góc bẹt 180 độ.",`${d} độ là góc ${type.toLowerCase()}.`,angle(d),types];
        return [`Hai đường tạo góc ${d} độ. Chúng có vuông góc không?`,d===90?"Có":"Không","Áp góc vuông của ê ke vào hai cạnh để kiểm tra.",`Hai đường vuông góc tạo góc 90 độ. ${d===90?"Góc này vừa khít.":"Góc này không khớp."}`,angle(d),["Có","Không"]];
      }
      case "round":{
        const a=t*100000+(i+3)*10000+2570,r=Math.round(a/100000)*100000;
        return [`Làm tròn ${spaced(a)} đến hàng trăm nghìn.`,r,"Nếu hàng chục nghìn từ 5 trở lên, tăng hàng trăm nghìn thêm 1.",`Hàng chục nghìn là ${i+3}. Kết quả là ${spaced(r)}.`,null,[r,r-100000,r+100000]];
      }
      case "natural":{
        const a=t*10000-1;
        return [`Số tự nhiên liền sau ${spaced(a)} là số nào?`,a+1,"Hai số tự nhiên liên tiếp hơn kém nhau 1.",`${spaced(a)} + 1 = ${spaced(a+1)}.`];
      }
      case "mass":case "area":case "time":case "use":{
        if(key==="time"&&n%2){
          const year=1801+i*100+j;
          return [`Năm ${year} thuộc thế kỉ thứ mấy?`,19+i,"Một thế kỉ có 100 năm. Thế kỉ đầu từ năm 1 đến 100.",`Từ ${year-j} đến ${year-j+99} là thế kỉ ${19+i}.`];
        }
        const data={mass:[["yến","kg",10],["tạ","kg",100],["tấn","kg",1000]],area:[["m²","dm²",100],["dm²","cm²",100],["cm²","mm²",100]],time:[["phút","giây",60]],use:[["m","cm",100],["kg","g",1000],["giờ","phút",60]]};
        const [x,y,f]=pick(data[key]),extra=key==="use"?12+i:0,r=f*t+extra;
        return [`${t} ${x}${extra?" "+extra+" "+y:""} bằng bao nhiêu ${y}?`,r,`Nhớ rằng 1 ${x} bằng ${spaced(f)} ${y}.`,`${t} × ${f}${extra?" + "+extra:""} = ${spaced(r)} ${y}.`,null,[r,r+f,r-f]];
      }
      case "pair":return [`Tính nhanh ${t*10+3} + ${u*11} + ${97-t*10}.`,100+u*11,"Tìm hai số có tổng tròn trăm.",`${t*10+3} + ${97-t*10} = 100. Thêm ${u*11} được ${100+u*11}.`];
      case "sumdiff":{
        const a=11+t,b=a+2*u;
        return [`Hai giỏ có ${a+b} quả. Giỏ lớn hơn giỏ bé ${2*u} quả. Giỏ bé có mấy quả?`,a,"Bớt phần hơn ở giỏ lớn rồi chia đều.",`(${a+b} − ${2*u}) : 2 = ${a}. Giỏ lớn có ${b} quả.`,svg(rect(10,20,355*a/b,48,blue)+rect(10+355*a/b,20,355*(b-a)/b,48,gold)+label(10+355*(a+b)/(2*b),52,b-a)+rect(10,97,355*a/b,48,blue)),[a,b,(a+b)/2]];
      }
      case "parallel":case "draw":{
        const pts=pick(["ABCD","MNPQ","EFGH","RSTU"]),[a,b,c,d]=pts;
        return [`Trong hình chữ nhật ${pts}, cạnh nào song song với ${a+b}?`,d+c,"Tìm cạnh đối diện. Kéo dài hai cạnh, chúng không cắt nhau.",`${a+b} và ${d+c} là hai cạnh đối diện nên song song.`,svg(rect(80,28,240,110,"#97d5e9")+label(60,32,a)+label(340,32,b)+label(340,149,c)+label(60,149,d)),[a+d,d+c,b+c]];
      }
      case "diamond":{
        const a=t+3,b=n%2?a:a+2;
        return [`Hình bình hành có hai cạnh kề dài ${a} cm và ${b} cm. Có phải hình thoi không?`,a===b?"Có":"Không","Trong hình bình hành, các cạnh đối bằng nhau. Hình thoi có bốn cạnh bằng nhau.",`Hai cạnh kề ${a===b?"bằng nhau nên cả bốn cạnh bằng nhau.":"khác nhau nên đây không phải hình thoi."}`,svg(`<path d="M65 140l72 -96h${120*b/a}l-72 96Z" fill="${green}"/>`+label(95,72,a)+label(137+60*b/a,32,b)),["Có","Không"]];
      }
      case "mul1":case "mul2":case "div1":case "div2":{
        const wide=key.endsWith("2"),a=(wide?30:1300)+t,b=(wide?10:0)+u,p=a*b,divide=key.startsWith("div");
        return [divide?`${spaced(p)} : ${b} = ?`:`${spaced(a)} × ${b} = ?`,divide?a:p,divide?"Chia lần lượt từ trái sang phải. Nhân ngược để kiểm tra.":"Tách số thứ nhất thành phần tròn chục và phần lẻ.",divide?`${spaced(a)} × ${b} = ${spaced(p)} nên thương là ${spaced(a)}.`:`${a-t} × ${b} + ${t} × ${b} = ${spaced((a-t)*b)} + ${t*b} = ${spaced(p)}.`];
      }
      case "factor":return [`Tính nhanh 25 × ${t+5} × 4.`,100*(t+5),"Đổi chỗ để ghép cặp tạo ra 100.",`25 × 4 = 100. Nhân tiếp với ${t+5} được ${100*(t+5)}.`];
      case "scale":{
        const f=10**(j+1),a=40+t,r=n%2?a:a*f;
        return [n%2?`${spaced(a*f)} : ${spaced(f)} = ?`:`${a} × ${spaced(f)} = ?`,r,n%2?"Bỏ ở cuối số bị chia đúng số chữ số 0 của số chia.":"Thêm vào bên phải số đó các chữ số 0 của thừa số thứ hai.",`${a} × ${spaced(f)} = ${spaced(a*f)}.`,null,[r,r*10,r+10]];
      }
      case "distribute":return [`${t} × (10 + ${u}) = ?`,t*(10+u),"Nhân số bên ngoài với từng số trong ngoặc rồi cộng.",`${t} × 10 + ${t} × ${u} = ${t*10} + ${t*u} = ${t*(10+u)}.`];
      case "estimate":return [`Làm tròn ${t*100+12+i} đến hàng trăm, rồi nhân với ${u}. Kết quả ước lượng là bao nhiêu?`,t*100*u,"Xét chữ số hàng chục trước khi làm tròn.",`${t*100} × ${u} = ${t*100*u}.`,null,[t*u*100,t*u*10,(t+1)*u*100]];
      case "average":return [`Ba ngày đọc ${t}, ${t+2} và ${t+4} trang. Trung bình mỗi ngày bao nhiêu trang?`,t+2,"Gộp số trang ba ngày rồi chia cho 3.",`(${t} + ${t+2} + ${t+4}) : 3 = ${t+2} trang.`];
      case "unit":return [`${u} túi như nhau có ${t*u} viên bi. 5 túi có mấy viên?`,5*t,"Tìm số bi trong một túi trước.",`${t*u} : ${u} = ${t}. Vậy 5 túi có ${t} × 5 = ${5*t} viên.`];
      case "series":{
        const data=[t+8,u+3,t+5,u+1];
        data.push(...data.splice(0,k));
        return [`Các bạn nhảy dây được ${data.join(", ")} lần. Thành tích cao nhất là bao nhiêu?`,t+8,"So mỗi số với số lớn nhất vừa tìm thấy.",`${t+8} là số lớn nhất trong dãy.`,null,[t+8,u+1,t+5]];
      }
      case "chart":{
        const values=[t,t+u,t+1];
        return [`Ba tổ A, B, C trồng lần lượt ${values.join(", ")} cây. Tổ B hơn tổ A mấy cây?`,u,"Đọc số trên hai cột B và A rồi tìm hiệu.",`${t+u} − ${t} = ${u} cây.`,svg(values.map((v,h)=>rect(42+120*h,133-v*10,76,v*10,h===1?green:blue)+label(80+120*h,126-v*10,v)+label(80+120*h,161,"ABC"[h])).join("")),null,"Tổ B trồng nhiều hơn tổ A mấy cây?"];
      }
      case "event":{
        const a=pick(["Đ X X Đ Đ X","X Đ X X Đ X","Đ X Đ Đ X Đ","Đ X X X X X"]);
        return [`Đ là đỏ, X là xanh. Dãy ${a} có mấy lần ra đỏ?`,a.split("Đ").length-1,"Đánh dấu một lần cho mỗi chữ Đ.","Có "+(a.split("Đ").length-1)+" chữ Đ."];
      }
      case "fraction":case "share":{
        const a=i+1,b=a+u;
        return [key==="share"?`Chia đều ${a} cái bánh cho ${b} bạn. Mỗi bạn nhận bao nhiêu cái bánh?`:`Tô ${a} trong ${b} phần bằng nhau. Viết phân số chỉ phần đã tô.`,a+"/"+b,key==="share"?"Viết số bánh ở trên và số bạn ở dưới.":"Đếm tất cả các phần để tìm mẫu. Đếm phần xanh để tìm tử.",`Tử số là ${a}, mẫu số là ${b}. Ta có ${a}/${b}.`,strip(a,b),[a+"/"+b,b+"/"+a,a+"/"+(b+1)],key==="fraction"?"Phần xanh đậm chiếm bao nhiêu?":null];
      }
      case "equal":case "denom":case "reduce":{
        const a=t-1,b=t,d=t*u;
        if(key==="reduce")return [`Rút gọn ${a*u}/${d} đến tối giản.`,a+"/"+b,"Chia cả tử số và mẫu số cho cùng một ước lớn hơn 1.",`Chia ${a*u} và ${d} cho ${u}. Tử còn ${a}, mẫu còn ${b}. Ta được ${a}/${b}.`,strip(a*u,d),[a+"/"+b,a+"/"+d,(a+1)+"/"+b]];
        return [key==="equal"?`${a}/${b} = ?/${d}. Tử số còn thiếu là bao nhiêu?`:`Quy đồng ${a}/${b} và 1/${d} với mẫu ${d}. Tử mới của phân số đầu là bao nhiêu?`,a*u,"Tìm số nhân ở mẫu rồi nhân tử với cùng số đó.",`${b} × ${u} = ${d}. Tử mới là ${a} × ${u} = ${a*u}.`,strip(a,b)];
      }
      case "cmpfrac":{
        const a=t-1,b=t,d=b*2,c=a*2+j-1;
        return [`${a}/${b}  ?  ${c}/${d}`,compare(2*a,c),"Đưa về cùng mẫu rồi so sánh tử số.",`${a}/${b} = ${2*a}/${d}. Ta có ${2*a} ${compare(2*a,c)} ${c}.`,null,signs];
      }
      case "fadd":case "fsub":case "fmul":case "fdiv":{
        const a=t-1,b=t,d=2*t;
        const [op,p,q,why]={
          fadd:["+",2*a+1,d,`${2*a}/${d} + 1/${d}`],
          fsub:["−",2*a-1,d,`${2*a}/${d} − 1/${d}`],
          fmul:["×",a,b*d,`(${a} × 1) / (${b} × ${d})`],
          fdiv:[":",a*d,b,`${a}/${b} × ${d}/1`]
        }[key];
        return [`${a}/${b} ${op} 1/${d} = ?`,fraction(p,q),key==="fmul"?"Nhân tử với tử, mẫu với mẫu.":key==="fdiv"?"Đảo phân số thứ hai rồi chuyển sang phép nhân.":"Quy đồng trước, sau đó tính trên tử số, giữ mẫu.",`${why} = ${p}/${q}. Kết quả là ${fraction(p,q)}.`,null,[fraction(p,q),fraction(p+1,q),fraction(p,q+1)]];
      }
      case "part":return [`Vườn có ${t*(u+4)} cây. Trong đó ${t-1}/${t} là cây ổi. Có mấy cây ổi?`,(t-1)*(u+4),"Chia đều theo mẫu rồi lấy số phần bằng tử.",`${t*(u+4)} : ${t} = ${u+4}. Lấy ${t-1} phần được ${(u+4)*(t-1)} cây.`,strip(t-1,t)];
      default:throw Error("Missing skill "+key);
    }
  }

  // Extra models for lessons that otherwise have no manipulatives.
  function model(key,n){
    const t=2+n%5,u=2+n%3;
    if(["place","six","classes","million"].includes(key)){
      const a={place:"nghìn",six:"trăm nghìn",classes:"chục nghìn",million:"triệu"}[key];
      return svg(rect(18,13,364,140,"#fff")+label(200,57,"Hàng "+a)+label(200,112,t+" × "+spaced({place:1000,six:100000,classes:10000,million:1000000}[key])));
    }
    if(key==="average"||key==="unit"){
      const m=key==="unit"?u:3;
      return svg(seq(m,x=>{
        const size=key==="unit"?t:t+x*2;
        return rect(200-45*m+90*x,142-10*size,78,10*size,x===1?green:blue)+label(239-45*m+90*x,133-10*size,key==="unit"?"?":size);
      }));
    }
    if(key==="grid"){
      const a=t*10+u;
      return svg(seq(9,x=>rect(63+x%3*94,7+Math.floor(x/3)*54,88,47,x===7?"#ffce75":"white")+
        label(107+x%3*94,38+Math.floor(x/3)*54,x===7?"?":a+(Math.floor(x/3)-1)*10+x%3-1)));
    }
    if(["cmpfrac","fadd","fsub"].includes(key)){
      const c=key==="cmpfrac"?(t-1)*2+n%3-1:1;
      return svg(seq(t,x=>rect(10+x*380/t,18,380/t-3,56,x<t-1?green:pale))+
        seq(2*t,x=>rect(10+x*190/t,93,190/t-3,56,x<c?blue:pale)));
    }
    return null;
  }
  function quiz(row,n,grade){
    const [question,answer,hint,explanation,,choices]=row;
    const format=v=>typeof v==="number"?spaced(v):v;
    const delta=n%2?-1:1;
    const values=choices||[answer,answer+1,answer===0?2:answer-1];
    const options=values.map(format);
    if(delta<0)options.reverse();
    options.push(...options.splice(0,(n+grade)%options.length));
    const correctIndex=options.indexOf(format(answer));
    return {question,options,correctIndex,explanation,reasons:options.map((_,j)=>j===correctIndex?"":hint)};
  }
  function make(pid,no,round=0,skill){
    const grade=pid==="be1_lop1"?1:4,entry=books[grade][no-1];
    if(!entry||!Number.isSafeInteger(round)||round<0)return null;
    const {skills,volume,page,title}=entry;
    const key=skills.includes(skill)?skill:skills[round%skills.length];
    const seed=round+no;
    const [demo,practice,solo]=[0,1,2].map(x=>task(key,seed+x));
    const aid=practice[4]||model(key,seed+1);
    const check=quiz(practice,seed+1,grade),test=quiz(solo,seed+2,grade);
    check.question=practice[6]||practice[0];
    if(key==="count"||key==="ten"){
      const a=solo[1];
      test.context="● ".repeat(a)+"○ ".repeat((key==="count"?5:10)-a);
    }
    const lead="Tập "+volume+" · Trang "+page;
    return {profile:pid,grade,bookNo:no,bookSkill:key,round,subject:"toan",topic:entry.group,
      title:"Bài "+no+" · "+title,
      steps:[
        {guided:true,heading:lead+"  /  Cô làm mẫu",visual:demo[6]||demo[0],svg:demo[4]||model(key,seed),
         speech:(demo[6]||demo[0])+"\n"+demo[2]+"\n"+demo[3],simpler:"Đáp án là "+demo[1]+". "+demo[3]},
        {guided:true,heading:"Đến lượt con",visual:aid?"Quan sát hình":practice[0],svg:aid,
         speech:"Chọn đáp án bằng phím mũi tên rồi bấm OK.",check,simpler:practice[2]}
      ],quiz:test,bookHint:solo[2]};
  }

  // Derive progress solely from existing per-profile answer events, including later reviews.
  function plan(s,mark){
    const grade=s.pid==="be1_lop1"?1:4,list=books[grade];
    const attempts=new Map(),latest=new Map(),evidence=new Map();
    const rows=s.rows.filter(r=>!r.legacy&&list[r.bookNo-1]?.skills.includes(r.bookSkill));
    const time=r=>r.reviewTime||r.createdAt;
    const needs=r=>r.lastReview===false||(r.lastReview!==true&&!r.independent);
    for(const row of rows){
      const no=row.bookNo;
      attempts.set(no,(attempts.get(no)||0)+1);
      if(!latest.has(no)||time(latest.get(no))<time(row))latest.set(no,row);
      if(!evidence.has(row.bookSkill)||time(evidence.get(row.bookSkill))<time(row))evidence.set(row.bookSkill,row);
    }
    const weak=Array.from(evidence.values()).filter(needs).sort((a,b)=>time(b)-time(a));
    const resume=mark&&Number.isInteger(mark.no)&&list[mark.no-1]&&Number.isSafeInteger(mark.round)&&mark.round>=0&&
      Number.isInteger(mark.step)&&mark.step>=0&&mark.step<=2?mark:null;
    const last=rows[0]?.bookNo||0;
    const next=list.slice(last).concat(list.slice(0,last)).find(x=>!latest.has(x.no))||list[Study.day()%list.length];
    const today=rows.filter(r=>Study.day(r.createdAt)===Study.day()).length;
    const done=no=>latest.has(no)&&!needs(latest.get(no));
    return {grade,list,attempts,weak,resume,next,today,done};
  }
  return {books,make,plan};
})();
