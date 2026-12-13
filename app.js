const $=id=>document.getElementById(id)
const board=document.querySelector('svg')
const tasks=[
 ['Alanı 18 birim² olan bir dikdörtgen oluştur.',(w,h)=>w*h===18,'18’i iki doğal sayının çarpımı olarak yaz.'],
 ['Çevresi 16 birim olan bir kare oluştur.',(w,h)=>w===h&&4*w===16,'Karenin dört kenarı eşittir.'],
 ['Alanı 24 birim², çevresi 22 birim olsun.',(w,h)=>w*h===24&&w+h===11,'24’ün çarpan çiftlerinden toplamı 11 olanı ara.'],
 ['Çevre 20 birimken en büyük alanı bul.',(w,h)=>w+h===10&&w*h===25,'Kenarların toplamı 10 olmalı. Uzunlukları birbirine yaklaştır.'],
 ['Alanı 18 birim² olan, çevresi 18 birimden büyük bir dikdörtgen yap.',(w,h)=>w*h===18&&w+h>9,'Aynı alanı daha uzun ve dar bir şekille oluştur.']
]
let level=-1, solved=false, historyRows=[]
function draw(){
 const w=+$('w').value,h=+$('h').value
 const x=40+w*40,y=320-h*40
 for(const [id,attrs] of Object.entries({shape:{width:w*40,height:h*40,y},dot:{cx:x,cy:y},wx:{x:40+20*w},hy:{y:326-20*h}}))
  for(const [key,value] of Object.entries(attrs)) $(id).setAttribute(key,value)
 $('wx').textContent=$('wo').textContent=w
 $('hy').textContent=$('ho').textContent=h
 $('area').textContent=w*h+' birim²'
 $('per').textContent=2*(w+h)+' birim'
 $('af').textContent=w+' × '+h
 $('pf').textContent='2 × ('+w+' + '+h+')'
 if(!solved) $('feedback').textContent=''
}
function mode(n){
 level=n
 solved=false
 const free=n<0
 $('free').setAttribute('aria-pressed',free)
 $('play').setAttribute('aria-pressed',!free)
 $('tag').textContent=free?'SERBEST KEŞİF':'GÖREV '+(n+1)+' / '+tasks.length
 $('title').textContent=free?'Çevre aynı kalırsa alan değişir mi?':tasks[n][0]
 $('history').hidden=!free
 $('tip').textContent=''
 $('hint').textContent=free?'Örnek göster ↗':'İpucu göster ↗'
 $('action').textContent=free?'Ölçüleri tabloya ekle':'Kontrol et'
 $('w').value=free?6:3
 $('h').value=free?4:2
 draw()
}
$('free').onclick=()=>mode(-1)
$('play').onclick=()=>mode(0)
$('hint').onclick=()=>{
 $('tip').textContent=level<0?'6 × 4 ile 7 × 3 ölçülerini tabloya ekle. İki şeklin de çevresi 20 birim.':tasks[level][2]
}
$('action').onclick=()=>{
 const w=+$('w').value,h=+$('h').value
 if(level<0){
  const row=w+' × '+h+'　 Alan '+w*h+'　 Çevre '+2*(w+h)
  historyRows=[row,...historyRows.filter(r=>r!==row)].slice(0,4)
  $('history').replaceChildren(...historyRows.map(r=>{const line=document.createElement('div');line.textContent=r;return line}))
 }else if(solved) mode((level+1)%tasks.length)
 else if(tasks[level][1](w,h)){
  solved=true
  $('feedback').textContent=level===tasks.length-1?'Tebrikler, tüm görevleri tamamladın!':'Doğru! '+w+' × '+h+' ölçüleri hedefi sağlıyor.'
  $('action').textContent=level===tasks.length-1?'Yeniden başla':'Sonraki görev →'
 }else $('feedback').textContent='Henüz olmadı. Ölçüleri hedefle karşılaştırıp tekrar dene.'
}
function move(e){
 const point=new DOMPoint(e.clientX,e.clientY).matrixTransform(board.getScreenCTM().inverse())
 $('w').value=Math.round((point.x-40)/40)
 $('h').value=Math.round((320-point.y)/40)
 draw()
}
board.onpointerdown=e=>{board.setPointerCapture(e.pointerId);move(e)}
board.onpointermove=e=>{if(board.hasPointerCapture(e.pointerId))move(e)}
$('w').oninput=$('h').oninput=draw
mode(-1)
