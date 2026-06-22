const MAIL_TO = 'c7313y@gmail.com';

const CONCERNS = [
  '探究・PBLの進め方が不安',
  '企業や地域の話を授業に変えるのが難しい',
  '生徒の主体性を引き出せているか不安',
  '評価やルーブリックの作り方に迷う',
  'ICT・AIを使うほど負担が増えそう',
  '授業後の振り返りが続かない',
  '校内で周囲を巻き込めるか不安',
  '成果を管理職や教育委員会に説明しづらい',
  '自分の授業観を言葉にする機会がない',
  '忙しくて改善の時間を取れない'
];

const QUESTIONS = [
  {dim:'vision', label:'教育観・授業観', q:'自分が大切にしている教育観や生徒観を、同僚や管理職に説明できる。'},
  {dim:'vision', label:'教育観・授業観', q:'授業で何を育てたいのかを、知識・技能だけでなく姿勢や行動まで含めて言語化できる。'},
  {dim:'vision', label:'教育観・授業観', q:'日々の授業実践を振り返り、改善の根拠として残せている。'},
  {dim:'vision', label:'教育観・授業観', q:'自分の授業改善について、短いメモや図で整理する必要性を感じている。'},
  {dim:'interactive', label:'対話型・学習者主体', q:'生徒が主体的に考え、発言し、相互に学び合う場を意図的に設計できる。'},
  {dim:'interactive', label:'対話型・学習者主体', q:'講義中心になりすぎず、問い・対話・活動を授業に組み込めている。'},
  {dim:'interactive', label:'対話型・学習者主体', q:'生徒の発言の偏りや沈黙に気づき、授業中に調整できる。'},
  {dim:'interactive', label:'対話型・学習者主体', q:'フィードバックや相互評価を、単なる感想ではなく学びに結びつけられる。'},
  {dim:'pbl', label:'探究・企業/地域連携', q:'企業や地域の素材を、授業の問い・課題・活動に変換できる。'},
  {dim:'pbl', label:'探究・企業/地域連携', q:'探究学習で、生徒が何を成果物として残すべきか設計できる。'},
  {dim:'pbl', label:'探究・企業/地域連携', q:'企業人・地域人材の話を、単発イベントで終わらせず継続的な学びに接続できる。'},
  {dim:'pbl', label:'探究・企業/地域連携', q:'新しい授業を実施する前に、短時間で試し、同僚と改善する価値を感じる。'},
  {dim:'design', label:'授業設計・評価', q:'学習目標から評価方法を決め、その後に授業内容を設計する流れを意識している。'},
  {dim:'design', label:'授業設計・評価', q:'ルーブリックを使って、生徒の成果物や活動を評価できる。'},
  {dim:'design', label:'授業設計・評価', q:'評価が曖昧になりやすい探究・PBLでも、観点と水準を整理できる。'},
  {dim:'design', label:'授業設計・評価', q:'AIが生成した授業案を、学校目標や生徒実態に合わせて調整できる。'},
  {dim:'ai', label:'ICT・AI活用', q:'ICTや生成AIを、授業準備の時短だけでなく授業改善にも使いたい。'},
  {dim:'ai', label:'ICT・AI活用', q:'AIの提案を鵜呑みにせず、教育的に妥当か判断できる。'},
  {dim:'ai', label:'ICT・AI活用', q:'ICTやAIの活用が、教員負担の増加ではなく改善につながるイメージがある。'},
  {dim:'ai', label:'ICT・AI活用', q:'授業ログや生徒の振り返りを、次の授業改善に活かせている。'},
  {dim:'portfolio', label:'振り返り・成果共有', q:'生徒の振り返りを、志望理由・面談・進路形成につなげられる。'},
  {dim:'portfolio', label:'振り返り・成果共有', q:'自分自身の授業改善や学びも、継続的に記録する必要性を感じる。'},
  {dim:'portfolio', label:'振り返り・成果共有', q:'学校・企業・教育委員会に対して、授業の成果を説明できる材料を残せている。'},
  {dim:'portfolio', label:'振り返り・成果共有', q:'振り返りや記録が、監視ではなく成長支援として機能することに納得できる。'}
];

const DIMS = {
  vision:{name:'教育観・授業観', pain:'大切にしている思いはあるものの、授業改善の軸として言葉にしきれていない可能性があります。', change:'教育観・生徒観・授業改善の軸を短時間で可視化し、次の一歩を決めやすくなります。', talk:'どんな生徒を育てたいか、どんな授業を増やしたいか'},
  interactive:{name:'対話型授業', pain:'問いづくり、発言の引き出し方、フィードバック設計に不安が残っています。', change:'学習者主体の授業観と対話設計の型を得ることで、授業中の迷いを減らせます。', talk:'生徒の発言や対話が止まりやすい場面'},
  pbl:{name:'探究・企業/地域連携', pain:'企業・地域素材を授業に落とし込む際、単発イベントで終わる可能性があります。', change:'企業や地域の素材を小さく授業化し、実施前に試して改善する流れを作れます。', talk:'企業・地域素材をどの授業や探究テーマに接続したいか'},
  design:{name:'授業設計・評価', pain:'学習目標・活動・評価・ルーブリックがつながりにくく、評価が曖昧になりがちです。', change:'目標、活動、評価をつなげて設計し、AI生成案も現場に合わせて調整しやすくなります。', talk:'評価に迷っている成果物や活動'},
  ai:{name:'ICT・AI活用', pain:'AI授業案を使うこと自体より、教育的に妥当か判断し現場に合わせる部分に不安があります。', change:'AIを代替ではなく補助として使い、教員の判断・対話・改善を中心に据えられます。', talk:'AIやICTを使うときに負担に感じている点'},
  portfolio:{name:'振り返り・成果共有', pain:'授業後の振り返り、成果物、進路接続、説明資料が分断されやすい状態です。', change:'生徒の成長と教員の改善を記録し、面談・進路・校内共有に活かせます。', talk:'どの成果を誰に説明する必要があるか'}
};

