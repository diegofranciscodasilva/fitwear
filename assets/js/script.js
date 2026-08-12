// Aguarda o carregamento completo do DOM antes de executar qualquer script
document.addEventListener('DOMContentLoaded', () => {

    /* ===================== ALTERNÂNCIA DE TEMA ===================== */

    // Seleciona o elemento raiz do documento para aplicar o atributo de tema
    const root = document.documentElement;
    // Seleciona o botão responsável por alternar entre os temas claro e escuro
    const themeToggleBtn = document.getElementById('theme-toggle');
    // Define a chave usada para salvar a preferência de tema no localStorage
    const THEME_KEY = 'fitwear-theme';

    // Função que aplica o tema recebido como parâmetro ao elemento raiz
    function applyTheme(theme) {
        // Define o atributo data-theme no elemento html, ativando as variáveis CSS correspondentes
        root.setAttribute('data-theme', theme);
        // Atualiza o aria-pressed do botão para refletir o estado atual, útil para leitores de tela
        if (themeToggleBtn) themeToggleBtn.setAttribute('aria-pressed', String(theme === 'dark'));
        // Salva a preferência escolhida no localStorage para persistência entre visitas
        localStorage.setItem(THEME_KEY, theme);
    }

    // Recupera o tema salvo anteriormente no localStorage, se existir
    const savedTheme = localStorage.getItem(THEME_KEY);
    // Define o tema inicial: usa o salvo, ou o escuro como padrão do projeto
    const initialTheme = savedTheme || 'dark';
    // Aplica o tema inicial assim que a página carrega
    applyTheme(initialTheme);

    // Verifica se o botão de alternância de tema existe na página atual
    if (themeToggleBtn) {
        // Adiciona um listener de clique no botão de alternância de tema
        themeToggleBtn.addEventListener('click', () => {
            // Verifica qual é o tema atualmente aplicado ao documento
            const currentTheme = root.getAttribute('data-theme');
            // Alterna para o tema oposto ao que está ativo
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            // Aplica o novo tema selecionado
            applyTheme(newTheme);
        });
    }

    /* ===================== MENU MOBILE ===================== */

    // Seleciona o botão hambúrguer que abre o menu mobile
    const hamburgerBtn = document.getElementById('hamburger-btn');
    // Seleciona o elemento de navegação mobile (menu lateral)
    const mobileMenu = document.getElementById('mobile-menu');
    // Seleciona a camada escura de sobreposição atrás do menu
    const overlay = document.getElementById('overlay');
    // Seleciona o botão de fechar dentro do menu mobile
    const closeMenuBtn = document.getElementById('close-menu-btn');

    // Verifica se todos os elementos necessários para o menu mobile existem na página
    if (hamburgerBtn && mobileMenu && overlay && closeMenuBtn) {

        // Seleciona todos os links dentro do menu mobile para fechar ao clicar
        const mobileMenuLinks = mobileMenu.querySelectorAll('a');

        // Função responsável por abrir o menu mobile
        function openMobileMenu() {
            // Adiciona a classe que exibe o menu na tela via CSS
            mobileMenu.classList.add('is-open');
            // Exibe a camada de sobreposição escura
            overlay.classList.add('is-visible');
            // Atualiza o aria-expanded do botão hambúrguer para acessibilidade
            hamburgerBtn.setAttribute('aria-expanded', 'true');
            // Bloqueia o scroll do body enquanto o menu está aberto
            document.body.style.overflow = 'hidden';
        }

        // Função responsável por fechar o menu mobile
        function closeMobileMenu() {
            // Remove a classe que exibe o menu, escondendo-o novamente
            mobileMenu.classList.remove('is-open');
            // Esconde a camada de sobreposição escura
            overlay.classList.remove('is-visible');
            // Atualiza o aria-expanded do botão hambúrguer
            hamburgerBtn.setAttribute('aria-expanded', 'false');
            // Libera o scroll do body para o estado normal
            document.body.style.overflow = '';
        }

        // Abre o menu ao clicar no botão hambúrguer
        hamburgerBtn.addEventListener('click', openMobileMenu);
        // Fecha o menu ao clicar no botão de fechar interno
        closeMenuBtn.addEventListener('click', closeMobileMenu);
        // Fecha o menu ao clicar na camada de sobreposição (fora do menu)
        overlay.addEventListener('click', closeMobileMenu);
        // Fecha o menu automaticamente ao clicar em qualquer link de navegação
        mobileMenuLinks.forEach((link) => link.addEventListener('click', closeMobileMenu));
    }

    /* ===================== BOTÃO VOLTAR AO TOPO ===================== */

    // Seleciona o botão flutuante de voltar ao topo
    const scrollTopBtn = document.getElementById('scroll-top-btn');

    // Verifica se o botão existe na página atual antes de adicionar os listeners
    if (scrollTopBtn) {
        // Adiciona um listener de scroll na janela para mostrar/esconder o botão
        window.addEventListener('scroll', () => {
            // Verifica se o usuário rolou mais de 400px para baixo na página
            if (window.scrollY > 400) {
                // Exibe o botão adicionando a classe de visibilidade
                scrollTopBtn.classList.add('is-visible');
            } else {
                // Esconde o botão removendo a classe de visibilidade
                scrollTopBtn.classList.remove('is-visible');
            }
        });

        // Adiciona o comportamento de rolagem suave ao clicar no botão
        scrollTopBtn.addEventListener('click', () => {
            // Rola a página até o topo com efeito suave de animação
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ===================== NEWSLETTER ===================== */

    // Seleciona o formulário de newsletter, se presente na página
    const newsletterForm = document.getElementById('newsletter-form');

    // Verifica se o formulário de newsletter existe na página atual
    if (newsletterForm) {
        // Seleciona o campo de email do formulário
        const newsletterEmailInput = document.getElementById('newsletter-email');
        // Seleciona o elemento onde as mensagens de feedback serão exibidas
        const newsletterFeedback = document.getElementById('newsletter-feedback');

        // Adiciona um listener de envio (submit) ao formulário de newsletter
        newsletterForm.addEventListener('submit', (event) => {
            // Impede o comportamento padrão de recarregar a página ao enviar
            event.preventDefault();
            // Captura e limpa espaços extras do valor digitado no campo de email
            const emailValue = newsletterEmailInput.value.trim();
            // Expressão regular simples para validar o formato básico de um email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            // Verifica se o email digitado é válido segundo a expressão regular
            if (emailRegex.test(emailValue)) {
                // Exibe uma mensagem de sucesso ao usuário
                newsletterFeedback.textContent = 'Obrigado! Você foi inscrito com sucesso.';
                // Aplica a classe de estilo de sucesso na mensagem de feedback
                newsletterFeedback.className = 'newsletter-feedback newsletter-feedback--success';
                // Limpa o campo de email após o envio bem-sucedido
                newsletterForm.reset();
            } else {
                // Exibe uma mensagem de erro caso o email seja inválido
                newsletterFeedback.textContent = 'Por favor, insira um email válido.';
                // Aplica a classe de estilo de erro na mensagem de feedback
                newsletterFeedback.className = 'newsletter-feedback newsletter-feedback--error';
            }
        });
    }

    /* ===================== CONTADOR DO CARRINHO ===================== */

    // Seleciona o elemento que exibe o contador de itens no ícone do carrinho
    const cartCountEl = document.getElementById('cart-count');
    // Define a chave usada para salvar a quantidade de itens do carrinho no localStorage
    const CART_KEY = 'fitwear-cart-count';

    // Função que atualiza o número exibido no ícone do carrinho e salva no localStorage
    function updateCartCount(count) {
        // Atualiza o texto do contador com o novo valor calculado
        if (cartCountEl) cartCountEl.textContent = count;
        // Salva o novo valor no localStorage para persistir entre páginas e recarregamentos
        localStorage.setItem(CART_KEY, count);
    }

    // Recupera a quantidade salva anteriormente no localStorage, ou inicia em zero
    let cartCount = parseInt(localStorage.getItem(CART_KEY), 10) || 0;
    // Aplica o valor inicial recuperado assim que a página carrega
    updateCartCount(cartCount);

    // Seleciona todos os botões de adicionar ao carrinho presentes na página atual
    const addToCartButtons = document.querySelectorAll('.js-add-to-cart');

    // Adiciona um listener de clique para cada botão de adicionar ao carrinho encontrado
    addToCartButtons.forEach((button) => {
        button.addEventListener('click', () => {
            // Incrementa em um a quantidade total de itens do carrinho
            cartCount += 1;
            // Atualiza o contador visível no ícone e salva a nova quantidade
            updateCartCount(cartCount);
            // Guarda o texto original do botão antes de alterá-lo temporariamente
            const originalText = button.textContent;
            // Altera o texto do botão para dar feedback visual imediato ao usuário
            button.textContent = 'Adicionado!';
            // Restaura o texto original do botão após um curto período de tempo
            setTimeout(() => { button.textContent = originalText; }, 1500);
        });
    });

    /* ===================== FILTRO DE CATEGORIAS (CATÁLOGO) ===================== */

    // Seleciona os botões de filtro de categoria, presentes apenas na página de catálogo
    const filterButtons = document.querySelectorAll('.js-filter-btn');
    // Seleciona todos os cards de produto que possuem o atributo de categoria
    const productCards = document.querySelectorAll('.js-product-card');

    // Verifica se existem botões de filtro na página atual antes de adicionar os listeners
    if (filterButtons.length > 0) {
        // Percorre cada botão de filtro disponível na página
        filterButtons.forEach((btn) => {
            // Adiciona um listener de clique para cada botão de filtro
            btn.addEventListener('click', () => {
                // Remove a classe ativa de todos os botões de filtro antes de aplicar a nova
                filterButtons.forEach((b) => b.classList.remove('is-active'));
                // Adiciona a classe ativa apenas no botão que foi clicado
                btn.classList.add('is-active');
                // Captura a categoria associada ao botão clicado via atributo data-category
                const selectedCategory = btn.dataset.category;
                // Percorre todos os cards de produto para decidir se devem ser exibidos ou ocultados
                productCards.forEach((card) => {
                    // Verifica se o card pertence à categoria selecionada ou se a opção é "todos"
                    const matches = selectedCategory === 'todos' || card.dataset.category === selectedCategory;
                    // Exibe o card se corresponder ao filtro, ou o esconde caso contrário
                    card.style.display = matches ? '' : 'none';
                });
            });
        });
    }

    /* ===================== PÁGINA DE CARRINHO (QUANTIDADE E TOTAL) ===================== */

    // Seleciona todos os itens do carrinho presentes na página de carrinho
    const cartItems = document.querySelectorAll('.js-cart-item');
    // Seleciona o elemento que exibe o valor total do carrinho
    const cartTotalEl = document.getElementById('cart-total');

    // Função que percorre todos os itens e recalcula o valor total do carrinho
    function recalculateCartTotal() {
        // Inicia o acumulador de total geral em zero
        let total = 0;
        // Percorre todos os itens que ainda estão presentes no carrinho
        document.querySelectorAll('.js-cart-item').forEach((item) => {
            // Recupera o preço unitário do item salvo no atributo data-price
            const price = parseFloat(item.dataset.price);
            // Recupera a quantidade atual selecionada no input numérico do item
            const quantity = parseInt(item.querySelector('.js-qty-input').value, 10);
            // Calcula o subtotal do item multiplicando o preço pela quantidade
            const subtotal = price * quantity;
            // Atualiza o texto do subtotal exibido dentro do item do carrinho
            item.querySelector('.js-item-subtotal').textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
            // Soma o subtotal do item ao acumulador de total geral
            total += subtotal;
        });
        // Atualiza o texto do total geral do carrinho, se o elemento existir na página
        if (cartTotalEl) cartTotalEl.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    }

    // Verifica se existem itens de carrinho na página atual antes de configurar os listeners
    if (cartItems.length > 0) {
        // Calcula o total inicial do carrinho assim que a página é carregada
        recalculateCartTotal();

        // Percorre cada item do carrinho para adicionar os listeners de interação
        document.querySelectorAll('.js-cart-item').forEach((item) => {
            // Seleciona o botão de diminuir quantidade dentro do item atual
            const decreaseBtn = item.querySelector('.js-qty-decrease');
            // Seleciona o botão de aumentar quantidade dentro do item atual
            const increaseBtn = item.querySelector('.js-qty-increase');
            // Seleciona o input numérico de quantidade dentro do item atual
            const qtyInput = item.querySelector('.js-qty-input');
            // Seleciona o botão de remover o item do carrinho
            const removeBtn = item.querySelector('.js-remove-item');

            // Adiciona o listener de clique para diminuir a quantidade, respeitando o mínimo de 1
            decreaseBtn.addEventListener('click', () => {
                // Captura o valor atual da quantidade
                const current = parseInt(qtyInput.value, 10);
                // Só diminui se o valor atual for maior que 1, evitando quantidade zero ou negativa
                if (current > 1) qtyInput.value = current - 1;
                // Recalcula o total do carrinho após a alteração
                recalculateCartTotal();
            });

            // Adiciona o listener de clique para aumentar a quantidade do item
            increaseBtn.addEventListener('click', () => {
                // Captura o valor atual da quantidade
                const current = parseInt(qtyInput.value, 10);
                // Incrementa a quantidade em uma unidade
                qtyInput.value = current + 1;
                // Recalcula o total do carrinho após a alteração
                recalculateCartTotal();
            });

            // Recalcula o total sempre que o usuário digitar manualmente um novo valor no input
            qtyInput.addEventListener('change', recalculateCartTotal);

            // Adiciona o listener de clique para remover completamente o item do carrinho
            removeBtn.addEventListener('click', () => {
                // Remove o elemento do item da árvore do DOM
                item.closest('.js-cart-item').remove();
                // Recalcula o total do carrinho após a remoção do item
                recalculateCartTotal();
            });
        });
    }

    /* ===================== CHECKOUT ===================== */

    // Seleciona o formulário de checkout, se presente na página atual
    const checkoutForm = document.getElementById('checkout-form');

    // Verifica se o formulário de checkout existe na página atual
    if (checkoutForm) {
        // Adiciona um listener de envio (submit) ao formulário de checkout
        checkoutForm.addEventListener('submit', (event) => {
            // Impede o recarregamento padrão da página ao enviar o formulário
            event.preventDefault();
            // Exibe uma mensagem simples de confirmação do pedido ao usuário
            alert('Pedido realizado com sucesso! Em breve você receberá um email de confirmação.');
            // Reseta os campos do formulário após a confirmação do pedido
            checkoutForm.reset();
            // Zera o contador do carrinho, já que a compra foi finalizada
            updateCartCount(0);
        });
    }

});

// Seleciona todas as opções de tamanho, presentes apenas na página de produto
const sizeOptions = document.querySelectorAll('.js-size-option');
// Percorre cada opção de tamanho encontrada na página
sizeOptions.forEach((option) => {
    // Adiciona um listener de clique para cada botão de tamanho
    option.addEventListener('click', () => {
        // Remove a seleção de todas as opções antes de marcar a nova
        sizeOptions.forEach((opt) => opt.classList.remove('is-selected'));
        // Marca apenas a opção que foi clicada como selecionada
        option.classList.add('is-selected');
    });
});

/* ===================== MOSTRAR/OCULTAR SENHA ===================== */

// Seleciona todos os botões de alternância de visibilidade de senha na página
const togglePasswordButtons = document.querySelectorAll('.js-toggle-password');

// Percorre cada botão de visibilidade encontrado, útil para senha e confirmação
togglePasswordButtons.forEach((toggleBtn) => {
    // Adiciona um listener de clique em cada botão de mostrar/ocultar senha
    toggleBtn.addEventListener('click', () => {
        // Recupera o id do input associado através do atributo data-target
        const targetId = toggleBtn.dataset.target;
        // Seleciona o input de senha correspondente ao botão clicado
        const passwordInput = document.getElementById(targetId);
        // Verifica se o campo está atualmente do tipo "password" (oculto)
        const isHidden = passwordInput.type === 'password';
        // Alterna o tipo do input entre "password" e "text"
        passwordInput.type = isHidden ? 'text' : 'password';
        // Atualiza o aria-label do botão para refletir a nova ação disponível
        toggleBtn.setAttribute('aria-label', isHidden ? 'Ocultar senha' : 'Mostrar senha');
    });
});

/* ===================== VALIDAÇÃO DO FORMULÁRIO DE CADASTRO ===================== */

// Seleciona o formulário de cadastro, presente apenas na página de cadastro
const cadastroForm = document.getElementById('cadastro-form');

// Verifica se o formulário de cadastro existe na página atual
if (cadastroForm) {

    // Seleciona o campo de nome completo
    const nomeInput = document.getElementById('cadastro-nome');
    // Seleciona o campo de email
    const emailInput = document.getElementById('cadastro-email');
    // Seleciona o campo de senha
    const senhaInput = document.getElementById('cadastro-senha');
    // Seleciona o campo de confirmação de senha
    const senhaConfirmaInput = document.getElementById('cadastro-senha-confirma');
    // Seleciona o checkbox de aceite dos termos de uso
    const termosCheckbox = document.getElementById('cadastro-termos');
    // Seleciona o elemento de feedback geral do formulário
    const cadastroFeedback = document.getElementById('cadastro-feedback');

    // Função auxiliar que exibe uma mensagem de erro em um campo específico
    function mostrarErro(inputEl, erroId, mensagem) {
        // Adiciona a classe visual de campo inválido no input
        inputEl.classList.add('is-invalid');
        // Insere a mensagem de erro no elemento correspondente
        document.getElementById(erroId).textContent = mensagem;
    }

    // Função auxiliar que limpa o erro de um campo específico
    function limparErro(inputEl, erroId) {
        // Remove a classe visual de campo inválido do input
        inputEl.classList.remove('is-invalid');
        // Limpa o texto da mensagem de erro correspondente
        document.getElementById(erroId).textContent = '';
    }

    // Adiciona o listener de envio (submit) ao formulário de cadastro
    cadastroForm.addEventListener('submit', (event) => {
        // Impede o comportamento padrão de recarregar a página ao enviar
        event.preventDefault();

        // Variável que controla se todos os campos estão válidos
        let formularioValido = true;

        // Limpa mensagens de erro anteriores antes de revalidar o formulário
        limparErro(nomeInput, 'erro-nome');
        limparErro(emailInput, 'erro-email');
        limparErro(senhaInput, 'erro-senha');
        limparErro(senhaConfirmaInput, 'erro-senha-confirma');
        document.getElementById('erro-termos').textContent = '';

        // Valida se o campo de nome não está vazio
        if (nomeInput.value.trim().length < 3) {
            // Exibe mensagem de erro caso o nome seja muito curto ou vazio
            mostrarErro(nomeInput, 'erro-nome', 'Informe seu nome completo.');
            // Marca o formulário como inválido
            formularioValido = false;
        }

        // Expressão regular simples para validar o formato básico de um email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        // Valida se o email digitado corresponde ao formato esperado
        if (!emailRegex.test(emailInput.value.trim())) {
            // Exibe mensagem de erro caso o email seja inválido
            mostrarErro(emailInput, 'erro-email', 'Informe um email válido.');
            // Marca o formulário como inválido
            formularioValido = false;
        }

        // Valida se a senha possui pelo menos 6 caracteres
        if (senhaInput.value.length < 6) {
            // Exibe mensagem de erro caso a senha seja muito curta
            mostrarErro(senhaInput, 'erro-senha', 'A senha deve ter no mínimo 6 caracteres.');
            // Marca o formulário como inválido
            formularioValido = false;
        }

        // Valida se a confirmação de senha é idêntica à senha original
        if (senhaConfirmaInput.value !== senhaInput.value || senhaConfirmaInput.value === '') {
            // Exibe mensagem de erro caso as senhas não coincidam
            mostrarErro(senhaConfirmaInput, 'erro-senha-confirma', 'As senhas não coincidem.');
            // Marca o formulário como inválido
            formularioValido = false;
        }

        // Valida se o usuário marcou o aceite dos termos de uso
        if (!termosCheckbox.checked) {
            // Exibe mensagem de erro informando que os termos precisam ser aceitos
            document.getElementById('erro-termos').textContent = 'Você precisa aceitar os termos para continuar.';
            // Marca o formulário como inválido
            formularioValido = false;
        }

        // Verifica se todos os campos passaram na validação antes de prosseguir
        if (formularioValido) {
            // Exibe uma mensagem de sucesso ao usuário
            cadastroFeedback.textContent = 'Conta criada com sucesso! Redirecionando...';
            // Aplica a classe de estilo de sucesso na mensagem de feedback
            cadastroFeedback.className = 'newsletter-feedback newsletter-feedback--success';
            // Reseta o formulário após o cadastro simulado ser concluído
            cadastroForm.reset();
        } else {
            // Exibe uma mensagem geral pedindo para corrigir os campos destacados
            cadastroFeedback.textContent = 'Corrija os campos destacados para continuar.';
            // Aplica a classe de estilo de erro na mensagem de feedback
            cadastroFeedback.className = 'newsletter-feedback newsletter-feedback--error';
        }
    });
}
