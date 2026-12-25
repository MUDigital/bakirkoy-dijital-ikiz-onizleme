(function(){
var D=window.DEMO,shots={},cur=null,sc=1,ORIG={};
[].forEach.call(document.querySelectorAll('.shot'),function(s){shots[s.getAttribute('data-name')]=s});
var SAVE=/kaydet|onayla|onaya gönder|doğrula/i;
function el(t,a,h){var e=document.createElement(t);for(var k in a||{})e.setAttribute(k,a[k]);if(h!=null)e.textContent=h;return e}
// alan türleri: seçim listesi (aşağı-yukarı ok), metin (diğerleri). Parola alanına yazılmaz.
function trail(i){var l=i.lastElementChild;if(!l||l.tagName.toLowerCase()!=='svg')return'';var p=l.querySelector('path,circle');return p?(p.getAttribute('d')||'c'):''}
function isSel(i){return trail(i).indexOf('m7 15 5 5 5-5')===0}
function lab(i){var f=i.closest('.fld'),l=f&&f.querySelector('.lbl span');return l?l.textContent.trim():''}
function isPw(i){return lab(i)==='Parola'}
function initEd(root){[].forEach.call(root.querySelectorAll('.inp'),function(i){
  if(/opacity/.test(i.getAttribute('style')||'')||isSel(i)||isPw(i))return;
  var s=i.querySelector('span.grow');if(!s)return;
  var ph=s.classList.contains('ph')?s.textContent:'';s.setAttribute('contenteditable','plaintext-only');if(s.contentEditable!=='plaintext-only')s.setAttribute('contenteditable','true');
  s.setAttribute('role','textbox');s.setAttribute('spellcheck','false');s.setAttribute('aria-label',lab(i)||ph||'Metin alanı');
  s.addEventListener('focus',function(){if(s.classList.contains('ph')){s.textContent='';s.classList.remove('ph')}});
  s.addEventListener('blur',function(){if(!s.textContent.trim()&&ph){s.textContent=ph;s.classList.add('ph')}});
  s.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();s.blur()}});
  s.addEventListener('paste',function(e){e.preventDefault();var t=(e.clipboardData||window.clipboardData).getData('text').replace(/\s+/g,' ');document.execCommand('insertText',false,t)});
  // arama alanı: aynı paneldeki liste satırlarını süzer
  s.addEventListener('input',function(){var pn=i.closest('.pn,.cd,.pb')||cur;if(!pn)return;var q=s.textContent.trim().toLocaleLowerCase('tr');[].forEach.call(pn.querySelectorAll('.ly'),function(r){r.style.display=!q||r.textContent.toLocaleLowerCase('tr').indexOf(q)>-1?'':'none'})});
})}
[].forEach.call(document.querySelectorAll('.shot:not(.imgscr)'),function(s){ORIG[s.getAttribute('data-name')]=s.innerHTML});
initEd(document);
// seçim listelerinin örnek seçenekleri
var OPT=[['Doğu çınarı','Ihlamur','Fıstık çamı','Zeytin','Akasya','At kestanesi'],['Ataköy Parkı','Botanik Parkı','Özgürlük Meydanı Parkı','Yunus Emre Parkı'],
 ['Park envanteri','Ağaç envanteri','Oyun grubu envanteri','Kaldırım genişliği'],['Ataköy 2-5-6. Kısım','Zeytinlik','Kartaltepe','Yeşilköy','Örnek Mahalle'],
 ['Telekom','Elektrik','Doğal gaz','Su'],['Türk Telekom','BEDAŞ','İGDAŞ','İSKİ','Teyit bekliyor'],['Örnek Sokak','Örnek 2. Sokak','Örnek 3. Sokak','Örnek 5. Sokak','Örnek Cadde'],
 ['Yol tipi','Kaplama türü','Genişlik'],['Izgara','Yağmur suyu bacası','Altyapı boxı'],['İncirli Caddesi','Ebuzziya Caddesi','Zeytinlik Mahallesi','Kartaltepe Mahallesi'],
 ['Altyapı boxı BX-058','Altyapı boxı BX-059','Izgara IZ-0231'],['Ataköy Parkı','Zeytinlik Mahallesi','Tüm ilçe']];
