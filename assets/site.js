(()=>{
  const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#main-nav');
  if(toggle&&nav){
    toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
    nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));
    document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}});
  }
  let size=18;
  document.querySelectorAll('[data-font]').forEach(button=>button.addEventListener('click',()=>{
    size=Math.max(16,Math.min(24,size+(button.dataset.font==='up'?1:-1)));
    document.documentElement.style.setProperty('--body-size',size+'px');
  }));
  const input=document.querySelector('#site-search'),results=document.querySelector('#search-results');
  if(input&&results){
    const index=window.FITO_SEARCH_INDEX||[];
    input.addEventListener('input',()=>{
      const query=input.value.trim().toLocaleLowerCase('ru');results.replaceChildren();if(query.length<2)return;
      const found=index.filter(item=>(item.title+' '+item.text).toLocaleLowerCase('ru').includes(query)).slice(0,8);
      if(!found.length){results.textContent='По этому запросу ничего не найдено.';return;}
      found.forEach(item=>{const link=document.createElement('a');link.className='search-result';link.href=item.url;link.textContent=item.title;results.appendChild(link);});
    });
  }
})();
