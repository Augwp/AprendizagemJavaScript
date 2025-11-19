let maçãs_compradas = parseFloat(prompt(`Digite a quantidade de maçãs compradas.`));
let maçãs_sem_promo = maçãs_compradas * 0.30;
let maçãs_com_promo = maçãs_compradas * 0.25;

if(maçãs_compradas<12){
    console.log(`Ao comprar ${maçãs_compradas} maçãs, o valor fica R$ ${maçãs_sem_promo} reais. `);
}else{
    console.log(`Ao comprar ${maçãs_compradas} maçãs, o valor fica R$ ${maçãs_com_promo} reais. `);
}   