var BYLAB={'Tür':0,'Ağaç türü':0,'Park':1,'Rapor türü':2,'Mahalle':3,'Bağlı kurum':5,'Sokak':6,'Renklendirme alanı':7,'Katman':8,'Cadde veya mahalle':9,'Merkez':10,'Kapsam':11};
function opts(i){var v=i.querySelector('span.grow').textContent.trim(),l=lab(i),o=null;
  if(i.closest('.shot').parentNode&&D.key==='fi'&&l==='Tür')o=OPT[4];
  if(!o)for(var k=0;k<OPT.length;k++)if(OPT[k].indexOf(v)>-1){o=OPT[k];break}
  if(!o&&l in BYLAB)o=OPT[BYLAB[l]];
  if(!o){if(/mahalle/i.test(v))o=OPT[3];else if(/park/i.test(v))o=OPT[1];else if(/sokak/i.test(v))o=OPT[6];else if(/tür/i.test(v))o=OPT[0];else o=[v]}
  o=o.slice();if(/^Tüm /.test(v)||/seçin$/.test(v)){if(/^Tüm /.test(v))o.unshift(v)}else if(o.indexOf(v)<0)o.unshift(v);return o}
function closePop(){var p=document.getElementById('dp');if(p)p.remove()}
function openSel(i){closePop();var s=i.querySelector('span.grow'),r=i.getBoundingClientRect(),c=cur.getBoundingClientRect(),p=el('div',{id:'dp',role:'listbox','aria-label':lab(i)||'Seçenekler'});
  var top=(r.bottom-c.top)/sc+4,o=opts(i);if(top+o.length*36+8>cur.offsetHeight)top=(r.top-c.top)/sc-o.length*36-12;
  p.setAttribute('style','left:'+(r.left-c.left)/sc+'px;top:'+top+'px;width:'+r.width/sc+'px');
  o.forEach(function(t){var a=el('div',{role:'option',tabindex:'0','aria-selected':t===s.textContent.trim()?'true':'false'},t);
    function pick(){s.textContent=t;s.classList.remove('ph');closePop()}a.onclick=function(e){e.stopPropagation();pick()};a.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick()}else if(e.key==='ArrowDown'&&a.nextSibling){e.preventDefault();a.nextSibling.focus()}else if(e.key==='ArrowUp'&&a.previousSibling){e.preventDefault();a.previousSibling.focus()}};p.appendChild(a)});
  cur.appendChild(p);(p.querySelector('[aria-selected=true]')||p.firstChild).focus()}
var CHK='<svg class="ic" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
var fileIn=el('input',{type:'file',accept:'image/*',style:'display:none','aria-hidden':'true',tabindex:'-1'}),fileNext=null;document.body.appendChild(fileIn);
fileIn.addEventListener('change',function(){if(!fileIn.files.length)return;var n=fileIn.files[0].name;fileIn.value='';var dz=cur.querySelector('.drop');if(dz&&!fileNext){var ls=dz.querySelectorAll('div');if(ls[0])ls[0].textContent=n;if(ls[1])ls[1].textContent='Seçildi · demo sürümünde yüklenmez'}toast('“'+n+'” seçildi. Demo sürümünde dosya yüklenmez.');if(fileNext)go(fileNext)});
function zoom(map,f){var z=f===0?1:Math.min(2,Math.max(1,(+map.getAttribute('data-z')||1)*f));map.setAttribute('data-z',z);var w=map.offsetWidth/2,h=map.offsetHeight/2;
  [].forEach.call(map.querySelectorAll('.mapbg,.mov'),function(m){m.style.transformOrigin=(w-m.offsetLeft)+'px '+(h-m.offsetTop)+'px';m.style.transform=z===1?'':'scale('+z+')'})}
