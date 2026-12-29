const chapters=[
 {en:"Data & representations",zh:"数据与表征",de:"Build the data and vocabulary for physiological AI.",dz:"为生理信号人工智能建立数据与表征基础。"},
 {en:"Models & modalities",zh:"模型与跨模态智能",de:"Learn the relationships between signals, images and language.",dz:"学习信号、影像与语言之间的联系。"},
 {en:"Discovery & clinical translation",zh:"临床发现与真实世界",de:"Bring physiological intelligence closer to everyday health.",dz:"将生理信号智能带入日常健康场景。"}
];
let language='en';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const te=(a,b)=>language==='zh'?b:a;
const tr=(en,zh)=>'data-en="'+esc(en)+'" data-zh="'+esc(zh)+'"';
const palette={dark:'#24444b',teal:'#3b7979',green:'#7ca59d',warm:'#bd7857',pale:'#dbe9e4',line:'#b0c7c1',white:'#f8fbf9'};
const {dark,teal,green,warm,pale,line,white}=palette;
function txt(x,y,s,opts={}) {return '<text x="'+x+'" y="'+y+'" font-size="'+(opts.size||14)+'" fill="'+(opts.color||dark)+'" text-anchor="'+(opts.anchor||'start')+'" font-weight="'+(opts.weight||500)+'">'+esc(s)+'</text>'}
function rr(x,y,w,h,r=8,fill=white,st=line){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+st+'"/>'}
function ln(x1,y1,x2,y2,color=line,dash=false){return '<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" fill="none" stroke="'+color+'" stroke-width="1.6" '+(dash?'stroke-dasharray="5 5"':'')+'/>'}
function wave(x,y,w,h,kind='ecg',color=teal,n=3){let p='M'+x+' '+y;for(let i=0;i<n;i++){const s=w/n,b=x+i*s;if(kind==='ppg')p+=' C'+(b+s*.06)+' '+y+' '+(b+s*.12)+' '+(y-h*.85)+' '+(b+s*.27)+' '+(y-h)+' S'+(b+s*.51)+' '+(y-h*.30)+' '+(b+s*.66)+' '+(y-h*.25)+' S'+(b+s*.82)+' '+y+' '+(b+s)+' '+y;else p+=' L'+(b+s*.14)+' '+y+' L'+(b+s*.21)+' '+(y-h*.12)+' L'+(b+s*.28)+' '+y+' L'+(b+s*.37)+' '+(y+h*.16)+' L'+(b+s*.44)+' '+(y-h)+' L'+(b+s*.51)+' '+(y+h*.33)+' L'+(b+s*.60)+' '+(y-h*.18)+' Q'+(b+s*.72)+' '+(y-h*.34)+' '+(b+s*.85)+' '+y+' L'+(b+s)+' '+y;}return '<path d="'+p+'" fill="none" stroke="'+color+'" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>'}
function circle(x,y,r,fill,stroke='none'){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'"/>'}
function arrow(x,y,x2,y2){return ln(x,y,x2,y2,teal)+'<path d="M'+(x2-6)+' '+(y2-4)+'L'+x2+' '+y2+'L'+(x2-6)+' '+(y2+4)+'" fill="none" stroke="'+teal+'" stroke-width="1.8"/>'}
function label(x,y,en,zh,opts){return txt(x,y,te(en,zh),opts)}
function box(x,y,w,h,en,zh,color=white){return rr(x,y,w,h,7,color)+label(x+w/2,y+h/2+5,en,zh,{anchor:'middle',size:13,weight:650})}
function art(type){
 let s='<defs><pattern id="g-'+type+'" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#b8ceca" stroke-opacity=".35"/></pattern></defs><rect width="540" height="410" fill="#edf3f1"/><rect x="22" y="22" width="496" height="366" rx="2" fill="url(#g-'+type+')" stroke="#c3d5d0"/>';
 switch(type){
 case 'meeti':{
  s+=box(185,165,170,70,'MEETI','MEETI',pale);
  for(const [x,y,en,zh] of [[35,45,'Waveform','波形'],[350,45,'ECG image','心电图像'],[35,262,'Features','特征'],[350,262,'Interpretation','文本解读']]){
   s+=rr(x,y,155,98)+label(x+14,y+23,en,zh,{size:13,weight:650});
   let endx=x<200?190:350,endy=y<100?165:235;s+=ln(x+77,y<100?y+98:y,endx,endy,teal,true);
   if(y<100)s+=wave(x+13,y+68,130,23,'ecg',teal,2);
   else if(x<200){[35,58,82,105].forEach((n,i)=>s+=rr(x+14+i*31,y+78-n*.45,18,n*.45,2,[green,teal,warm,green][i],'none'))}
   else for(let i=0;i<4;i++)s+=ln(x+14,y+39+i*12,x+117-i*7,y+39+i*12,i===0?teal:line);
  }break;}
 case 'omics':{
  s+=wave(48,99,444,38,'ecg',teal,4)+label(48,56,'ECG waveform','心电波形',{size:14,weight:650});s+=ln(270,130,270,169,teal);
  const labs=[['Structure','结构'],['Intensity','强度'],['Function','功能'],['Comparison','比较']];
  labs.forEach((a,i)=>{const x=40+i*119;s+=ln(270,168,x+51,203,teal);s+=rr(x,203,102,135,5)+label(x+51,230,a[0],a[1],{anchor:'middle',size:13,weight:650});if(i===0)s+=wave(x+9,291,84,39,'ecg',teal,1);if(i===1)for(let j=0;j<5;j++)s+=rr(x+12+j*16,306-(j+1)*10,9,(j+1)*10,1,j===4?warm:teal,'none');if(i===2){for(let j=0;j<4;j++)s+=circle(x+24+j*18,278+(j%2)*12,5,green);s+=ln(x+24,278,x+78,290,teal)}if(i===3){s+=wave(x+8,272,86,18,'ecg',teal,1)+wave(x+8,309,86,25,'ecg',warm,1)}});break;}
 case 'r1':{
  s+=rr(44,56,170,123)+label(59,79,'Signal','信号',{weight:650})+wave(58,131,141,42,'ecg',teal,2);s+=rr(44,223,170,123)+label(59,246,'Image','图像',{weight:650})+wave(58,298,141,32,'ecg',teal,2);
  s+=arrow(214,116,255,165)+arrow(214,285,255,220)+rr(256,141,240,121,7,pale)+label(376,167,'ECG-R1 · Protocol','ECG-R1 · 判读流程',{anchor:'middle',weight:650});
  ['Rhythm','Intervals','Morphology'].forEach((a,i)=>{s+=circle(275,189+i*23,4,teal)+label(287,194+i*23,a,['节律','间期','形态'][i],{size:13})});
  s+=ln(376,261,376,294,teal)+box(256,294,240,48,'Grounded interpretation','有依据的解读');break;}
 case 'ppg':{
  s+=label(45,60,'ECG-guided learning','ECG引导学习',{weight:650})+wave(45,126,450,43,'ecg',teal,4)+wave(45,211,450,50,'ppg',warm,4);
  s+=label(46,140,'ECG','ECG',{size:12})+label(46,229,'PPG','PPG',{size:12,color:warm});
  for(let i=0;i<4;i++)s+=ln(94+i*112,132,94+i*112,157,line,true);
  s+=box(172,267,196,48,'AnyPPG representation','AnyPPG 表征',pale);
  ['Cardiac','Renal','Neurologic'].forEach((a,i)=>{s+=ln(270,315,104+i*166,342,teal)+box(40+i*166,342,128,27,a,['心脏','肾脏','神经'][i])});break;}
 case 'cmr':{
  s+=rr(38,98,180,214)+label(51,121,'ECG','心电',{weight:650})+wave(50,182,155,44,'ecg',teal,2)+wave(50,260,155,37,'ecg',green,2);
  s+=arrow(220,207,280,207)+label(251,185,'Flow','生成',{anchor:'middle',size:13});s+=rr(282,98,220,214)+label(295,121,'Cine CMR','动态心脏磁共振',{weight:650});
  for(let i=0;i<3;i++){let x=320+i*73;let y=207;for(let j=0;j<3;j++){s+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+(27-j*7-i*2)+'" ry="'+(54-j*12-i*3)+'" fill="'+[dark,green,pale][j]+'" stroke="#edf3f1" stroke-width="1"/>';};s+=label(x,287,'t'+(i+1),'t'+(i+1),{anchor:'middle',size:12})}
  s+=label(270,351,'Electrical signal → cardiac motion','电活动 → 心脏运动',{anchor:'middle',size:14});break;}
 case 'flow':{
  s+=rr(45,60,450,92)+label(60,83,'Measured PPG','实测 PPG',{weight:650})+wave(59,137,419,36,'ppg',warm,4);
  s+=ln(270,153,270,177,teal)+box(135,178,270,47,'Aligned latent space','对齐潜在表征',pale)+ln(270,225,270,249,teal);
  s+=rr(45,250,450,103)+label(60,273,'Generated ECG-like signal','生成类心电信号',{weight:650})+wave(59,329,419,36,'ecg',teal,4);break;}
 case 'af':{
  s+=rr(44,72,452,137)+label(61,98,'Sinus rhythm','窦性心律',{weight:650})+wave(61,171,414,64,'ecg',teal,4);
  s+=ln(270,209,270,238,teal)+box(158,239,225,54,'AI risk assessment','AI 风险评估',pale)+ln(270,293,270,318,teal);
  s+=label(270,344,'Paroxysmal AF risk','阵发性房颤风险',{anchor:'middle',weight:650});break;}
 case 'ccta':{
  s+=rr(42,109,201,192)+label(56,134,'ECG foundation model','心电基础模型',{weight:650})+wave(56,203,173,49,'ecg',teal,2);s+=box(56,247,173,36,'Risk stratification','风险分层',pale);
  s+=arrow(246,205,295,205);
  s+=rr(297,109,201,192)+label(312,133,'Coronary anatomy','冠脉解剖',{weight:650});
  s+='<path d="M395 162 C370 139 345 158 345 185 C343 216 377 248 397 264 C420 241 457 217 455 183 Q454 153 430 154 Q407 150 395 162Z" fill="#ecd5c9" stroke="'+warm+'" stroke-width="1.7"/><path d="M397 158 Q396 179 403 200 Q404 240 397 260 M401 184 Q373 178 363 204 Q361 221 369 236 M402 192 Q432 179 447 194 M404 212 Q425 210 432 233" fill="none" stroke="'+warm+'" stroke-width="4" stroke-linecap="round"/>';
  s+=circle(405,211,7,teal)+circle(368,200,5,teal)+circle(434,187,5,teal);s+=label(270,342,'Screening before imaging','影像检查前风险筛查',{anchor:'middle',size:14});break;}
 case 'potassium':{
  s+=rr(52,57,197,293,13,white)+label(150,87,'Handheld ECG','手持心电',{anchor:'middle',weight:650});
  s+=rr(76,112,149,108,10,dark,'none')+wave(87,173,125,35,'ecg','#89c8bc',2);s+=rr(80,235,139,42,20,pale)+circle(117,256,12,green)+circle(182,256,12,green);s+=label(150,319,'Single lead','单导联',{anchor:'middle',size:13});
  s+=arrow(250,201,289,201)+rr(290,57,197,293,13,white)+label(388,87,'Potassium screening','血钾筛查',{anchor:'middle',weight:650});
  s+=circle(388,177,61,pale,teal)+txt(388,192,'K⁺',{size:47,anchor:'middle',color:teal,weight:600})+box(312,254,153,48,'Risk estimate','风险估计',pale)+label(388,320,'Not a lab test','不能替代抽血检测',{anchor:'middle',size:11});break;}
 case 'sleep':{
  s+=rr(42,55,456,128)+label(58,80,'Overnight single-lead ECG','整夜单导联心电',{weight:650})+wave(58,146,422,36,'ecg',teal,6);
  s+=ln(270,183,270,220,teal)+ln(270,220,151,239,teal)+ln(270,220,388,239,teal);
  s+=rr(42,239,218,108)+label(56,263,'Cardiac phenotypes','心脏表型',{weight:650})+wave(56,315,190,33,'ecg',teal,3);
  s+=rr(280,239,218,108)+label(294,263,'Sleep phenotypes','睡眠表型',{weight:650});
  s+='<path d="M294 285h28v17h30v13h29v-27h31v14h28v18h25v-25h20" fill="none" stroke="'+warm+'" stroke-width="3"/>';break;}
 case 'svt':{
  s+=rr(42,60,455,127)+label(59,84,'User-initiated recordings','用户主动测量',{weight:650});
  s+=wave(58,149,135,35,'ecg',teal,2)+wave(200,149,280,32,'ecg',warm,7);
  s+=ln(270,187,270,213,teal)+box(117,213,306,47,'AI flags high-risk ECGs','AI 标记高风险心电',pale)+ln(270,260,270,283,teal)+box(117,284,306,46,'Patient-requested physician review','用户发起医生复核');break;}
 case 'llm':{
  s+=rr(42,55,456,95)+label(57,78,'Home ECG report','居家心电报告',{weight:650})+wave(58,126,422,27,'ecg',teal,5);
  s+=rr(45,175,329,43,14,white)+label(63,201,'What does this result mean?','这个结果意味着什么？',{size:15});
  s+=rr(130,234,365,48,14,pale)+label(148,255,'Explanation in context','结合情境解释结果',{weight:650})+label(148,273,'','',{size:12});
  s+=rr(45,298,337,43,14,white)+label(63,325,'What should I do next?','接下来我应该怎么做？',{size:15});
  s+=label(270,366,'Illustrative questions · not actual transcripts','示意问题 · 非真实用户对话',{anchor:'middle',size:11,color:'#536b6c'});break;}
 }
 return '<svg viewBox="0 0 540 410" role="img" aria-label="'+esc(te('Conceptual illustration','概念示意图'))+'" xmlns="http://www.w3.org/2000/svg">'+s+'</svg>'
}

