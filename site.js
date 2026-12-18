const filters=document.querySelectorAll('[data-show]');
filters.forEach(b=>b.addEventListener('click',()=>{
 for(const option of filters) option.setAttribute('aria-pressed',String(option===b));
 for(const item of document.querySelectorAll('[data-kind]')) item.hidden=b.dataset.show!=='all'&&item.dataset.kind!==b.dataset.show;
}));