const PATHS = [
  {min:0,title:'まずは気持ちを整理する入口から',text:'不安がはっきり出ています。長い研修に進む前に、今困っていること、授業で大切にしたいこと、無理なく始められることを整理するところから始めるのが有効です。',steps:['悩みを言葉にする','授業観を可視化','相談する','小さく試す']},
  {min:45,title:'授業づくりの共通言語を整える段階',text:'改善したい気持ちと、いくつかの迷いが同時にあります。問い、対話、評価、振り返りの型を得ることで、授業改善が進めやすくなります。',steps:['事前整理','対話型授業','授業案調整','振り返り']},
  {min:65,title:'小さく試し、実践に移す段階',text:'授業改善の土台があります。新しい授業や企業・地域連携を小さく試し、同僚と振り返ることで、実装に進めます。',steps:['素材選定','授業案づくり','短時間で試す','実施へ']},
  {min:82,title:'校内に広げる推進役候補',text:'校内での授業改善や探究推進を支える役割が期待できます。自分の実践を記録し、同僚に共有できる形に整えると、学校全体の力になります。',steps:['実践整理','改善記録','同僚支援','校内展開']}
];

const form = document.getElementById('assessmentForm');
const scoreBtn = document.getElementById('scoreBtn');
const answerCount = document.getElementById('answerCount');
const progressText = document.getElementById('progressText');
const progressRing = document.getElementById('progressRing');
const concernChips = document.getElementById('concernChips');
const resultSection = document.getElementById('results');
let lastResult = null;

