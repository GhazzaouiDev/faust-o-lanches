/* ==========================================================================
   CART: LÓGICA DO CARRINHO DE COMPRAS
   Responsável por gerenciar os itens, quantidades, agrupamento e LocalStorage.
   ========================================================================== */

// Array global que armazena os itens da sacola
let carrinho = [];

/* ==========================================================================
   1. GERENCIAMENTO DE ESTADO (LOCAL STORAGE)
   ========================================================================== */
function carregarCarrinho() {
    const carrinhoSalvo = localStorage.getItem('carrinhoFaustaoLanches');
    if (carrinhoSalvo) {
        carrinho = JSON.parse(carrinhoSalvo);
    } else {
        carrinho = [];
    }
}

function salvarCarrinho() {
    localStorage.setItem('carrinhoFaustaoLanches', JSON.stringify(carrinho));
}

/* ==========================================================================
   2. ADIÇÃO DE ITENS (VINDO DO MODAL EM UI.JS)
   ========================================================================== */
function adicionarItemObjAoCarrinho(itemMontado) {
    // Gera uma "assinatura" do item para ver se já existe um exatamente igual na sacola
    const assinaturaItem = gerarAssinaturaItem(itemMontado);
    
    // Procura no carrinho se o item já existe
    const indexExistente = carrinho.findIndex(item => gerarAssinaturaItem(item) === assinaturaItem);

    if (indexExistente !== -1) {
        // Se existir um exatamente igual, apenas soma a quantidade selecionada no modal
        carrinho[indexExistente].quantidade += itemMontado.quantidade;
    } else {
        // Se for novo ou tiver configurações diferentes, adiciona como nova linha
        carrinho.push(itemMontado);
    }

    // Salva no banco local
    salvarCarrinho();
    
    // Chama função do ui.js para reconstruir o HTML da sacola e atualizar totais
    if (typeof atualizarCarrinhoUI === 'function') {
        atualizarCarrinhoUI();
    }
}

/* ==========================================================================
   3. FUNÇÕES AUXILIARES DO CARRINHO (QTD, REMOVER, LIMPAR)
   ========================================================================== */

// Altera a quantidade (+ ou -) de um item específico no carrinho
function alterarQuantidade(indexItem, delta) {
    if (carrinho[indexItem]) {
        carrinho[indexItem].quantidade += delta;
        
        // Se a quantidade zerar, remove o item
        if (carrinho[indexItem].quantidade <= 0) {
            carrinho.splice(indexItem, 1);
        }
        
        salvarCarrinho();
        if (typeof atualizarCarrinhoUI === 'function') atualizarCarrinhoUI();
    }
}

// Remove o item independente da quantidade
function removerItem(indexItem) {
    if (carrinho[indexItem]) {
        carrinho.splice(indexItem, 1);
        salvarCarrinho();
        if (typeof atualizarCarrinhoUI === 'function') atualizarCarrinhoUI();
    }
}

// Botão "Esvaziar Sacola" do Bottom Sheet
document.getElementById('limpar-carrinho-btn').addEventListener('click', () => {
    if (carrinho.length === 0) return;
    
    if (confirm('Tem certeza que deseja esvaziar sua sacola?')) {
        carrinho = [];
        salvarCarrinho();
        if (typeof atualizarCarrinhoUI === 'function') atualizarCarrinhoUI();
        
        // Fecha o Bottom Sheet
        if (typeof fecharCarrinho === 'function') fecharCarrinho();
    }
});

/* ==========================================================================
   4. UTILITÁRIOS DE IDENTIFICAÇÃO (ASSINATURA)
   ========================================================================== */

// Função que cria uma string única representando todas as escolhas do item.
// Se o cliente pedir dois "X-Salada" iguais, eles se juntam na mesma linha (x2).
// Se ele pedir um "X-Salada sem cebola" e outro normal, o sistema os separa em duas linhas graças a esta assinatura.
function gerarAssinaturaItem(item) {
    return JSON.stringify({
        id: item.idProduto,
        carne: item.carne,
        queijo: item.queijo,
        batata: item.batata,
        tamanho: item.tamanho,
        sabor: item.sabor,
        obs: item.observacao,
        // Ordena os adicionais alfabeticamente para garantir que a ordem de seleção não crie assinaturas diferentes para itens idênticos
        adicionais: item.adicionais.map(a => `${a.quantidade}x${a.nome}`).sort()
    });
}