// Comandos FOR


/* let numero = 6;

for(let i = 1; i < numero; i++){
    console.log(`o número é : ${i}`)
} */


// Atividade tabuada FOR


/* let numeroUsuario = parseInt(prompt(`Digite o número da taboada que deseja fazer:`));
let numero = 10;

for(let i = 1; i <= numero; i++){
    let multiplicacao = numeroUsuario*i
    console.log(`${numeroUsuario} x ${i} = ${multiplicacao}`)
} */


// Comandos ARRAY


/* let aluno = `Wallis`;
let alunos = [`Perim`, `Maria`, `Agatha`, `Felipe`, `Vitor`, `Sarah`]
let idade = [20, 20, 17, 18, 19]

/* console.log(alunos[0]) */

/* for(let i=0; i<alunos.length; i++){
    console.log (alunos[i]);
} */


// Atividade 1


let bomba = parent(prompt(`Qual o tempo que a bomba deve estourar?`));

if(bomba <= 0){
    alert("Valor inválido!!!");
}else{
    for(let i = 0; i < bomba; i++){
        console.log(bomba)
    }
}