// form öğeleri ve yerel işlemler: true dönerse tıklama burada biter
function control(e,h){var t=e.target,x;
  if((x=t.closest('.inp'))){if(isSel(x)){openSel(x);return true}if(isPw(x)){toast('Demo sürümünde parola gerekmez. “Giriş yap” ile devam edin.');return true}
    var tr=trail(x),l=x.lastElementChild;if(l&&l.contains(t)&&tr.indexOf('M18 6')===0){var s0=x.querySelector('[contenteditable]');if(s0){s0.textContent='';s0.dispatchEvent(new Event('input'));s0.focus()}return true}
    var s=x.querySelector('[contenteditable]');if(s){s.focus();return true}return false}
  if((x=t.closest('.sw'))){x.classList.toggle('on');return true}
  if((x=t.closest('.rdo'))){[].forEach.call(x.parentNode.querySelectorAll('.rdo'),function(r){var on=r===x;if(r.classList.contains('on')!==on){var a=r.querySelector('.rdb'),b=x.parentNode.querySelector('.rdo.on .rdb');}r.classList.toggle('on',on)});radioDots(x.parentNode);return true}
  if((x=t.closest('.cb'))||((x=t.closest('.ly,.row'))&&(x=x.querySelector(':scope > .cb'))&&!h)){x.classList.toggle('on');x.innerHTML=x.classList.contains('on')?CHK:'';return true}
  if((x=t.closest('.lh'))){var lb=x.parentNode.querySelector('.lb');if(lb){lb.style.display=lb.style.display==='none'?'':'none';return true}}
  if((x=t.closest('.cx'))){var map=x.closest('.map')||cur.querySelector('.map'),d=(x.querySelector('path')||{getAttribute:function(){return''}}).getAttribute('d')||'';
    if(h&&h[2]*h[3]<=4*x.offsetWidth*x.offsetHeight)return false;
    if(x.textContent.trim()){toast('Görünüm değiştirme demo sürümünde kapalı.');return true}
    if(map&&d.indexOf('M5 12h14')===0){zoom(map,x.querySelectorAll('path').length>1?1.25:0.8);return true}
    if(map&&d.indexOf('M15 21')===0){if((+map.getAttribute('data-z')||1)===1)toast('Harita başlangıç görünümünde.');zoom(map,0);return true}
    toast('Konum bulma demo sürümünde kapalı.');return true}
  return false}
var DOT='';function radioDots(g){[].forEach.call(g.querySelectorAll('.rdo'),function(r){var b=r.querySelector('.rdb');if(!b)return;if(!DOT&&b.innerHTML.trim())DOT=b.innerHTML;});[].forEach.call(g.querySelectorAll('.rdo'),function(r){var b=r.querySelector('.rdb');if(b)b.innerHTML=r.classList.contains('on')?DOT:''})}
[].forEach.call(document.querySelectorAll('.rdo.on .rdb'),function(b){if(!DOT)DOT=b.innerHTML});
// sekme, bölüm seçici: bağlantı yoksa yerinde seçilir
function choose(e){var x=e.target.closest('.sg,.tb');if(!x)return false;[].forEach.call(x.parentNode.children,function(c){c.classList.toggle('on',c===x)});return true}
// bağlantısı olmayan düğmeler
var ROUTE={pb:{'Yönetime dön':'02','Sorguyu değiştir':'04','Yeni ağaç':'13','Rapor oluştur':'11','Raporu oluştur':'11','Sorgula':'06','Haritayı aç':'03','Bilgileri tamamla':'08','Kaydı aç':'07'},
 fi:{'Yönetime dön':'08','Rapor oluştur':'09','Raporu oluştur':'09','Sorguyu değiştir':'02','Başka sokak':'02','Yeniden düzelt':'06','Kayıtlı ızgarayı aç':'04','Haritayı aç':'01'},
 is:{'Yönetime dön':'08','Rapor oluştur':'09','Raporu oluştur':'09','Haritayı aç':'01'}}[D.key];
