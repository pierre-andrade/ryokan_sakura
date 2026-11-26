function mostrar() {

    let = nome = getElementById("nome").value;

    let = dataH = getElementById("dataHosp").value;

    let email = getElementById("email").value;

    let tel = getElementById("telefone").value;

    let rg = getElementById("rg").value;

    let cpf = getElementById("cpf").value;

    let sexo = document.querySelector('input[name"sexo"]:checked').value;

    let = adicional = 0;

    let cafe = getElementById("cafe").value;

    if (cafe.checked) {
        adicional += cafe;
    }

    let almoco = getElementById("almoco").value;

    if (almoco.checked) {
        adicional += almoco;
    }

    let jantar = getElementById("jantar").value;

    if (jantar.checked) {
        adicional += cafe;
    }

    let suite = getElementById("select").value;

    let total = adicional + suite;

    document.getElementById(pNome).innerHTML = "Nome: " + nome;
    document.getElementById(pDataNasc).innerHTML = "Data de hospedagem: " + dataH;
    document.getElementById(pEmail).innerHTML = "Email: " + email;
    document.getElementById(pCpf).innerHTML = "CPF: " + cpf;
    document.getElementById(pRg).innerHTML = "RG: " + rg;
    document.getElementById(pGenero).innerHTML = "Gênero: " + sexo;
    document.getElementById(valorTotal).innerHTML = "Valor Total: " + total;
}

