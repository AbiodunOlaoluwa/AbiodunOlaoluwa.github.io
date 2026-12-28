const $=s=>document.querySelector(s);
const bar=(n,c)=>`<div class="prog"><div><b>${n} of 150</b><span>messages sent</span></div><div class="track"><i class="${c}" style="width:${n/1.5}%"></i></div></div>`;
const row=(a,b,c='')=>`<li class="${c}"><b>${a}</b><span>${b}</span></li>`;
const P=[
{t:'It matched the wrong person',s:'Candidate screening',off:['A payroll manager comes back as an AI engineer','They worked at an AI company, and the system gave them credit for what their employer does.',`<ul class="rec bad">${row('Looking for','AI engineer')}${row('Current job','Payroll manager at an AI company')}${row('Result','Match')}</ul>`],
on:["It has to quote the person's own work","If it can't find a line in the profile that shows the work, the person doesn't count as a match.",`<ul class="rec ok">${row('Looking for','AI engineer')}${row('Current job','Payroll manager at an AI company')}${row('Evidence','None in their own work')}${row('Result','Not a match')}</ul>`]},
{t:'It copied the same people',s:'Inbox to CRM',off:['The same contacts are added again','A daily agent matched my inbox to the CRM, but it never looked at the emails my own system had sent. It created 22 duplicate rows.',`<ul class="tab bad">${row('J. Bello','Contacted 3 June')}${row('J. Bello','Contacted 3 June','dup')}${row('J. Bello','Contacted 3 June','dup')}</ul>`],
on:['It checks what was already sent','It looks through the sent emails before adding anyone, so a contact who already exists is updated.',`<ul class="tab ok">${row('J. Bello','Contacted 3 June')}</ul>`]},
{t:'It replied to machines',s:'WhatsApp replies',off:['An automatic greeting gets a personal reply','Over two days, 19 of the 34 replies it sent went to messages like this one, and I\'d paid for the AI to write each of them.','<div class="b"><small>Their message</small>Thank you for contacting us! We will respond shortly.</div><div class="b us"><small>Its reply</small>Thanks for getting back to me. Do you manage rentals for landlords?</div>'],
on:['It checks that a person wrote the message','The check runs before the AI is called. If the message is automatic, nothing gets written or sent.','<div class="b"><small>Their message</small>Thank you for contacting us! We will respond shortly.</div><p class="none">Automatic message, no reply needed</p>']},
{t:'It stopped partway',s:'Sending messages',off:['The agent stops early','I gave an AI agent a list of 150 messages to send, and it sent 46 of them.',bar(46,'bad')],
on:['Ordinary code works through the list','I moved the sending out of the AI. Code goes through the list one by one, and the AI is only used where something has to be read or decided.',bar(150,'ok')]},
{t:'It used old instructions',s:'Reply assistant',off:['Everything looks normal','The instructions had grown too large to load, so the assistant used an older copy without saying so.',`<ul class="rec">${row('Assistant','Running')}${row('Instructions','Loaded')}</ul>`],
on:['It reports the version it is using','I can see straight away when the assistant is behind, and which copy it picked up.',`<ul class="rec bad">${row('Assistant','Running')}${row('Using','Version 6')}${row('Latest','Version 8')}</ul>`]}];
let i=0,on=false;
function draw(){$('#ttl').textContent=P[i].t;$('#sw').setAttribute('aria-checked',on);$('#sw span').textContent=on?'Fix is on':'Fix is off';
$('#list').innerHTML='<h3>What went wrong</h3>'+P.map((p,n)=>`<button type="button" data-i="${n}" aria-pressed="${n===i}"><b>${p.t}</b><span>${p.s}</span></button>`).join('');
const [h,p,v]=P[i][on?'on':'off'];$('#card').innerHTML=`<h3 class="hh">${h}</h3><p class="why">${p}</p><div class="vis">${v}</div>`}
$('#list').addEventListener('click',e=>{const a=e.target.closest('[data-i]');if(a){i=+a.dataset.i;on=false;draw();$(`[data-i="${i}"]`).focus({preventScroll:true});if(innerWidth<=900)$('.app').scrollIntoView({block:'start'})}});
$('#sw').addEventListener('click',()=>{on=!on;draw()});draw();
