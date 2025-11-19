let escolhaUsuario = parseInt(prompt("Selecione a opção desejada:\n1 - Frutas\n2 - Doces\n3 - Bebidas"));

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
        alert("Digite um número entre 1 a 3.")
};