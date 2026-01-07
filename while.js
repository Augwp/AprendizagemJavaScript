// Comandos

/* let totalCompra = 0;
let encerrarCompra = 0;


while (encerrarCompra != 2) {

let precoDoProduto = parseInt(prompt(`Informe o valor do produto:`));

totalCompra += precoDoProduto;

encerrarCompra = parseInt(prompt(`Deseja continuar comprando? \n1- Sim\n2- Não`));

}

alert(`O total da compra: ${totalCompra}`); */

// Atividade 1

/* let contador = 1;
let maiorNumero = 0;

while (contador < 6){

    let numeroUsuario = parseInt(prompt(`Digite o ${contador} número`))

    if(numeroUsuario > maiorNumero){
        maiorNumero = numeroUsuario
    }
    console.log(`numeroUsuario é: ${numeroUsuario} | maior número é: ${maiorNumero}`)

    contador ++;
}

alert(`O maior número digitado foi ${maiorNumero}`); */

// Atividade 2

/* let outraOperacao = 0

while (outraOperacao != 2) {
    let numero1 = parseInt(prompt(`Escreva um número: `));
    let numero2 = parseInt(prompt(`Escreva outro número: `));
    let operacao = parseInt(prompt(`Qual operação deseja fazer?\n1- Multiplicação \n2- Divisão \n3- Soma \n4- Menos `));
    
    switch (operacao) {
    case 1:
        let multiplicacao = numero1*numero2
        alert(`O resultado é ${multiplicacao}`)
        break;
    case 2:
        let divisao = numero1/numero2
        alert(`O resultado é ${divisao}`)
        break;
    case 3:
        let soma = numero1+numero2
        alert(`O resultado é ${soma}`)
        break;
    case 4:
        let menos = numero1-numero2
        alert(`O resultado é ${menos}`)
        break;
    }
    outraOperacao = parseInt(prompt(`Deseja calcular novamente? \n1- Sim\n2- Não`));
} */

// Atividade 3

/* let contador = 5
let patinhos = contador - 1
let total = 5

while (contador != 0) {
    if(contador >= 2){
        alert(`${contador} patinhos foram passear\nAlém das montanhas \nPara brincar \nA mamãe gritou: quá quá quá quá... Mas só ${patinhos} patinhos voltaram de lá `); 
    }else if(contador = 1){
        alert (`${contador} patinho foi passear\nAlém das montanhas \nPara brincar \nA mamãe gritou: quá quá quá quá... Mas só ${patinhos} patinhos voltaram de lá `)       
    }
    
contador --;
patinhos --;
} 
alert(`A mamãe patinha foi procurar\nAlém da montanhas\nNa beira mar\nA mamãe gritou: quá quá quá quá\nE os ${total} patinhos voltaram de lá`) */