function renderConcerns(){
  concernChips.innerHTML = CONCERNS.map((c,i)=>`<label class="chip"><input type="checkbox" value="${c}" name="concern${i}"><span>${c}</span></label>`).join('');
}
function renderQuestions(){
  form.innerHTML = QUESTIONS.map((item,i)=>`<fieldset class="q-card"><div class="q-meta"><span>${i+1}/24</span><span>${item.label}</span></div><h3>${item.q}</h3><div class="scale">${[1,2,3,4,5].map(v=>`<label><input type="radio" name="q${i}" value="${v}"><b>${v}</b><small>${['まだ不安','やや不安','どちらとも','少しできる','できている'][v-1]}</small></label>`).join('')}</div></fieldset>`).join('');
}
function getAnswers(){return QUESTIONS.map((_,i)=>{const el=form.querySelector(`input[name="q${i}"]:checked`);return el?Number(el.value):null;});}
function getSelectedConcerns(){return [...document.querySelectorAll('#concernChips input:checked')].map(el=>el.value);}
function updateProgress(){
  const answered=getAnswers().filter(v=>v!==null).length;
  const pct=Math.round(answered/QUESTIONS.length*100);
  answerCount.textContent=`${answered} / ${QUESTIONS.length} 問回答`;
  progressText.textContent=answered===0?'未回答です':answered===QUESTIONS.length?'診断できます':`${QUESTIONS.length-answered}問残っています`;
  progressRing.style.background=`conic-gradient(var(--teal) ${pct*3.6}deg,#e6eef6 0deg)`;
  progressRing.querySelector('span').textContent=`${pct}%`;
  scoreBtn.disabled=answered!==QUESTIONS.length;
}
function compute(){
  const answers=getAnswers();
  const grouped={};
  QUESTIONS.forEach((q,i)=>{grouped[q.dim]??=[];grouped[q.dim].push(answers[i]);});
  const dimScores=Object.fromEntries(Object.entries(grouped).map(([k,vals])=>[k,Math.round(vals.reduce((a,b)=>a+b,0)/vals.length*20)]));
  const total=Math.round(Object.values(dimScores).reduce((a,b)=>a+b,0)/Object.values(dimScores).length);
  return {
    answers,dimScores,total,
    concerns:getSelectedConcerns(),
    freeConcern:document.getElementById('freeConcern').value.trim(),
    name:document.getElementById('teacherName').value.trim(),
    school:document.getElementById('schoolName').value.trim(),
    email:document.getElementById('teacherEmail').value.trim(),
    role:document.getElementById('teacherRole').value,
    date:new Date().toLocaleString('ja-JP')
  };
}
function choosePath(total){return PATHS.filter(p=>total>=p.min).at(-1);}
function resultSummary(res){
  const path=choosePath(res.total);
  const weak=Object.entries(res.dimScores).sort((a,b)=>a[1]-b[1]).slice(0,3).map(([k,v])=>`${DIMS[k].name}:${v}/100`).join('、');
  const concerns=res.concerns.length?res.concerns.join('、'):'未選択';
  return `【教員セルフチェック結果】\nお名前: ${res.name||'未入力'}\n学校/所属: ${res.school||'未入力'}\n担当: ${res.role}\nメール: ${res.email||'未入力'}\n現在地点: ${res.total}/100\n重点領域: ${weak}\n選択した悩み: ${concerns}\n自由記述: ${res.freeConcern||'未入力'}\nおすすめの進み方: ${path.title}\n\n相談したいこと:\nセルフチェック結果を踏まえ、授業づくり、探究・企業連携、評価、振り返り、研修の進め方について相談したいです。`;
}
function updateMailto(res){
  const subject=encodeURIComponent('【相談】教員セルフチェック結果について');
  const body=encodeURIComponent(resultSummary(res));
  document.getElementById('mailtoBtn').href=`mailto:${MAIL_TO}?subject=${subject}&body=${body}`;
}
function renderResult(res){
  lastResult=res;
  const path=choosePath(res.total);
  const sorted=Object.entries(res.dimScores).sort((a,b)=>a[1]-b[1]);
  document.getElementById('resultTitle').textContent=`${res.name?res.name+'さんの':''}現在地点：${path.title}`;
  document.getElementById('resultLead').textContent=`スコアは${res.total}/100です。これは優劣ではなく、今どこに不安があり、どこから支援を受けると楽になるかを見るための目安です。`;
  document.getElementById('totalScore').textContent=res.total;
  document.getElementById('barChart').innerHTML=Object.entries(res.dimScores).map(([k,v])=>`<div class="bar-row"><strong>${DIMS[k].name}</strong><div class="bar-track"><div class="bar-fill" style="width:${v}%"></div></div><b>${v}</b></div>`).join('');
  const pains=[...res.concerns.map(c=>`選択された悩み：${c}`),...(res.freeConcern?[`自由記述：${res.freeConcern}`]:[]),...sorted.slice(0,3).map(([k])=>DIMS[k].pain)].slice(0,7);
  document.getElementById('painList').innerHTML=pains.map(t=>`<li>${t}</li>`).join('');
  document.getElementById('changeList').innerHTML=sorted.slice(0,4).map(([k])=>`<li>${DIMS[k].change}</li>`).join('');
  document.getElementById('talkList').innerHTML=sorted.slice(0,4).map(([k])=>`<li>${DIMS[k].talk}</li>`).join('');
  document.getElementById('pathTitle').textContent=path.title;
  document.getElementById('pathText').textContent=path.text;
  document.getElementById('pathSteps').innerHTML=path.steps.map((s,i)=>`<div><b>${i+1}</b><span>${s}</span></div>`).join('');
  updateMailto(res);
  resultSection.classList.remove('hidden');
  resultSection.scrollIntoView({behavior:'smooth',block:'start'});
  localStorage.setItem('teacherSelfCheckResult',JSON.stringify(res));
}
function csvEscape(v){return `"${String(v??'').replaceAll('"','""')}"`;}
function downloadCSV(){
  if(!lastResult)return;
  const dimKeys=Object.keys(DIMS);
  const rows=[['date','name','school','email','role','total','concerns','freeConcern',...dimKeys.map(k=>DIMS[k].name)], [lastResult.date,lastResult.name,lastResult.school,lastResult.email,lastResult.role,lastResult.total,lastResult.concerns.join(' / '),lastResult.freeConcern,...dimKeys.map(k=>lastResult.dimScores[k])]];
  const csv='\ufeff'+rows.map(r=>r.map(csvEscape).join(',')).join('\n');
  const blob=new Blob([csv],{type:'text/csv;charset=utf-8'});
  const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='teacher_selfcheck_result.csv';a.click();URL.revokeObjectURL(url);
}
function showToast(msg){const el=document.createElement('div');el.className='toast';el.textContent=msg;document.body.appendChild(el);setTimeout(()=>el.remove(),2200);}

renderConcerns();
renderQuestions();
form.addEventListener('change',updateProgress);
scoreBtn.addEventListener('click',()=>renderResult(compute()));
document.getElementById('resetBtn').addEventListener('click',()=>{localStorage.removeItem('teacherSelfCheckResult');location.reload();});
document.getElementById('printBtn').addEventListener('click',()=>window.print());
document.getElementById('downloadCsv').addEventListener('click',downloadCSV);
document.getElementById('copySummary').addEventListener('click',async()=>{if(!lastResult)return;try{await navigator.clipboard.writeText(resultSummary(lastResult));showToast('結果要約をコピーしました');}catch(e){alert(resultSummary(lastResult));}});
const saved=localStorage.getItem('teacherSelfCheckResult');
if(saved){try{renderResult(JSON.parse(saved));}catch(e){localStorage.removeItem('teacherSelfCheckResult');}}
updateProgress();
