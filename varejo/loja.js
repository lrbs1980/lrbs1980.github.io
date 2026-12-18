const $=id=>document.getElementById(id);
const money=n=>(n/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const products=[['Caderno',1890,3],['Caneta',350,8],['Estojo',2400,2]];
let cart,stock,sales,orders,points;
function reset(){
 cart=[0,0,0];stock=products.map(p=>p[2]);sales=orders=points=0;
 message('Escolha produtos e confira o estoque após cada compra.');render()
}
function message(text,error=false){$('result').textContent=text;$('result').className=error?'error':''}
function total(){return products.reduce((sum,p,i)=>sum+p[1]*cart[i],0)}
products.forEach(([name,price],i)=>{
 const row=document.createElement('div');row.className='product';
 row.innerHTML='<div><b>'+name+'</b><span>'+money(price)+'</span><span id="q'+i+'"></span></div><div class="step"><button aria-label="Remover '+name+'">−</button><output id="n'+i+'"></output><button aria-label="Adicionar '+name+'">+</button></div>';
 row.querySelectorAll('button').forEach((btn,j)=>btn.onclick=()=>{cart[i]+=j?1:-1;render()});$('items').append(row)
});
function render(){
 products.forEach((p,i)=>{
 $('q'+i).textContent='Estoque disponível: '+stock[i];let n=$('n'+i);n.value=cart[i];
 n.previousElementSibling.disabled=cart[i]===0;n.nextElementSibling.disabled=cart[i]>=99
 });
 $('total').textContent=money(total());$('count').textContent=orders;$('sales').textContent=money(sales);$('points').textContent=points;
}
$('buy').onclick=()=>{
 const amount=total(),missing=cart.findIndex((n,i)=>n>stock[i]);
 if(!amount)return message('Adicione pelo menos um produto.',true);
 if(missing!==-1)return message('Pedido recusado. Estoque insuficiente para '+products[missing][0].toLowerCase()+'. Nenhuma alteração foi feita.',true);
 const earned=Math.floor(amount/100);stock=stock.map((n,i)=>n-cart[i]);orders++;sales+=amount;points+=earned;
 message('Pedido confirmado. Você gastou '+money(amount)+' e ganhou '+earned+' pontos. O estoque foi atualizado.');cart.fill(0);render()
};
$('reset').onclick=reset;reset()
