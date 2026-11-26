function mostrar(event) {

    event.preventDefault();

let nome = document.getElementById("nome").value;

let dataH = document.getElementById("dataHosp").value;

let email = document.getElementById("email").value;

let tel = document.getElementById("telefone").value;

let rg = document.getElementById("rg").value;

let cpf = document.getElementById("cpf").value;

let sexo = document.querySelector('input[name="genero"]:checked').value;

let adicional = 0;

let cafe = document.getElementById("cafe");

if (cafe.checked) {
adicional += parseFloat(cafe.value);
}

let almoco = document.getElementById("almoco");

if (almoco.checked) {
adicional += parseFloat(almoco.value);
}

let jantar = document.getElementById("jantar");

if (jantar.checked) {
adicional += parseFloat(jantar.value);
}

let suite = parseFloat(document.getElementById("select").value);

let total = adicional + suite;

document.getElementById("pNome").innerHTML = "Nome: " + nome;
document.getElementById("pDataNasc").innerHTML = "Data de hospedagem: " + dataH;
document.getElementById("pEmail").innerHTML = "Email: " + email;
document.getElementById("pTelefone").innerHTML = "Telefone: " + tel;
document.getElementById("pCpf").innerHTML = "CPF: " + cpf;
document.getElementById("pRg").innerHTML = "RG: " + rg;
document.getElementById("pGenero").innerHTML = "Gênero: " + sexo;
document.getElementById("valorTotal").innerHTML = "Valor Total: ¥" + total;
}

