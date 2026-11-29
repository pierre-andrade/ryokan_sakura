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
    adicionalET = adicionalE + ", ";
}
if (adicionalE2 != undefined){
    adicionalET += adicionalE2 + ", ";
}
if (adicionalE3 != undefined){
    adicionalET += adicionalE3 + ", ";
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

document.getElementById("pNome").innerHTML = "Nome: " + nome;
document.getElementById("pDataHosp").innerHTML = "Data de hospedagem: " + dataH;
document.getElementById("pEmail").innerHTML = "Email: " + email;
document.getElementById("pTelefone").innerHTML = "Telefone: " + tel;
document.getElementById("pGenero").innerHTML = "Gênero: " + sexo;
document.getElementById("pAdicional").innerHTML = "Adicionais: " + adicionalET;
document.getElementById("pAcomodacao").innerHTML = "Acomodação: " + suiteE;
document.getElementById("pDiaria").innerHTML = "Quantidade de diárias: " + quantDiaria;
document.getElementById("valorTotal").innerHTML = "Valor Total: ¥" + total;
document.getElementById("valorDiaria").innerHTML = "Valor da diária: ¥" + valorDiaria;




let dados = {
    nome: nome,
    email: email,
    telefone: tel,
    data: dataH,
    genero: sexo,
    diaria: quantDiaria,
    acomodacao: suite,
    adicionais: {
        cafe: cafe.checked,
        almoco: almoco.checked,
        jantar: jantar.checked,
        kaiseki: kaiseki.checked
    }
};

localStorage.setItem("dadosReserva", JSON.stringify(dados));
}

let dadosSalvos = JSON.parse(localStorage.getItem("dadosReserva"));

if (dadosSalvos != null) {
    document.getElementById("nome").value = dadosSalvos.nome;
    document.getElementById("email").value = dadosSalvos.email;
    document.getElementById("telefone").value = dadosSalvos.telefone;
    document.getElementById("dataHosp").value = dadosSalvos.data;
    document.getElementById("diaria").value = dadosSalvos.diaria;
    document.getElementById("suite").value = dadosSalvos.acomodacao;

    document.querySelector(
        `input[name="sexo"][value="${dadosSalvos.genero}"]`
    ).checked = true;

    document.getElementById("cafe").checked = dadosSalvos.adicionais.cafe;
    document.getElementById("almoco").checked = dadosSalvos.adicionais.almoco;
    document.getElementById("jantar").checked = dadosSalvos.adicionais.jantar;
    document.getElementById("kaiseki").checked = dadosSalvos.adicionais.kaiseki;
}
