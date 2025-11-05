function entrar() {
    alert("Botão funcionando!");
    
    var usuarioEmail = document.getElementById('usuarioEmail').value;
    var senha = document.getElementById('senha').value;

    alert("Usuário: " + usuarioEmail + " | Senha: " + senha);

    if((usuarioEmail === "senai" || usuarioEmail === "senai@senai.com") && senha === "Senai123") {
        alert("LOGIN CORRETO!");
        window.location.href = 'page.html';
    } else {
        alert("Login ERRADO!");
    }
}