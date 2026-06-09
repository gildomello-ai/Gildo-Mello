document.getElementById('lead-form').addEventListener('submit', function(event) {
    // Evita que a página recarregue ao enviar o formulário
    event.preventDefault(); 
    
    // Pega o e-mail digitado
    const emailDigitado = document.getElementById('user-email').value;
    
    // Seleciona o campo de mensagem
    const mensagemFeedback = document.getElementById('form-message');
    
    // Exibe a mensagem de sucesso inteligente e chamativa
    mensagemFeedback.innerText = `Obrigado! O e-mail (${emailDigitado}) foi cadastrado com sucesso. Prepare-se para aprender muito! 🌱`;
    mensagemFeedback.style.display = 'block';
    mensagemFeedback.style.color = '#FBC02D';
}