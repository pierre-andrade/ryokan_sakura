let tel = document.getElementById("telefone");

Inputmask("(99) 99999-9999").mask(tel);


function mostrar(event) {

    event.preventDefault();

let nome = document.getElementById("nome").value;

let dataH = document.getElementById("dataHosp").value;

let email = document.getElementById("email").value;

let tel = document.getElementById("telefone").value;

let sexo = document.querySelector('input[name="sexo"]:checked').value;

let quantDiaria = Number(document.getElementById("diaria").value);

let adicional = 0;

let cafe = document.getElementById("cafe");

let adicionalE;
let adicionalE2;
let adicionalE3;
let adicionalE4;
let adicionalET = "";

if (cafe.checked) {
    adicional += parseFloat(cafe.value);
    adicionalE = "Café";
    }
    
    let almoco = document.getElementById("almoco");
    
if (almoco.checked) {
    adicional += parseFloat(almoco.value);
    adicionalE2 = "almoço";
    if (adicionalE == undefined) {
        adicionalE2 = "Almoço";
    }
}
    
let jantar = document.getElementById("jantar");
    
if (jantar.checked) {
    adicional += parseFloat(jantar.value);
    adicionalE3 = "jantar";
    if (adicionalE == undefined && adicionalE2 == undefined) {
        adicionalE3 = "Jantar";
    }
}

let kaiseki = document.getElementById("kaiseki");

if (kaiseki.checked) {
    adicional += parseFloat(kaiseki.value);
    adicionalE4 = "kaiseki"
    if (adicionalE == undefined && adicionalE2 == undefined && adicionalE3 == undefined) {
        adicionalE4 = "Kaiseki";
    }
}

if (adicionalE != undefined){
    adicionalET = adicionalE + " ";
}
if (adicionalE2 != undefined){
    adicionalET += adicionalE2 + " ";
}
if (adicionalE3 != undefined){
    adicionalET += adicionalE3 + " ";
}
if (adicionalE4 != undefined){
    adicionalET += adicionalE4;
}

let suite = parseFloat(document.getElementById("suite").value);

let suiteE;

if (suite == 12000){
    suiteE = "Quarto Yasuragi";
} else if (suite == 35000) {
    suiteE = "Quarto Kazumi";
} else {
    suiteE = "Suite Sakura";
}

let total = suite*quantDiaria + adicional;

let valorDiaria = total/quantDiaria;

document.getElementById("nomeO").value = nome;
document.getElementById("emailO").value = email;
document.getElementById("telefoneO").value = tel;
document.getElementById("dataHospO").value = dataH;
document.getElementById("generoO").value = sexo;
document.getElementById("adicionalO").value = adicionalET;
document.getElementById("acomodacaoO").value =  suiteE;
document.getElementById("diariaO").value = quantDiaria;
document.getElementById("valorTotalO").value = "¥" + total;
document.getElementById("valorDiariaO").value = "¥" + valorDiaria.toFixed(2).replace(".", ",");

document.getElementById("caixaExibe").style.display = "block";

}
