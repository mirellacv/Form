function validarFormulario() {
    var nome = document.getElementById("nome").value;
    var idade = document.getElementById("idade").value;
    var telefone = document.getElementById("telefone").value;
    var email = document.getElementById("email").value;

    if (nome == "" || idade == "" || telefone == "" || email == "") {
        alert("Preencha todos os campos");
    } else {
        alert("Formulário enviado com sucesso!");
    }
}