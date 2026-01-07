// Comandos

/* let escolhaUsuario = parseInt(prompt("Selecione a opção desejada:\n1 - Frutas\n2 - Doces\n3 - Bebidas"));

switch(escolhaUsuario){
    case 1:
        console.log("Temos: Banana, Maçã e Morango");
    break;
    case 2:
        console.log("Temos: Brigadeiro, Chocolate e Balinha");  
    break;
    case 3:
        console.log("Temos: Coca, Energético e suco");  
    break;
    default:
        alert("Digite um número entre 1 a 3.") */
};

// Atividade 1

/* let valor_mesada = parseInt(prompt("Qual o valor da sua mesada?"));
let opções = parseInt(prompt("O que você deseja?\n1- Comprar\n2- Apenas olhar"));

switch(opções){
    case 1:
        let valor_da_compra = parseInt(prompt("Qual o valor da sua compra?"));
        if(valor_da_compra < valor_mesada){
            console.log("Compra efetuada com sucesso!");
        }else{
            console.log("Saldo insuficiente");
        };
    break;
    case 2:
        console.log("Fique a vontade!");
    break;
    default:
        alert("Opção inválida");    
} */

// Atividade 2

/* let valor_produto = parseFloat(prompt(`Qual o valor do produto?`));
let quantidade = parseFloat(prompt(`Qual a quantia que deseja comprar?`));
let quantidade_com_desconto = ((-quantidade*5/100)+valor_produto)*quantidade;
let quantidade_sem_desconto = valor_produto*quantidade;
let valorFinal = quantidade_sem_desconto;

if(quantidade >6){
    valorFinal = quantidade_com_desconto;
}

let forma_pagamento = parseInt(prompt(`Como deseja pagar?\n1- À prazo\n2- À vista`));
let avista_desconto = ((-valorFinal*3/100)+valorFinal);

switch(forma_pagamento){
    case 1:
        let aprazo = parseInt(prompt(`Quantas vezes você deseja parcelar?`));
        let parcelado = (valorFinal/aprazo);
        alert(`O valor total da compra é ${valorFinal} reais, já sua parcela ficou para pagar em ${aprazo} vezes, assim ficando ${parcelado.toFixed(2)} por mês`);
    break;
    case 2:
        alert(`O valor da sua compra à vista é ${avista_desconto.toFixed(2)}`);
    break;
} */

//Atividade 3

/* let saldo = parseInt(prompt(`Quanto de saldo tem sua conta bancária?`));
let opções1 = parseInt(prompt(`1- Saque\n2- Depósito\n3- Transferências`));

switch(opções1){
    case 1:
        let saque = parseInt(prompt(`Quanto deseja sacar?`));
        if(saque<=saldo){
            alert(`Saque efetuado com sucesso, seu saldo agora é ${saldo-saque}!`);
        }else{
            alert(`Saldo insuficiente!`);
        }
    break;
    case 2:
        let deposito = parseInt(prompt(`Quanto deseja depositar?`));
        alert(`O valor do seu saldo agora é ${deposito+saldo}!`);
    break;
    case 3:
        let opções2 = parseInt(prompt(`1- PIX\n2- TED`));

        switch(opções2){
            case 1:
                let transferencia1 = parseInt(prompt(`Qual o valor da transferência?`));
                if(transferencia1<=saldo){
            alert(`Transferência via pix efetuada com sucesso, seu saldo agora é ${(saldo-transferencia1).toFixed(2)}!`);
        }else{
            alert(`Saldo insuficiente!`);
        }
        break;
            case 2:
                let transferencia2 = parseInt(prompt(`Qual o valor da transferência?`));
                let TED = transferencia2 + 9.80
                if(TED<=saldo){
            alert(`Transferência via TED efetuada com sucesso, seu saldo agora é R$ ${(saldo-TED).toFixed(2)}!`);
        }else{
            alert(`Saldo insuficiente!`);
        }
        break;
    }
    break;
} */