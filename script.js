// 1. Encontra os elementos no HTML usando seus IDs
const botao = document.getElementById('botaoAmor');
const mensagem = document.getElementById('mensagem');

// 2. Define a função que será chamada quando o botão for clicado
function mostrarDeclaracao() {
    // 3. Altera o estilo CSS para tornar a mensagem visível
    // (o CSS inicial tem 'display: none', e 'block' a torna visível)
    mensagem.style.display = 'block';

    // Opcional: Melhora a experiência do usuário após o clique
    botao.textContent = "Lido! (Ela te ama muito!)"; // Muda o texto
    botao.disabled = true; // Desabilita o botão para manter a mensagem
    botao.style.backgroundColor = '#4caf50'; // Muda a cor para verde
    botao.style.border = '5px solid #388e3c';
}

// 4. Adiciona um "Ouvinte de Eventos" (EventListener) ao botão
// Quando o evento 'click' ocorrer, a função 'mostrarDeclaracao' será executada.
botao.addEventListener('click', mostrarDeclaracao);