function plain(btn){var t=btn.textContent.trim(),here=cur.getAttribute('data-name');
  var trw=btn.closest('.tr');if(trw){var rr=rowTo(trw);if(rr===true)return;if(rr){jump(rr);return}}
  if(/opacity/.test(btn.getAttribute('style')||'')){toast('Bu düğme şu an pasif. Gerekli alanlar dolunca açılır.');return}
  if(t==='Sorgula'&&D.key==='pb'&&/Kaldırım/.test((cur.querySelector('.tb.on')||{textContent:''}).textContent)){if(here!=='17')go('17');else toast('Sonuçlar güncel.');return}
  if(ROUTE[t]&&ROUTE[t]!==here){if(/\.html/.test(ROUTE[t]))location.href=ROUTE[t];else go(ROUTE[t]);return}
  if(/^Yine de ekle$/.test(t)){demo(null);return}
  if(/^Yeniden ölç$/.test(t)){if(ORIG[here]!=null){cur.innerHTML=ORIG[here];initEd(cur);rehs(here)}toast('Ölçüm sıfırlandı.');return}
  if(/^Haritada ortala$/.test(t)){var mp=cur.querySelector('.map');if(mp)zoom(mp,0);toast('Kayıt haritada ortalandı.');return}
  if(/^Önizlemeyi yenile$/.test(t)){toast('Önizleme güncel.');return}
  if(/^Atla$/.test(t)){toast('Kayıt atlandı, listede kalır.');return}
  if(!t){var d0=(btn.querySelector('path,circle')||{getAttribute:function(){return''}}).getAttribute('d')||'';
    if(d0.indexOf('m12 19-7-7 7')===0){back();return}
    if(d0.indexOf('M12 22a1')===0){toast('Görünüm teması demo sürümünde değiştirilemez.');return}}
  if(/^(Vazgeç|Kapat|İptal et|Düzenlemeye dön|Haritaya dön|Sorguyu iptal et)$/.test(t)){back();return}
  if(/temizle|Varsayılana dön|Çizimi sil|geri al/i.test(t)){var s=cur.closest('.shot')||cur,id=s.getAttribute('data-name');if(ORIG[id]!=null){s.innerHTML=ORIG[id];initEd(s);rehs(id)}toast('Alanlar ilk hâline döndü.');return}
  if(/kopyala/i.test(t)){toast('Sonuç panoya kopyalandı.');return}
  if(/indir|aktar/i.test(t)){note('Demo sürümünde dosya indirilmez','Gerçek sistemde bu düğme dosyayı bilgisayarınıza indirir.');return}
  if(/Yol tarifi/.test(t)){toast('Yol tarifi demo sürümünde kapalı.');return}
  if(/^Şimdi eşitle$/.test(t)){toast('Demo sürümünde eşitleme yapılmaz.');return}
  if(/^Tümünü gör$/.test(t)){toast('Listenin tamamı gösteriliyor.');return}
  if(/^Geçmiş$/.test(t)){toast('Kayıt geçmişi aşağıda listelenir.');return}
  if(/^Sütunlar$/.test(t)){toast('Sütun seçimi demoda yer almıyor.');return}
  if(!t){var d=(btn.querySelector('path,circle')||{getAttribute:function(){return''}}).getAttribute('d')||'';
    if(d.indexOf('M18 6')===0){back();return}
    if(btn.querySelector('circle[r="5"]')){userMenu(btn);return}}
  toast('Bu işlem demo sürümünde gösterim amaçlıdır.')}
function userMenu(btn){closePop();var r=btn.getBoundingClientRect(),c=cur.getBoundingClientRect(),p=el('div',{id:'dp',role:'menu'});p.setAttribute('style','left:'+((r.right-c.left)/sc-200)+'px;top:'+((r.bottom-c.top)/sc+4)+'px;width:200px');
  var a=el('div',{role:'menuitem',tabindex:'0'},D.key==='pb'?'mühendis':'mühendis');a.style.color='#5c706d';p.appendChild(a);
  var b=el('div',{role:'menuitem',tabindex:'0'},'Çıkış yap');b.onclick=function(){location.href='index.html#01'};b.onkeydown=function(e){if(e.key==='Enter')b.onclick()};p.appendChild(b);cur.appendChild(p);b.focus()}
function note(h,t){var d=el('div',{id:'dd',role:'dialog','aria-modal':'true','aria-labelledby':'ddh'}),b=el('div');b.appendChild(el('h2',{id:'ddh'},h));b.appendChild(el('p',null,t));var k=el('button',{type:'button'},'Tamam');b.appendChild(k);d.appendChild(b);document.body.appendChild(d);k.focus();k.onclick=function(){d.remove()};d.onkeydown=function(e){if(e.key==='Escape')d.remove();if(e.key==='Tab'){e.preventDefault();k.focus()}}}
var nav=0;var HOME={pb:'03',fi:'01',is:'01'}[D.key];function back(){if(nav>0)history.back();else if(cur.getAttribute('data-name')!==HOME)go(HOME);else toast('Ana harita ekranındasınız.')}
// ekranlar arası geçiş alanları (klavye için odaklanabilir, fare için konum testi)
function rehs(id){(D.hot[id]||[]).forEach(function(h){if(!shots[h[4]])return;var a=el('a',{class:'hs',href:'#'+h[4],'aria-label':'Devam: ekran '+h[4],style:'left:'+h[0]+'px;top:'+h[1]+'px;width:'+h[2]+'px;height:'+h[3]+'px'});a._h=h;shots[id].appendChild(a)})}
for(var id in shots)rehs(id);
function hit(e){if(!cur)return null;var r=cur.getBoundingClientRect(),x=(e.clientX-r.left)/sc,y=(e.clientY-r.top)/sc,b=null;
  (D.hot[cur.getAttribute('data-name')]||[]).forEach(function(h){if(shots[h[4]]&&x>=h[0]&&x<=h[0]+h[2]&&y>=h[1]&&y<=h[1]+h[3]&&(!b||h[2]*h[3]<b[2]*b[3]))b=h});return b}
