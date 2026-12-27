/* Rascunho: folha para fazer contas com o dedo nas telas de questão e simulado.
   Cada questão tem a sua folha, que fica guardada enquanto o app estiver aberto. */
(function(){
  const app=document.getElementById('app'); if(!app) return;
  const sheets=new Map();
  let key=null, open=false, big=false, erasing=false, cur=null;

  const css=document.createElement('style');
  css.textContent=`
  #rsBtn{position:fixed;right:12px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:15;border:0;border-radius:99px;padding:12px 16px;background:var(--navy);color:#fff;font:600 14px inherit;box-shadow:0 4px 14px rgba(11,31,58,.35)}
  #rs{position:fixed;left:0;right:0;bottom:0;z-index:20;background:#fff;border-top:2px solid var(--navy);display:flex;flex-direction:column;padding-bottom:env(safe-area-inset-bottom)}
  #rsBtn[hidden],#rs[hidden]{display:none}
  #rsBar{display:flex;gap:6px;padding:6px}
  #rsBar button{flex:1;border:1px solid var(--line);background:#fff;border-radius:10px;padding:9px 2px;font-size:13px;color:var(--ink)}
  #rsBar button.on{background:var(--navy);color:#fff}
  #rsArea{flex:1;min-height:0;position:relative;background:repeating-linear-gradient(#fff 0 27px,#dfe6f1 27px 28px)}
  #rsCv{position:absolute;inset:0;width:100%;height:100%;touch-action:none}`;
  document.head.appendChild(css);

  const btn=document.createElement('button'); btn.id='rsBtn'; btn.type='button'; btn.textContent='✏️ Rascunho'; btn.hidden=true;
  const panel=document.createElement('div'); panel.id='rs'; panel.hidden=true;
  panel.innerHTML='<div id="rsBar"><button type="button" data-r="pen" class="on">Lápis</button><button type="button" data-r="erase">Borracha</button><button type="button" data-r="undo">Desfazer</button><button type="button" data-r="clear">Limpar</button><button type="button" data-r="size">Aumentar</button><button type="button" data-r="close">Fechar</button></div><div id="rsArea"><canvas id="rsCv"></canvas></div>';
  document.body.append(btn,panel);
  const cv=panel.querySelector('#rsCv'), ctx=cv.getContext('2d');

  const strokes=()=>{ if(!sheets.has(key)) sheets.set(key,[]); return sheets.get(key); };
  function line(s){
    if(!ctx) return;
    ctx.globalCompositeOperation=s.e?'destination-out':'source-over';
    ctx.strokeStyle='#0B1F3A'; ctx.lineWidth=s.e?26:2.4; ctx.lineCap=ctx.lineJoin='round';
    ctx.beginPath(); ctx.moveTo(s.p[0][0],s.p[0][1]);
    s.p.forEach(p=>ctx.lineTo(p[0],p[1])); ctx.stroke();
  }
  function draw(){
    if(!ctx || panel.hidden) return;
    const r=cv.getBoundingClientRect(), d=window.devicePixelRatio||1;
    cv.width=r.width*d; cv.height=r.height*d; ctx.setTransform(d,0,0,d,0,0);
    strokes().forEach(line);
  }
  function layout(){
    panel.hidden=!open; btn.hidden=open||!key;
    panel.style.height=big?'80vh':'46vh';
    document.body.style.paddingBottom=open?(big?'82vh':'48vh'):'';
    panel.querySelector('[data-r=size]').textContent=big?'Diminuir':'Aumentar';
    draw();
  }
  /* Acompanha a tela: mostra o botão só quando há uma questão aberta. */
  function watch(){
    const on=app.querySelector('[data-a=pick],[data-a=simpick]');
    const b=on && [...app.querySelectorAll('.card p b')].find(x=>/^Questão/.test(x.textContent));
    const k=b?b.parentElement.textContent.replace(/^Questão \d+\.\s*/,''):null;
    if(k===key) return;
    key=k; cur=null; if(!key) open=false;
    layout();
  }
  new MutationObserver(watch).observe(app,{childList:true,subtree:true});

  btn.addEventListener('click',()=>{ open=true; layout(); });
  panel.querySelector('#rsBar').addEventListener('click',e=>{
    const r=e.target.dataset.r; if(!r) return;
    e.stopPropagation();
    if(r==='close'){ open=false; layout(); }
    else if(r==='size'){ big=!big; layout(); }
    else if(r==='undo'){ strokes().pop(); draw(); }
    else if(r==='clear'){ sheets.set(key,[]); draw(); }
    else { erasing=r==='erase'; panel.querySelectorAll('[data-r=pen],[data-r=erase]').forEach(x=>x.classList.toggle('on',x.dataset.r===r)); }
  });
  const at=e=>{ const r=cv.getBoundingClientRect(); return [e.clientX-r.left,e.clientY-r.top]; };
  cv.addEventListener('pointerdown',e=>{
    e.preventDefault(); try{ cv.setPointerCapture(e.pointerId); }catch(x){}
    const p=at(e); cur={e:erasing,p:[p,[p[0]+.1,p[1]]]}; strokes().push(cur); line(cur);
  });
  cv.addEventListener('pointermove',e=>{ if(!cur) return; const p=at(e), last=cur.p[cur.p.length-1]; cur.p.push(p); line({e:cur.e,p:[last,p]}); });
  ['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,()=>{ cur=null; }));
  window.addEventListener('resize',draw);
  watch();
})();
