(function(){
var HUE=38;var d=document,R=matchMedia('(prefers-reduced-motion:reduce)').matches;d.documentElement.classList.add('js');
function $(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))}
/* barre de progression + bouton haut + nav */
var bar=d.createElement('div');bar.id='prog';d.body.appendChild(bar);
var up=d.createElement('a');up.id='up';up.href='#';up.setAttribute('aria-label','Retour en haut');up.textContent='↑';d.body.appendChild(up);
function sc(){var h=d.documentElement,m=h.scrollHeight-h.clientHeight;bar.style.width=(m>0?h.scrollTop/m*100:0)+'%';up.classList.toggle('on',h.scrollTop>600);d.querySelector('.top').classList.toggle('sm',h.scrollTop>40)}
addEventListener('scroll',sc,{passive:true});sc();
/* apparition au scroll */
var sel='.sec h2,.pagehead,.blockq,blockquote,.tl>li,.cg article,.pc,.proj,.row,.stats>div,.band,.prose h2,.cv h2,.two>div';
var els=$(sel);els.forEach(function(e,i){e.classList.add('rv');e.style.setProperty('--d',(i%4)*90+'ms')});
if('IntersectionObserver' in window&&!R){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)})}else els.forEach(function(e){e.classList.add('in')});

/* terminal interactif */
var out=d.getElementById('tout'),inp=d.getElementById('tcmd');
if(out&&inp){var hist=[],hi=0,col=['k1','k2','k3','k4'];
var K={reseaux:['Réseaux','VLAN|trunk|routeurs|commutateurs|analyse de trames|Cisco Packet Tracer|Wireshark'],systemes:['Systèmes','Linux|systèmes d’exploitation|Minicom'],programmation:['Programmation','Python|Scilab|MATLAB|Excel'],cyber:['Cybersécurité','hygiène informatique|Cyber Lab|Root-Me|web serveur|web client|cracking|réseau'],elec:['Électronique','électricité|analyse de câbles|LTspice|signaux']};
function ln(h,c){var p=d.createElement('div');if(c)p.className=c;p.innerHTML=h;out.appendChild(p);out.scrollTop=out.scrollHeight;return p}
function w(t,i){return '<span class="'+col[i%4]+'">'+t+'</span>'}
var C={
help:function(){ln(w('Commandes disponibles :',0));[['help','la liste des commandes'],['whoami','qui je suis'],['competences','toutes mes compétences'],['projets','mes projets'],['rootme','mes défis Root-Me'],['formation','mon parcours'],['contact','me joindre'],['clear','effacer l’écran']].forEach(function(x,i){ln('  '+w(x[0],i)+' — '+x[1])})},
whoami:function(){ln(w('Antoine Blazy',0)+' — étudiant en BUT '+w('R&amp;T',1)+', parcours '+w('Cybersécurité',2));ln('IUT de Béthune, 2026 – 2029');ln('Recherche : '+w('alternance de 24 mois',3)+' en administration réseaux, infrastructures IT et sécurité')},
competences:function(){ln(w('Mes compétences',0)+' (clique sur un mot pour en voir plus) :');Object.keys(K).forEach(function(k,i){ln('▸ <button class="tk '+col[i%4]+'" data-k="'+k+'">'+K[k][0]+'</button>')})},
projets:function(){ln(w('Mes projets :',0));ln('▸ '+w('<a href="cyberlab.html">Cyber Lab</a>',1)+' — mini-réseau d’entreprise');ln('▸ '+w('Root-Me',2)+' — web serveur, web client, cracking, réseau');ln('▸ '+w('SAÉ du semestre 1',3)+' — 5 SAÉ');ln('▸ '+w('SAÉ du semestre 2',0)+' — 4 SAÉ');ln('Tout est détaillé sur la page <a href="projets.html">Projets</a>.')},
rootme:function(){ln(w('Challenges Root-Me',0)+' :');['Web serveur','Web client','Cracking','Réseau'].forEach(function(x,i){ln('▸ '+w(x,i+1))})},
formation:function(){ln(w('2026 – 2029',0)+'  BUT Réseaux &amp; Télécommunications, IUT de Béthune');ln(w('2026',1)+'  Baccalauréat STMG, mention Assez Bien');ln(w('Certifications',2)+'  '+w('Python',3)+' · '+w('CCNA',0)+' · '+w('Fortinet NSE 1',1))},
contact:function(){ln(w('Courriel',0)+'  <a href="mailto:antoine.blazyy@gmail.com">antoine.blazyy@gmail.com</a>');ln(w('GitHub',1)+'   <a href="https://github.com/blazy-antoine" target="_blank" rel="noopener">github.com/blazy-antoine</a>')},
clear:function(){out.innerHTML=''}};
C.competence=C.competences;C.projet=C.projets;C.root=C.rootme;C['root-me']=C.rootme;C.help2=C.help;
function run(t){t=t.trim();if(!t)return;ln('<span class="p">antoine@portfolio:~$</span> '+t.replace(/&/g,'&amp;').replace(/</g,'&lt;'));hist.push(t);hi=hist.length;
var k=t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');if(C[k])C[k]();else ln('<span class="er">commande inconnue :</span> '+k.replace(/</g,'&lt;')+' — tape '+w('help',0))}
inp.addEventListener('keydown',function(e){if(e.key==='Enter'){run(inp.value);inp.value=''}else if(e.key==='ArrowUp'&&hist.length){hi=Math.max(0,hi-1);inp.value=hist[hi];e.preventDefault()}else if(e.key==='ArrowDown'){hi=Math.min(hist.length,hi+1);inp.value=hist[hi]||''}});
$('.leg button').forEach(function(b){b.addEventListener('click',function(){run(b.dataset.cmd);inp.focus({preventScroll:true})})});
out.addEventListener('click',function(e){var b=e.target.closest('.tk');if(!b)return;var n=b.parentNode.nextSibling;if(n&&n.classList&&n.classList.contains('dt')){n.remove();return}
var dt=d.createElement('div');dt.className='dt';K[b.dataset.k][1].split('|').forEach(function(x,i){var s=d.createElement('span');s.className=col[(i+1)%4];s.style.animationDelay=i*60+'ms';s.textContent='#'+x;dt.appendChild(s)});b.parentNode.after(dt);out.scrollTop=out.scrollHeight});
run('whoami');ln('Tape '+w('help',0)+' ou clique sur une commande de la légende ci-dessus.')}
if(R)return;
/* couleurs dynamiques */
(function f(t){HUE=(38+t/110)%360;d.documentElement.style.setProperty('--h',HUE.toFixed(1));requestAnimationFrame(f)})(0);
/* inclinaison des cartes */
$('.pc,.proj,.cg article').forEach(function(c){c.addEventListener('pointermove',function(e){var b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;c.style.transform='perspective(700px) rotateY('+x*8+'deg) rotateX('+-y*8+'deg) translateY(-4px)'});c.addEventListener('pointerleave',function(){c.style.transform=''})});
/* traînée de caractères derrière la souris */
var T=d.createElement('canvas');T.id='tr';T.setAttribute('aria-hidden','true');d.body.appendChild(T);var tx=T.getContext('2d'),ps=[],last=0,ch='01{}/;#$>_ABCDEF'.split(''),wd=['ping','ssh','root','ACK','VLAN','443','sudo','nmap'];
function tr(){T.width=innerWidth;T.height=innerHeight}tr();addEventListener('resize',tr);
function sp(x,y,t,n){for(var i=0;i<n;i++)ps.push({x:x,y:y,vx:(Math.random()-.5)*(n>1?7:1.2),vy:(Math.random()-.9)*(n>1?6:1),t:t||ch[Math.random()*ch.length|0],l:1,s:n>1?15:13})}
addEventListener('pointermove',function(e){var n=performance.now();if(n-last>40){last=n;sp(e.clientX,e.clientY)}});
addEventListener('pointerdown',function(e){for(var i=0;i<8;i++)sp(e.clientX,e.clientY,wd[Math.random()*wd.length|0],1),ps[ps.length-1].vx=(Math.random()-.5)*7,ps[ps.length-1].vy=(Math.random()-.8)*6,ps[ps.length-1].s=15});
(function f(){tx.clearRect(0,0,T.width,T.height);ps=ps.filter(function(p){return p.l>0});ps.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=.06;p.l-=.02;tx.globalAlpha=Math.max(p.l,0);tx.fillStyle=p.t.length>1?'#fff':'hsl('+HUE+',100%,60%)';tx.font='600 '+p.s+'px monospace';tx.fillText(p.t,p.x,p.y)});requestAnimationFrame(f)})();
/* compteurs */
$('[data-n]').forEach(function(n){var t=+n.dataset.n,io2=new IntersectionObserver(function(es){if(es[0].isIntersecting){io2.disconnect();var s=performance.now();(function f(now){var p=Math.min(1,(now-s)/1400);n.textContent=Math.round(t*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(s)}});io2.observe(n)});
/* texte tapé */
var ty=d.getElementById('ty');if(ty){var w=['Étudie les réseaux et la cybersécurité','Résout des défis Root-Me : web, cracking, réseau','Configure des VLAN et des routeurs','Cherche une alternance de 24 mois'],i=0,j=0,del=0;(function k(){var x=w[i];ty.textContent=x.slice(0,j);if(!del&&j++>=x.length){del=1;return setTimeout(k,1800)}if(del&&--j<0){j=0;del=0;i=(i+1)%w.length}setTimeout(k,del?25:60)})()}
/* flux de données en arrière-plan du héros */
var h=d.querySelector('.hero');if(h){var c=d.createElement('canvas');c.id='net';c.setAttribute('aria-hidden','true');h.insertBefore(c,h.children[1]);var x=c.getContext('2d'),W,H,Q=[],tk=['VLAN 10','192.168.1.1','ssh','443','ping','0xFF','TCP','DNS','DHCP','trunk','ACK','SYN','10.0.0.254','nmap','/24','root'];
function r(){W=c.width=h.offsetWidth;H=c.height=h.offsetHeight;Q=[];for(var n=0;n<Math.max(12,W/70|0);n++)Q.push({x:Math.random()*W,y:Math.random()*H,v:.25+Math.random()*.7,t:tk[Math.random()*tk.length|0],s:11+Math.random()*7|0})}r();addEventListener('resize',r);
(function f(){x.clearRect(0,0,W,H);Q.forEach(function(q){q.y-=q.v;if(q.y<-20){q.y=H+20;q.x=Math.random()*W;q.t=tk[Math.random()*tk.length|0]}x.globalAlpha=Math.min(.5,q.y/H+.1)*.7;x.fillStyle='hsl('+HUE+',100%,60%)';x.font='500 '+q.s+'px monospace';x.fillText(q.t,q.x,q.y)});requestAnimationFrame(f)})()}
})();
