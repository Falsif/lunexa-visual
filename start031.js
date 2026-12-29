(()=>{
 if(document.getElementById('lunexa-quick'))return;
 const b=document.createElement('button');
 b.type='button'; b.id='lunexa-quick';
 b.style.cssText='all:initial;position:fixed;right:10px;bottom:calc(94px + env(safe-area-inset-bottom,0px));z-index:2147483500;display:block;background:#211821;color:#ffdea6;font:600 15px system-ui;border:1px solid #bc9064;border-radius:22px;padding:0 15px;line-height:42px;cursor:pointer;box-shadow:0 4px 16px #0006';
 b.textContent='☾ Lunexa …';
 document.body.append(b);
 let error='',ready=false;
 function fail(e){
   error=String(e?.message||e).slice(0,240);
   console.error('Lunexa 0.3.1',e);
   b.textContent='⚠ Lunexa';
   b.onclick=()=>alert('Lunexa 0.3.1\n'+error);
 }
 b.onclick=()=>alert('Lunexa 0.3.1 загружается…');
 const run=async()=>{
   try {
     const api=await import('./story031.js');
     for(let i=0;i<100&&!globalThis.SillyTavern?.getContext;i++)await new Promise(r=>setTimeout(r,200));
     if(!globalThis.SillyTavern?.getContext)throw Error('Интерфейс SillyTavern не загрузился за 20 секунд. Обнови вкладку.');
     api.mount();
     b.onclick=async()=>{try{await api.launch()}catch(e){fail(e);b.click()}};
     ready=true;
     b.textContent='☾ Lunexa';
     const pref='lunexa.hideQuick.031';
     try{if(localStorage.getItem(pref)==='1'&&document.getElementById('lunexa-launch'))b.style.display='none'}catch{}
     const attach=()=>{
       api.mount();
       const launch=document.getElementById('lunexa-launch');
       if(!launch||document.getElementById('lunexa-toggle'))return;
       const t=document.createElement('button');
       t.type='button';t.className='menu_button';t.id='lunexa-toggle';
       t.style.cssText='width:100%;max-width:100%;min-height:40px;white-space:normal';
       const label=()=>t.textContent=(b.style.display==='none'?'Показать':'Скрыть')+' кнопку Lunexa поверх чата';
       t.onclick=()=>{b.style.display=b.style.display==='none'?'block':'none';label();try{localStorage.setItem(pref,b.style.display==='none'?'1':'0')}catch{}};
       label();launch.after(t);
     };
     attach();
     const c=globalThis.SillyTavern.getContext(),ev=(c.eventTypes||c.event_types)?.APP_READY;
     if(ev)c.eventSource?.on(ev,()=>setTimeout(attach,0));
     setTimeout(attach,3500);
   }catch(e){fail(e)}
 };
 setTimeout(()=>{if(!ready&&!error)b.textContent='☾ Загрузка…'},6000);
 void run();
})();