function fit(){if(!cur)return;var w=cur.offsetWidth,h=cur.offsetHeight;sc=Math.min(innerWidth/w,innerHeight/h);cur.style.transform='translate('+Math.max(0,(innerWidth-w*sc)/2)+'px,'+Math.max(0,(innerHeight-h*sc)/2)+'px) scale('+sc+')'}
function show(){closePop();var id=location.hash.slice(1);if(!shots[id])id=D.first;if(cur)cur.classList.remove('cur');cur=shots[id];cur.classList.add('cur');fit();closeMenu();if(document.activeElement&&document.activeElement.blur)document.activeElement.blur()}
function go(id){nav++;location.hash=id}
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
  if(e.target.closest('#dp'))return;closePop();
  var a=e.target.closest&&e.target.closest('a.hs');if(a){e.preventDefault();act(a._h,null);return}
  if(!cur||!cur.contains(e.target))return;
  if(e.target.closest('[contenteditable]'))return;
  var h=hit(e),btn=e.target.closest('.btn');
  if(control(e,h))return;
  // fotoğraf seçme: dosya seçici açılır, seçimden sonra akış sürer
  var ph=e.target.closest('.drop')||(btn&&/Fotoğraf çek|Galeriden seç/.test(btn.textContent)?btn:null);
  if(ph){fileNext=h?h[4]:null;fileIn.click();return}
  if(!btn&&h){var c=document.elementFromPoint(e.clientX,e.clientY);btn=c&&c.closest('.btn')}
  if(h||(btn&&SAVE.test(btn.textContent))){act(h,btn);return}
  if(choose(e))return;
  if(btn){plain(btn);return}
  var x;
  if((x=e.target.closest('.rt'))){var k=x.innerHTML,to=TOOL[k];if(to&&to!==cur.getAttribute('data-name'))go(to);else if(x.classList.contains('on'))toast('Bu araç zaten açık.');else toast('Bu araç platformun ortak aracıdır, demo kapsamında değil.');return}
  if((x=e.target.closest('.si'))){var t=x.textContent.trim(),to2=SIDE[t];if(to2)jump(to2);else if(t==='Hesabım')toast('Hesap ayarları demoda yer almıyor.');else toast('“'+t+'” bölümü demoda yer almıyor.');return}
  if((x=e.target.closest('.ly,.tr'))){var r=rowTo(x);if(r===true)return;if(r){jump(r);return}}
  if(e.target.closest('.cx'))return;});
