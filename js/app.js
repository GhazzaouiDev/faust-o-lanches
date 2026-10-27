/* ==========================================================================
   APP: INICIALIZAÇÃO DO SISTEMA
   Arquivo principal que orquestra a execução de todas as funções ao carregar.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Inicializa o banco de dados visual (Renderiza Bairros e Cards de Produtos)
    popularSelectBairros();
    gerarCardsProdutos();

    // 2. Carrega os dados salvos do usuário (Carrinho atual e Perfil de Entrega)
    carregarCarrinho();
    carregarPerfilCliente();

    // 3. Atualiza a interface visual do carrinho com os dados carregados
    if (typeof atualizarCarrinhoUI === 'function') {
        atualizarCarrinhoUI();
    }

    // 4. Configuração Extra: Comportamento inteligente do Menu de Categorias
    configurarScrollSpyCategorias();
});

/* ==========================================================================
   FUNÇÕES EXTRAS DE UX (USER EXPERIENCE)
   ========================================================================== */

// Atualiza a pílula (pill) ativa no menu de navegação conforme o usuário desce a página
function configurarScrollSpyCategorias() {
    const sections = document.querySelectorAll('.secao-produtos');
    const navLinks = document.querySelectorAll('.menu-categorias-scroll a');
    const navMenu = document.getElementById('menu-categorias');

    // Detecta a rolagem para mudar o botão ativo
    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            // O valor 160 compensa a altura do cabeçalho fixo na tela
            if (pageYOffset >= (sectionTop - 160)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current) && current !== '') {
                link.classList.add('active');
                
                // Faz o scroll horizontal automático do menu para manter a categoria ativa visível
                const linkBox = link.getBoundingClientRect();
                const navBox = navMenu.getBoundingClientRect();
                
                if (linkBox.left < navBox.left || linkBox.right > navBox.right) {
                    navMenu.scrollBy({
                        left: linkBox.left - navBox.left - (navBox.width / 2) + (linkBox.width / 2),
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Adiciona rolagem perfeitamente alinhada ao clicar nos links do menu
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if(targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 145, // Deixa um respiro abaixo do menu fixo
                    behavior: 'smooth'
                });
            }
        });
    });
}