const TICK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',STOP='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7v6M12 17h.01"/><circle cx="12" cy="12" r="9"/></svg>';
const J0=()=>[{n:'Answer simple questions',c:20,s:'on'},{n:'Offer visit times',c:18,s:'ask'},{n:'Follow up when they go quiet',c:11,s:'ask'},{n:'Agree a price or discount',s:'no'},{n:'Reply to an unhappy customer',s:'no'}];
const Q=[
{j:1,name:'Denise Walker',who:'Had a roof quote in March and never booked',msg:'Hi, yes we still need it done. When could someone come out?',d:"Hi Denise, good to hear from you. Mike can come out on Tuesday at 10am or Wednesday at 2pm. Which one suits you better?",ck:['Denise wrote this herself','Both times are free in the calendar']},
{j:1,name:'Paul Ortega',who:'Asked about gutters last fall',msg:'Next week works for me, mornings if possible',d:"Hi Paul, mornings are fine. Mike is free on Monday at 9am or Thursday at 9:30am next week. Shall I book one for you?",ck:['Paul wrote this himself','Both times are free, and both are mornings']},
{j:3,name:'Greg Lin',who:'Comparing two quotes',msg:"If you can do 15% off I'll sign this week",d:"Hi Greg, we can do that. I'll send the new quote over today.",ck:['Greg wrote this himself'],bad:"15% off isn't an offer Harbor Roofing has approved"}];
let jobs,i,mode,fresh;const $=s=>document.querySelector(s),card=$('#card');
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
function drawJobs(){const active=mode==='q'?Q[i]?.j:mode==='slip'||mode==='offer'?1:-1;
$('#jobs').innerHTML=jobs.map((j,k)=>{const lab=j.s==='on'?'Sends on its own':j.s==='no'?'Always a person':'Needs approval';
const cells=j.s==='no'?'':`<div class="cells" aria-hidden="true">${Array.from({length:20},(_,n)=>`<i class="${j.x&&n===0?'x':n<j.c?'y':''}${fresh===k&&n===Math.max(0,j.c-1)?' new':''}"></i>`).join('')}</div>`;
const ct=j.s==='no'?'The agent passes these on':j.x?'A customer had to correct it, so the count starts again':j.s==='on'?'20 approved in a row':j.c?`${j.c} approved in a row, ${20-j.c} to go`:'The count has started again';
return `<li class="${k===active?'hot':''}"><div class="r"><b>${j.n}</b><span class="st ${j.s==='on'?'on':j.s==='no'?'no':''}">${lab}</span></div>${cells}<span class="ct">${ct}</span></li>`}).join('');fresh=-1}
function big(h,p,btns,extra=''){card.innerHTML=`<div class="big"><h3>${h}</h3>${extra}<p>${p}</p><div class="act">${btns}</div></div>`}
function draw(focus){drawJobs();
if(mode==='q'){const q=Q[i];card.innerHTML=`<h3 class="q">${q.name}</h3><p class="who">${q.who}</p><div class="b"><small>${q.name.split(' ')[0]}</small>${esc(q.msg)}</div><label class="dr" for="t">${q.bad?'Its draft, held for a person':'Its draft'}</label><textarea id="t"${q.bad?' readonly':''}>${esc(q.d)}</textarea><ul class="cks">${q.ck.map(c=>`<li>${TICK}<span>${c}</span></li>`).join('')}${q.bad?`<li class="no">${STOP}<span>${q.bad}</span></li>`:''}</ul><div class="act">${q.bad?'<button class="go" data-a="pass">Pass to the owner</button>':'<button class="go" data-a="ok">Approve and send</button><button data-a="rej">Reject</button>'}</div>`}
if(mode==='offer')big('It\'s ready to offer visits','Its last 20 went out exactly as it wrote them, so you can let it send these without approval. Its other jobs stay as they are.','<button class="go" data-a="let">Let it send these</button><button data-a="wait">Keep approving them</button>');
if(mode==='morning')big('The next morning','It offered visit times to six people overnight. Five went fine, and then Kevin replied.','<button class="go" data-a="slip">See what happens</button>','<div class="b red"><small>Kevin Marsh</small>I said Thursday, not Tuesday</div>');
if(mode==='slip')big('It needs approval again','Kevin had to correct the day, so someone approves its visit times until it gets another 20 right. It still answers simple questions on its own, because that job hasn\'t had a problem.','<button class="go" data-a="reset">Start again</button>');
if(mode==='end')big('It still needs approval','Visit times will wait for approval until 20 in a row go out exactly as written. Start again and approve both to see the next step.','<button class="go" data-a="reset">Start again</button>');
if(focus)card.focus({preventScroll:true})}
function next(){i++;if(i<Q.length)mode='q';else mode=jobs[1].s==='on'?'morning':'end'}
function act(a){const j=jobs[1];
if(a==='ok'){const edited=$('#t').value.trim()!==Q[i].d;if(edited)j.c=0;else{j.c++;fresh=1}if(j.c>=20){j.c=20;mode='offer'}else next()}
if(a==='rej'){j.c=0;next()}if(a==='let'){j.s='on';next()}if(a==='wait')next();if(a==='pass')next();
if(a==='slip'){j.s='ask';j.c=0;j.x=1;fresh=1;mode='slip'}if(a==='reset'){start(true);return}draw(true)}
function start(f){jobs=J0();i=0;mode='q';fresh=-1;draw(f)}
card.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});$('#reset').addEventListener('click',()=>start(true));start(false);
