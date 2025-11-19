let valor_produto = parseFloat(prompt("Qual o valor do produto?"));
let quantidade = parseFloat(prompt("Qual a quantia que deseja comprar?"));
let quantidade_com_desconto = ((-quantidade*5/100)+valor_produto)*quantidade;
let quantidade_sem_desconto = valor_produto*quantidade;

if(quantidade>6){
    quantidade_com_desconto;
    console.log(quantidade_com_desconto);
}else{
    quantidade_sem_desconto;
    console.log(quantidade_sem_desconto);
}

let forma_pagamento = prompt("Como deseja pagar?\n1- À prazo\n2- À vista");
let avista_desconto = ((-quantidade_com_desconto*3/100)+quantidade_com_desconto);

switch(forma_pagamento){
    case 1:
        let aprazo = parseInt(prompt("Quantas vezes você deseja parcelar?"))
        
    case 2:
        console.log(`O valor da sua compra à vista é ${avista_desconto}`);
    break;
}