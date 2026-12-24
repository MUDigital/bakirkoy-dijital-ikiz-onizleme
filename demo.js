(function(){
var D=window.DEMO,shots={},cur=null,sc=1;
[].forEach.call(document.querySelectorAll('.shot'),function(s){shots[s.getAttribute('data-name')]=s});
var SAVE=/kaydet|onayla|onaya gönder|doğrula/i;
function el(t,a,h){var e=document.createElement(t);for(var k in a||{})e.setAttribute(k,a[k]);if(h!=null)e.textContent=h;return e}
// yazılabilir alanlar: açılır liste (sağda ok) ve pasif alanlar hariç
[].forEach.call(document.querySelectorAll('.inp'),function(i){
  if(i.closest('.lgn')||/opacity/.test(i.getAttribute('style')||'')||(i.lastElementChild&&i.lastElementChild.tagName.toLowerCase()==='svg'))return;
  var s=i.querySelector('span.grow');if(!s)return;
  var ph=s.classList.contains('ph')?s.textContent:'';s.setAttribute('contenteditable','plaintext-only');if(s.contentEditable!=='plaintext-only')s.setAttribute('contenteditable','true');
  s.setAttribute('role','textbox');s.setAttribute('spellcheck','false');var f=i.closest('.fld'),l=f&&f.querySelector('.lbl span');s.setAttribute('aria-label',l?l.textContent:ph||'Metin alanı');
  s.addEventListener('focus',function(){if(s.classList.contains('ph')){s.textContent='';s.classList.remove('ph')}});
  s.addEventListener('blur',function(){if(!s.textContent.trim()&&ph){s.textContent=ph;s.classList.add('ph')}});
  s.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();s.blur()}});
  s.addEventListener('paste',function(e){e.preventDefault();var t=(e.clipboardData||window.clipboardData).getData('text').replace(/\s+/g,' ');document.execCommand('insertText',false,t)});
});
// ekranlar arası geçiş alanları (klavye için odaklanabilir, fare için konum testi)
for(var id in shots){(D.hot[id]||[]).forEach(function(h){if(!shots[h[4]])return;var a=el('a',{class:'hs',href:'#'+h[4],'aria-label':'Devam: ekran '+h[4],style:'left:'+h[0]+'px;top:'+h[1]+'px;width:'+h[2]+'px;height:'+h[3]+'px'});a._h=h;shots[id].appendChild(a)})}
function hit(e){if(!cur)return null;var r=cur.getBoundingClientRect(),x=(e.clientX-r.left)/sc,y=(e.clientY-r.top)/sc,b=null;
  (D.hot[cur.getAttribute('data-name')]||[]).forEach(function(h){if(shots[h[4]]&&x>=h[0]&&x<=h[0]+h[2]&&y>=h[1]&&y<=h[1]+h[3]&&(!b||h[2]*h[3]<b[2]*b[3]))b=h});return b}
function fit(){if(!cur)return;var w=cur.offsetWidth,h=cur.offsetHeight;sc=Math.min(innerWidth/w,innerHeight/h);cur.style.transform='translate('+Math.max(0,(innerWidth-w*sc)/2)+'px,'+Math.max(0,(innerHeight-h*sc)/2)+'px) scale('+sc+')'}
function show(){var id=location.hash.slice(1);if(!shots[id])id=D.first;if(cur)cur.classList.remove('cur');cur=shots[id];cur.classList.add('cur');fit();closeMenu();if(document.activeElement&&document.activeElement.blur)document.activeElement.blur()}
function go(id){location.hash=id}
function toast(t){var o=document.getElementById('tt');if(o)o.remove();o=el('div',{id:'tt',role:'status'},t);document.body.appendChild(o);setTimeout(function(){o.remove()},3500)}
function demo(next){var d=el('div',{id:'dd',role:'dialog','aria-modal':'true','aria-labelledby':'ddh'}),b=el('div');
  b.appendChild(el('h2',{id:'ddh'},'Bu bir demo sürümüdür'));b.appendChild(el('p',null,'Girdiğiniz bilgiler kaydedilmedi. Akışın devamı örnek verilerle gösterilir.'));
  var k=el('button',{type:'button'},next?'Devam et':'Tamam');b.appendChild(k);d.appendChild(b);document.body.appendChild(d);k.focus();
  function close(){d.remove();document.removeEventListener('keydown',esc,true);if(next)go(next)}
  function esc(e){if(e.key==='Escape'){e.stopPropagation();close()}else if(e.key==='Tab'){e.preventDefault();k.focus()}}
  k.onclick=close;document.addEventListener('keydown',esc,true)}
function act(h,btn){var t=btn?btn.textContent:'';if((h&&h[5])||SAVE.test(t))demo(h?h[4]:null);else if(h)go(h[4])}
document.addEventListener('click',function(e){
  if(e.target.closest('#dm,#dd'))return;closeMenu();
  var a=e.target.closest&&e.target.closest('a.hs');if(a){e.preventDefault();act(a._h,null);return}
  if(!cur||!cur.contains(e.target))return;
  if(e.target.closest('[contenteditable]'))return;
  var inp=e.target.closest('.inp');if(inp){var s=inp.querySelector('[contenteditable]');if(s){s.focus();return}
    if(inp.closest('.lgn')){toast('Demo sürümünde giriş bilgisi gerekmez. “Giriş yap” ile devam edin.');return}}
  var h=hit(e),btn=e.target.closest('.btn');
  // kaydet düğmesinin altındaki öğeyi bul (düğme metni için)
  if(!btn&&h){var c=document.elementFromPoint(e.clientX,e.clientY);btn=c&&c.closest('.btn')}
  act(h,btn)});
document.addEventListener('mousemove',function(e){if(cur)cur.classList.toggle('ptr',!!hit(e)&&!e.target.closest('[contenteditable]'))});
// demo menüsü
var m=el('div',{id:'dm'}),mb=el('button',{type:'button','aria-expanded':'false','aria-haspopup':'true'},'Demo'),mp=el('div');
mp.appendChild(el('p',null,'Tasarım demosu. Veriler örnektir, kayıt yapılmaz.'));
[['index.html#01','Park ve Bahçeler'],['fen-isleri.html#01','Fen İşleri'],['ekip.html','Ekip görünümü: notlar ve açık kararlar']].forEach(function(x){mp.appendChild(el('a',{href:x[0]},x[1]))});
m.appendChild(mb);m.appendChild(mp);document.body.appendChild(m);
function closeMenu(){m.classList.remove('open');mb.setAttribute('aria-expanded','false')}
mb.onclick=function(){var o=m.classList.toggle('open');mb.setAttribute('aria-expanded',o)};
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu()});
window.addEventListener('resize',fit);window.addEventListener('hashchange',show);show();
})();
