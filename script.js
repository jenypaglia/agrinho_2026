function mostrarMensagem() {
    alert(
        "A sustentabilidade agrícola é fundamental para garantir alimentos, preservar recursos naturais e fortalecer o futuro das próximas gerações."
    );
}

let votos = 0;

function votar() {
    votos++;

    document.getElementById("resultado").innerHTML =
        "Obrigado pela sua participação! Total de apoiadores da agricultura sustentável: " + votos;
}