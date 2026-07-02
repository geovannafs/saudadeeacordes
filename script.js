        // 1. Controle de Navegação das Páginas
        function navegar(idPagina) {
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

            document.getElementById(idPagina).classList.add('active');
            event.target.classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // 2. Efeito JS: Aumentar/Diminuir Fonte das Letras
        let tamFonteAtual = 18;
        function mudarFonte(passo) {
            tamFonteAtual += passo;
            if (tamFonteAtual < 14) tamFonteAtual = 14;
            if (tamFonteAtual > 32) tamFonteAtual = 32;

            document.getElementById('texto-musica').style.fontSize = tamFonteAtual + 'px';
            document.getElementById('indicador-fonte').innerText = tamFonteAtual + 'px';
        }

        // 3. Efeito JS: Auto-Scroll para tocar violão
        let intervaloScroll = null;

        function alternarScroll() {
            const botao = document.getElementById('btn-auto-scroll');
            const seletorVelocidade = document.getElementById('velocidade-scroll');

            if (intervaloScroll) {
                clearInterval(intervaloScroll);
                intervaloScroll = null;
                botao.innerHTML = "▶ Iniciar Auto-Scroll";
                botao.classList.remove('scrolling');
            } else {
                const vel = parseInt(seletorVelocidade.value);
                botao.innerHTML = "⏸ Pausar Leitura";
                botao.classList.add('scrolling');

                intervaloScroll = setInterval(() => {
                    window.scrollBy(0, vel);

                    // Para sozinho se chegar no fim da página
                    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 2) {
                        alternarScroll();
                    }
                }, 40);
            }

        function validarForm(event) {
            event.preventDefault();
    
             // Captura os campos
            const nome = document.querySelector('input[type="text"]').value;
            const email = document.querySelector('input[type="email"]').value;
            const mensagem = document.querySelector('textarea').value;

             // Regras de validação
            if (nome.trim().length < 3) {
                alert("O nome precisa ter pelo menos 3 caracteres.");
                return; // Interrompe o envio
            }
    
            if (mensagem.trim() === "") {
                alert("Por favor, escreva uma mensagem antes de enviar.");
                return;
            }

            alert("Carta digital enviada com sucesso!");
            event.target.reset(); // Limpa o formulário após enviar
}
        }