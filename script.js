document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formulario-contato");
    const msgSucesso = document.getElementById("mensagem-sucesso");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();
        const validaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!nome || !email || !mensagem) {
            alert("Atenção: Todos os campos devem ser preenchidos.");
            return;
        }

        if (!validaEmail.test(email)) {
            alert("Atenção: Insira um endereço de e-mail válido.");
            return;
        }

        form.reset();
        msgSucesso.classList.remove("oculto");

        setTimeout(() => {
            msgSucesso.classList.add("oculto");
        }, 4000);
    });
});