let valor_mesada = parseInt(prompt("Qual o valor da sua mesada?"));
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
}