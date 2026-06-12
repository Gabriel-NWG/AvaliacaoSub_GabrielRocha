document.addEventListener("DOMContentLoaded", function() {
    const btnExibir = document.getElementById('btnExibir');
    const btnConfirmar = document.getElementById('btnConfirmar');
    const formulario = document.getElementById('formContato');
    const sessaoConfirmacao = document.getElementById('confirmacaoDados');

    // Evento de clique para o botão "Exibir Dados"
    btnExibir.addEventListener('click', function() {
        // Validação HTML5 Nativa: Verifica se os campos "required" estão preenchidos
        if (!formulario.checkValidity()) {
            formulario.reportValidity(); // Mostra os alertas padrão do navegador
            return;
        }

        // Captura os dados inseridos
        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        const telefone = document.getElementById('telefone').value;
        const data = document.getElementById('dataNascimento').value;
        const conheceu = document.getElementById('conheceu').value;
        const mensagem = document.getElementById('mensagem').value;

        // Injeta os dados na tela de confirmação
        document.getElementById('confNome').textContent = nome;
        document.getElementById('confEmail').textContent = email;
        document.getElementById('confTelefone').textContent = telefone || "Não informado";
        document.getElementById('confData').textContent = data || "Não informado";
        document.getElementById('confConheceu').textContent = conheceu || "Não informado";
        document.getElementById('confMensagem').textContent = mensagem || "Sem mensagem";

        // Exibe a área de confirmação
        sessaoConfirmacao.style.display = 'block';
        
        // Opcional: Rola a página para baixo para o usuário ver a confirmação
        sessaoConfirmacao.scrollIntoView({ behavior: "smooth" });
    });

    // Evento final de envio
    btnConfirmar.addEventListener('click', function() {
        alert('Dados confirmados! Formulário enviado com sucesso para a guilda.');
        formulario.submit(); // Realiza o POST ou GET final do formulário
    });
});