const allAuthors={
 meeti:"Deyun Zhang, Xiang Lan, Shijia Geng, Qinghao Zhao, Sumei Fan, Mengling Feng, Shenda Hong",
 ecgomics:"Deyun Zhang, Jun Li, Shijia Geng, Yue Wang, Shijie Chen, Sumei Fan, Qinghao Zhao, Shenda Hong",
 ecgr1:"Jiarui Jin, Haoyu Wang, Xingliang Wu, Xiaocheng Fang, Xiang Lan, Zihan Wang, Deyun Zhang, Bo Liu, Yingying Zhang, Xian Wu, Hongyan Li, Shenda Hong",
 anyppg:"Guangkun Nie, Xiaocheng Fang, Gongzheng Tang, Yujie Xiao, Jun Li, Bo Liu, Hongyan Li, Shenda Hong",
 ecgflowcmr:"Xiaocheng Fang, Zhengyao Ding, Jieyi Cai, Yujie Xiao, Bo Liu, Jiarui Jin, Haoyu Wang, Guangkun Nie, Shun Huang, Ting Chen, Hongyan Li, Shenda Hong",
 ppgflowecg:"Xiaocheng Fang, Jiarui Jin, Haoyu Wang, Che Liu, Jieyi Cai, Yujie Xiao, Guangkun Nie, Bo Liu, Shun Huang, Hongyan Li, Shenda Hong",
 pocketk:"Gongzheng Tang, Qinghao Zhao, Guangkun Nie, Yujie Xiao, Shijia Geng, Donglin Xie, Shun Huang, Deyun Zhang, Xingchen Yao, Jinwei Wang, Kangyin Chen, Luxia Zhang, Shenda Hong",
 holtersleep:"Donglin Xie, Qingshuo Zhao, Jingyu Wang, Shijia Geng, Jiarui Jin, Jun Li, Rongrong Guo, Guangkun Nie, Gongzheng Tang, Yuxi Zhou, Thomas Penzel, Shenda Hong",
 svt:"Sumei Fan, Deyun Zhang, Shun Huang, Rui Zhang, Zhaoji Fu, Qinghao Zhao, Min Gao, Shenda Hong",
 llm:"Shun Huang, Rongchen Lu, Junxian Lin, Gongzheng Tang, Chenyang He, Guangkun Nie, Yujie Xiao, Xiaocheng Fang, Deyun Zhang, Shuang Wei, Wu Man, Shenda Hong"
};
function nformat(p){return String(PAPERS.indexOf(p)+1).padStart(2,'0')}
function authorLine(p,expand){let a=allAuthors[p.id];if(!a)return esc(p.authors);let v=a.split(", ");return expand?esc(a):esc(v.slice(0,3).join(", "))+(v.length>3?' <a href="#index-'+p.id+'" class="more-authors">'+te('and '+(v.length-3)+' more','等 '+v.length+' 位作者')+'</a>':'')}
function venueLabel(p){return esc(p.venue.replace(' · Accepted',''))+(p.accepted?' <span class="accepted">'+te('Accepted','已接收')+'</span>':'')}
function emphasize(t){return esc(t).replace(/([0-9][0-9,]*(?:\.[0-9]+)?(?:%|万|小时)?)/g, '<strong class="data-emphasis">$1</strong>')}
function render(){
 document.documentElement.lang=language==='zh'?'zh-CN':'en';
 document.querySelectorAll('[data-en]').forEach(el=>el.textContent=el.dataset[language==='zh'?'zh':'en']);
 document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',String(b.id===language)));
 document.getElementById('chapterNav').innerHTML=chapters.map((c,i)=>'<a href="#chapter'+i+'">'+esc(te(c.en,c.zh))+' <small>'+PAPERS.filter(p=>p.chapter===i).length+' '+te('papers','篇')+'</small></a>').join('');
 document.getElementById('chapters').innerHTML=chapters.map((c,i)=>'<section class="chapter" id="chapter'+i+'"><div class="chapter-intro"><h2>'+esc(te(c.en,c.zh))+'</h2><span>'+PAPERS.filter(p=>p.chapter===i).length+' '+te('papers','篇')+'</span></div>'+PAPERS.filter(p=>p.chapter===i).map(p=>'<article class="feature" id="'+p.id+'"><div class="meta"><span class="number">'+nformat(p)+'</span><span class="venue">'+venueLabel(p)+'</span><span class="date">'+esc(p.name)+'</span></div><h3>'+esc(te(p.en,p.zh))+'</h3><p class="summary">'+emphasize(te(p.de,p.dz))+'</p><p class="authors">'+authorLine(p,false)+'</p><div class="links"><a href="'+p.url+'" target="_blank" rel="noopener">'+te(p.accepted?'Read the preprint':'Read the paper',p.accepted?'阅读预印本':'阅读论文')+'</a>'+(p.extra?'<a href="'+p.extra+'" class="secondary" target="_blank" rel="noopener">'+esc(p.extraLabel)+'</a>':'')+'</div></article>').join('')+'</section>').join('');
 document.getElementById('index').innerHTML=PAPERS.map(p=>'<article class="index-row" id="index-'+p.id+'"><a href="#'+p.id+'" class="thumbnail" aria-label="'+esc(te('Go to research highlight','返回研究亮点'))+'">'+art(p.visual)+'</a><div><small>'+venueLabel(p)+' <span>· '+nformat(p)+'</span></small><a class="index-title" href="'+p.url+'" target="_blank" rel="noopener">'+esc(p.title)+'</a><p class="index-author">'+authorLine(p,true)+'</p><a class="back-to-story" href="#'+p.id+'">'+te('Research highlight','研究亮点')+'</a></div></article>').join('');
}
for(const lang of ['en','zh'])document.getElementById(lang).addEventListener('click',()=>{language=lang;render()});
window.addEventListener('scroll',()=>{let d=document.documentElement;document.querySelector('.progress').style.width=(100*d.scrollTop/Math.max(1,d.scrollHeight-d.clientHeight))+'%'},{passive:true});render();
