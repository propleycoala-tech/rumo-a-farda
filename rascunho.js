/* Rascunho: folha para fazer contas (teclado ou dedo) nas telas de questão e simulado.
   Cada questão tem a sua folha, que fica guardada enquanto o app estiver aberto. */
(function(){
  const app=document.getElementById('app'); if(!app) return;
  const sheets=new Map();
  let key=null, open=false, big=false, tool='text', cur=null, edit=null, drag=null;
  const past=new Map();
  const FONT='20px ui-monospace, Menlo, Consolas, monospace';

  const css=document.createElement('style');
  css.textContent=`
  #rsBtn{position:fixed;right:12px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:15;border:0;border-radius:99px;padding:12px 16px;background:var(--navy);color:#fff;font:600 14px inherit;box-shadow:0 4px 14px rgba(11,31,58,.35)}
  #rs{position:fixed;left:0;right:0;bottom:0;z-index:20;background:#fff;border-top:2px solid var(--navy);display:flex;flex-direction:column;padding-bottom:env(safe-area-inset-bottom)}
  #rsBtn[hidden],#rs[hidden]{display:none}
  #rsBar{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:6px}
  #rsBar button{border:1px solid var(--line);background:#fff;border-radius:10px;padding:8px 2px;font-size:13px;color:var(--ink)}
  #rsType{display:flex;gap:4px;padding:0 6px 6px}
  #rsType[hidden]{display:none}
  #rsIn{flex:1;min-width:0;border:2px solid var(--navy);border-radius:10px;padding:8px;font-size:16px;margin:0}
  #rsType button{border:1px solid var(--line);background:#fff;border-radius:10px;min-width:36px;font-size:17px;color:var(--ink)}
  #rsType button[data-r=ok]{background:var(--navy);color:#fff;font-size:13px}
  #rsBar button.on{background:var(--navy);color:#fff}
  #rsArea{flex:1;min-height:0;position:relative;background:repeating-linear-gradient(#fff 0 27px,#dfe6f1 27px 28px)}
  #rsCv{position:absolute;inset:0;width:100%;height:100%;touch-action:none}`;
  document.head.appendChild(css);

  const btn=document.createElement('button'); btn.id='rsBtn'; btn.type='button'; btn.textContent='✏️ Rascunho'; btn.hidden=true;
  const panel=document.createElement('div'); panel.id='rs'; panel.hidden=true;
  panel.innerHTML='<div id="rsBar"><button type="button" data-r="text" class="on">⌨️ Texto</button><button type="button" data-r="pen">Lápis</button><button type="button" data-r="erase">Borracha</button><button type="button" data-r="undo">Desfazer</button><button type="button" data-r="clear">Limpar</button><button type="button" data-r="size">Aumentar</button><button type="button" data-r="close">Fechar</button></div>'
    +'<div id="rsType" hidden><input id="rsIn" type="text" autocomplete="off" autocapitalize="off" enterkeyhint="next" placeholder="Digite aqui"><button type="button" data-s="×">×</button><button type="button" data-s="÷">÷</button><button type="button" data-s="√">√</button><button type="button" data-s="²">²</button><button type="button" data-r="ok">OK</button></div>'
    +'<div id="rsArea"><canvas id="rsCv"></canvas></div>';
  document.body.append(btn,panel);
  const cv=panel.querySelector('#rsCv'), ctx=cv.getContext('2d');
  const inp=panel.querySelector('#rsIn'), typeBar=panel.querySelector('#rsType');

  const items=()=>{ if(!sheets.has(key)) sheets.set(key,[]); return sheets.get(key); };
  const remember=()=>{ if(!past.has(key)) past.set(key,[]); const h=past.get(key); h.push(JSON.stringify(items())); if(h.length>60) h.shift(); };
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
    items().filter(i=>i.p).forEach(line);
    ctx.globalCompositeOperation='source-over'; ctx.font=FONT; ctx.textBaseline='middle'; ctx.fillStyle='#0B1F3A';
    items().filter(i=>!i.p).forEach(i=>{
      ctx.fillText(i.v,i.x,i.y);
      if(i===edit) ctx.fillRect(i.x+ctx.measureText(i.v).width+1,i.y-11,2,22);
    });
  }
  /* Texto sob o dedo (área de toque um pouco maior que as letras). */
  function hit(p){
    ctx.font=FONT;
    return [...items()].reverse().find(i=>!i.p && p[0]>=i.x-10 && p[0]<=i.x+Math.max(30,ctx.measureText(i.v).width)+10 && Math.abs(p[1]-i.y)<=18);
  }
  function commit(){
    if(!edit) return;
    if(!edit.v.trim()) { const l=items(), n=l.indexOf(edit); if(n>=0) l.splice(n,1); }
    edit=null; typeBar.hidden=true; inp.blur(); draw();
  }
  function write(item){
    edit=item; typeBar.hidden=false; inp.value=item.v; fit(); draw(); inp.focus({preventScroll:true});
  }
  /* Mantém a folha acima do teclado do celular. */
  function fit(){
    const vv=window.visualViewport;
    const gap=vv?Math.max(0,window.innerHeight-vv.height-vv.offsetTop):0;
    panel.style.bottom=gap+'px';
    panel.style.height=gap>80?Math.round(vv.height*(big?0.92:0.7))+'px':(big?'80vh':'50vh');
    draw();
  }
  function layout(){
    panel.hidden=!open; btn.hidden=open||!key;
    document.body.style.paddingBottom=open?(big?'82vh':'52vh'):'';
    panel.querySelector('[data-r=size]').textContent=big?'Diminuir':'Aumentar';
    fit();
  }
  /* Acompanha a tela: mostra o botão só quando há uma questão aberta. */
  function watch(){
    const on=app.querySelector('[data-a=pick],[data-a=simpick]');
    const b=on && [...app.querySelectorAll('.card p b')].find(x=>/^Questão/.test(x.textContent));
    const k=b?b.parentElement.textContent.replace(/^Questão \d+\.\s*/,''):null;
    if(k===key) return;
    commit(); key=k; cur=null; drag=null; if(!key) open=false;
    layout();
  }
  new MutationObserver(watch).observe(app,{childList:true,subtree:true});

  btn.addEventListener('click',()=>{ open=true; layout(); });
  panel.addEventListener('pointerdown',e=>{ if(e.target.closest('#rsType button')) e.preventDefault(); }); // não fecha o teclado
  panel.addEventListener('click',e=>{
    e.stopPropagation();
    const sym=e.target.dataset.s, r=e.target.dataset.r;
    if(sym && edit){
      const a=inp.selectionStart??inp.value.length, z=inp.selectionEnd??a;
      inp.value=inp.value.slice(0,a)+sym+inp.value.slice(z); inp.setSelectionRange(a+1,a+1); edit.v=inp.value; inp.focus(); draw(); return;
    }
    if(!r) return;
    if(r==='ok') return commit();
    commit();
    if(r==='close'){ open=false; layout(); }
    else if(r==='size'){ big=!big; layout(); }
    else if(r==='undo'){ const h=past.get(key); if(h&&h.length){ sheets.set(key,JSON.parse(h.pop())); draw(); } }
    else if(r==='clear'){ remember(); sheets.set(key,[]); draw(); }
    else { tool=r; panel.querySelectorAll('[data-r=text],[data-r=pen],[data-r=erase]').forEach(x=>x.classList.toggle('on',x.dataset.r===r)); }
  });
  inp.addEventListener('input',()=>{ if(edit){ edit.v=inp.value; draw(); } });
  /* Enter confirma e já abre a linha de baixo. */
  inp.addEventListener('keydown',e=>{
    if(e.key!=='Enter' || !edit) return;
    e.preventDefault(); const {x,y}=edit;
    if(!edit.v.trim()) return commit();
    edit=null; remember(); const n={x,y:y+28,v:''}; items().push(n); write(n);
    const h=cv.getBoundingClientRect().height; if(n.y>h-10 && !big){ big=true; layout(); }
  });
  const at=e=>{ const r=cv.getBoundingClientRect(); return [e.clientX-r.left,e.clientY-r.top]; };
  cv.addEventListener('pointerdown',e=>{
    e.preventDefault(); try{ cv.setPointerCapture(e.pointerId); }catch(x){}
    const p=at(e);
    if(tool==='text'){ drag={from:p,item:hit(p),moved:false}; if(drag.item) drag.at=[drag.item.x,drag.item.y]; return; }
    commit(); remember();
    if(tool==='erase'){ const t=hit(p); if(t) items().splice(items().indexOf(t),1); }
    cur={e:tool==='erase',p:[p,[p[0]+.1,p[1]]]}; items().push(cur); draw();
  });
  cv.addEventListener('pointermove',e=>{
    const p=at(e);
    if(drag){
      const dx=p[0]-drag.from[0], dy=p[1]-drag.from[1];
      if(!drag.moved && Math.hypot(dx,dy)>8){ drag.moved=true; if(drag.item) remember(); }
      if(drag.moved && drag.item){ drag.item.x=drag.at[0]+dx; drag.item.y=drag.at[1]+dy; draw(); }
      return;
    }
    if(!cur) return;
    const last=cur.p[cur.p.length-1]; cur.p.push(p); line({e:cur.e,p:[last,p]});
  });
  cv.addEventListener('pointerup',()=>{
    cur=null;
    const d=drag; drag=null;
    if(!d || d.moved) return;
    if(d.item && d.item===edit) return inp.focus({preventScroll:true});
    commit(); remember();
    if(d.item) return write(d.item);
    const n={x:Math.min(d.from[0],cv.getBoundingClientRect().width-60),y:d.from[1],v:''}; items().push(n); write(n);
  });
  cv.addEventListener('pointercancel',()=>{ cur=null; drag=null; });
  if(window.visualViewport) ['resize','scroll'].forEach(n=>window.visualViewport.addEventListener(n,()=>{ if(open) fit(); }));
  window.addEventListener('resize',draw);
  watch();
})();