var TOOL={};[].forEach.call(document.querySelectorAll('.shot'),function(s){var id=s.getAttribute('data-name');if(/^[HB]/.test(id))return;[].forEach.call(s.querySelectorAll('.rt.on'),function(r){if(!TOOL[r.innerHTML])TOOL[r.innerHTML]=id})});
var SIDE={'Ana sayfa':'index.html#02','Projeler':'index.html#02','Park ve Bahçeler':'index.html#15','Fen İşleri':'fen-isleri.html#08','İmar ve Şehircilik':'imar.html#08'};
function jump(u){var m=/^(.*\.html)#(.*)$/.exec(u);if(!m){go(u);return}var here=(location.pathname.split('/').pop()||'index.html');if(m[1]===here){if(m[2]!==cur.getAttribute('data-name'))go(m[2])}else location.href=u}
function rowTo(x){var t=x.textContent;if(x.closest('.ov,.dlg'))return null;
  if(D.key==='pb'){if(/Park ve Bahçeler envanteri/.test(t))return '03';if(/Yol ve altyapı envanteri/.test(t))return 'fen-isleri.html#01';if(/Bina ve parsel inceleme/.test(t))return 'imar.html#01';
    if(/Eksik bilgi|Tür girilmedi/.test(t))return 'B4';if(/Ağaç [A-Z]-|Oyun grubu O-/.test(t))return /^(16|18|19|20)/.test(cur.getAttribute('data-name'))?'16':'07';if(/Kaldırım K-/.test(t))return '17';
    if(x.classList.contains('tr')){toast('Bu kayıt demoda yer almıyor.');return true}}
  else if(D.key==='is'){if(/G-04\d\d/.test(t))return 'H1';if(/^\s*1045\d{4}/.test(t))return '03'}
  else{if(/^\s*(Box|Izgara|Baca|Yol kapağı|Yol YT)/.test(t))return '04';if(/Örnek .*(Sokak|Cadde)/.test(t)&&!/^\s*(Box|Izgara|Baca)/.test(t))return '03';
    if(/Ada \d+, parsel/.test(t)){toast('Parsel haritada vurgulandı.');return true}if(/sokak$/.test(t.trim())){toast('Bu yol tipindeki sokaklar haritada vurgulandı.');return true}}
  return null}
// yönetim menüsüne öbür müdürlüğü ve projeler listesine Fen İşleri projesini ekle
var DEPT=['Park ve Bahçeler','Fen İşleri','İmar ve Şehircilik'];[].forEach.call(document.querySelectorAll('.shot .sgp'),function(g){var tt=g.querySelector('.sgt');if(!tt||tt.textContent.trim()!=='Müdürlükler')return;var it=g.querySelector('.si');if(!it)return;var have={};[].forEach.call(g.querySelectorAll('.si'),function(x){have[x.querySelector('span').textContent.trim()]=x});DEPT.forEach(function(n){var x=have[n];if(!x){x=it.cloneNode(true);x.classList.remove('on');x.querySelector('span').textContent=n}g.appendChild(x)})});
if(D.key==='pb'&&shots['02']){var rw=[].filter.call(shots['02'].querySelectorAll('.tr'),function(r){return /Park ve Bahçeler envanteri/.test(r.textContent)})[0];if(rw){var c2=rw.cloneNode(true);c2.innerHTML=c2.innerHTML.replace(/Park ve Bahçeler envanteri/g,'Yol ve altyapı envanteri').replace(/Park ve Bahçeler/g,'Fen İşleri');rw.parentNode.insertBefore(c2,rw.nextSibling);[].forEach.call(shots['02'].querySelectorAll('div,span'),function(n){if(!n.children.length&&/^1–3 \/ 3 kayıt$/.test(n.textContent.trim()))n.textContent='1–5 / 5 kayıt'});var c3=rw.cloneNode(true);c3.innerHTML=c3.innerHTML.replace(/Park ve Bahçeler envanteri/g,'Bina ve parsel inceleme').replace(/Park ve Bahçeler/g,'İmar ve Şehircilik');rw.parentNode.insertBefore(c3,c2.nextSibling)}}
[].forEach.call(document.querySelectorAll('.shot:not(.imgscr)'),function(s){ORIG[s.getAttribute('data-name')]=s.innerHTML.replace(/<a class="hs"[^>]*><\/a>/g,'')});
document.addEventListener('mousemove',function(e){if(cur)cur.classList.toggle('ptr',(!!hit(e)||!!e.target.closest('.btn,.cb,.sw,.sg,.tb,.rdo,.cx,.lh,.drop,.rt,.si,.inp'))&&!e.target.closest('[contenteditable]'))});
// demo menüsü
var m=el('div',{id:'dm'}),mb=el('button',{type:'button','aria-expanded':'false','aria-haspopup':'true'},'Demo'),mp=el('div');
mp.appendChild(el('p',null,'Tasarım demosu. Veriler örnektir, kayıt yapılmaz.'));
[['index.html#01','Park ve Bahçeler'],['fen-isleri.html#01','Fen İşleri'],['imar.html#01','İmar ve Şehircilik'],['ekip.html','Ekip görünümü: notlar ve açık kararlar']].forEach(function(x){mp.appendChild(el('a',{href:x[0]},x[1]))});
m.appendChild(mb);m.appendChild(mp);document.body.appendChild(m);
function closeMenu(){m.classList.remove('open');mb.setAttribute('aria-expanded','false')}
mb.onclick=function(){var o=m.classList.toggle('open');mb.setAttribute('aria-expanded',o)};
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeMenu();closePop()}});
window.addEventListener('resize',fit);window.addEventListener('hashchange',show);show();
})();
