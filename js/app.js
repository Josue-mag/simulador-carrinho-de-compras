let novoTotal = 0; 
limpar();

function adicionar() {
let nomeProduto = document.getElementById('produto').value;
let produto = nomeProduto.split('-') [0];
let valor = nomeProduto.split('R$') [1];
let quantidade = document.getElementById('quantidade').value;

let preco = quantidade * valor; 

let carrinho = document.getElementById('lista-produtos');
carrinho.innerHTML = carrinho.innerHTML + `<section class="carrinho__produtos__produto"> <span class="texto-azul">${quantidade}x</span> ${produto} <span class="texto-azul">R$ ${preco}</span> </section>`;

novoTotal = novoTotal + preco;

let total = document.getElementById('valor-total');
total.textContent =  `R$ ${novoTotal}`;
document.getElementById('quantidade').value = 0;
}


function limpar (){
 novoTotal = 0; 
 document.getElementById('lista-produtos').innerHTML = '';
 document.getElementById('valor-total').textContent =" R$ 0" 
}