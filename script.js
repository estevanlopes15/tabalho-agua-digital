function calcular(){
let p=+pessoas.value,b=+banhos.value,t=+tempo.value,d=+descargas.value,l=+lavagens.value,c=+carro.value,ca=+calcada.value;
let dia=((b*t*12)+(d*6)+((l*150)/7)+(c/30)+(ca/30))*p;
let mes=dia*30;
let nivel=dia<200?"🟢 Baixo":dia<500?"🟡 Moderado":"🔴 Alto";
resultado.style.display="block";
resultado.innerHTML=`<h3>Resultado</h3><p><b>Consumo diário:</b> ${Math.round(dia)} litros</p><p><b>Consumo mensal:</b> ${Math.round(mes)} litros</p><p><b>${nivel}</b></p>`;
}