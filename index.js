function criarAjax() {
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = mostrarResposta;
    xhttp.open("GET"
        ,
        "dados.txt"
        , true);
    xhttp.send();
}

function mostrarResposta() {
    if (this.readyState == 4 && this.status == 200) {
        document.getElementById("resultado").innerHTML =
            this.responseText;
    }
}