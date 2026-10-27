/* ==========================================================================
   UI: INTERFACE DO USUÁRIO E CONTROLE DE MODAIS
   Responsável por renderizar os produtos, abrir/fechar o modal de detalhes
   e atualizar a tela do carrinho.
   ========================================================================== */

// Utilitário para formatar moeda
const formatarMoeda = (valor) => {
    return `R$ ${valor.toFixed(2).replace('.', ',')}`;
};

// Elementos Principais da UI
const produtosContainerEl = document.getElementById('produtos-container');
const carrinhoEl = document.getElementById('carrinho');
const overlayCarrinhoEl = document.getElementById('overlay-carrinho');
const bottomCartBarEl = document.getElementById('bottom-cart-bar');
const listaCarrinhoEl = document.getElementById('lista-carrinho');

// Elementos do Modal de Produto
const modalProdutoEl = document.getElementById('modal-produto');
const overlayModalEl = document.getElementById('overlay-modal');
const modalImgEl = document.getElementById('modal-img');
const modalTituloEl = document.getElementById('modal-titulo');
const modalDescricaoEl = document.getElementById('modal-descricao');
const modalOpcoesEl = document.getElementById('modal-opcoes');
const modalPrecoBaseEl = document.getElementById('modal-preco-base');
const modalQtdEl = document.getElementById('modal-qtd');
const btnModalAdicionarEl = document.getElementById('btn-modal-adicionar');
const btnModalPrecoTotalEl = document.getElementById('modal-preco-total');

// Variável para guardar o produto que está aberto no modal atualmente
let produtoAtualModal = null;
let quantidadeModal = 1;

/* ==========================================================================
   1. RENDERIZAÇÃO DO CARDÁPIO PRINCIPAL (CARDS SIMPLES)
   ========================================================================== */
function gerarCardsProdutos() {
    produtosContainerEl.innerHTML = ''; 
    let currentCategory = '';
    let sectionElement = null;

    produtosData.forEach(produto => {
        // Cria uma nova seção se a categoria mudar
        if (produto.categoria !== currentCategory) {
            currentCategory = produto.categoria;
            sectionElement = document.createElement('section');
            sectionElement.className = 'secao-produtos';
            sectionElement.id = categoriasMap[currentCategory];
            
            const h2 = document.createElement('h2');
            h2.textContent = categoriasDisplayNameMap[currentCategory];
            sectionElement.appendChild(h2);
            
            produtosContainerEl.appendChild(sectionElement);
        }

        // Cria o card do produto simplificado
        const itemCard = document.createElement('div');
        itemCard.className = 'item-cardapio';
        itemCard.setAttribute('data-produto-id', produto.id);

        itemCard.innerHTML = `
            <div class="item-info">
                <h3>${produto.nome}</h3>
                <p class="descricao">${produto.descricao}</p>
                <p class="preco">${formatarMoeda(produto.precoBase)}</p>
            </div>
            <img src="${produto.imagem}" onerror="this.src='https://placehold.co/100x100/eaeaea/a0a0a0?text=Sem+Foto';">
        `;
        
        // Ao clicar no card, abre o modal
        itemCard.addEventListener('click', () => abrirModalProduto(produto.id));
        
        sectionElement.appendChild(itemCard);
    });
}

/* ==========================================================================
   2. CONTROLE DO MODAL DE PRODUTOS
   ========================================================================== */
function abrirModalProduto(produtoId) {
    produtoAtualModal = produtosData.find(p => p.id === produtoId);
    if (!produtoAtualModal) return;

    quantidadeModal = 1;
    modalQtdEl.textContent = quantidadeModal;

    // Preenche cabeçalho do Modal
    modalImgEl.src = produtoAtualModal.imagem;
    modalTituloEl.textContent = produtoAtualModal.nome;
    modalDescricaoEl.textContent = produtoAtualModal.descricao;
    modalPrecoBaseEl.textContent = produtoAtualModal.precoBase;

    // Constrói as opções dinamicamente
    let opcoesHtml = '';

    if (produtoAtualModal.opcoes && produtoAtualModal.opcoes.carne) {
        opcoesHtml += `<div class="opcao-secao"><h4 class="opcao-secao-titulo">Qual a carne?</h4><select id="modal-sel-carne" onchange="atualizarPrecoModal()">${produtoAtualModal.opcoes.carne.map(opt => `<option value="${opt.tipo}" data-preco="${opt.preco.toFixed(2)}"${opt.selected ? ' selected' : ''}>${opt.tipo}</option>`).join('')}</select></div>`;
    }
    if (produtoAtualModal.opcoes && produtoAtualModal.opcoes.queijo) {
        opcoesHtml += `<div class="opcao-secao"><h4 class="opcao-secao-titulo">Qual o queijo?</h4><select id="modal-sel-queijo">${produtoAtualModal.opcoes.queijo.map(opt => `<option value="${opt.tipo}"${opt.selected ? ' selected' : ''}>${opt.tipo}</option>`).join('')}</select></div>`;
    }
    if (produtoAtualModal.opcoes && produtoAtualModal.opcoes.batata) {
        opcoesHtml += `<div class="opcao-secao"><h4 class="opcao-secao-titulo">Qual a batata?</h4><select id="modal-sel-batata">${produtoAtualModal.opcoes.batata.map(opt => `<option value="${opt.tipo}"${opt.selected ? ' selected' : ''}>${opt.tipo}</option>`).join('')}</select></div>`;
    }
    if (produtoAtualModal.opcoes && produtoAtualModal.opcoes.tamanho) {
        opcoesHtml += `<div class="opcao-secao"><h4 class="opcao-secao-titulo">Tamanho</h4><select id="modal-sel-tamanho" onchange="atualizarPrecoModal()">${produtoAtualModal.opcoes.tamanho.map(opt => `<option value="${opt.tipo}" data-preco="${opt.preco.toFixed(2)}"${opt.selected ? ' selected' : ''}>${opt.tipo}</option>`).join('')}</select></div>`;
    }
    if (produtoAtualModal.opcoes && produtoAtualModal.opcoes.sabor) {
        opcoesHtml += `<div class="opcao-secao"><h4 class="opcao-secao-titulo">Sabor</h4><select id="modal-sel-sabor">${produtoAtualModal.opcoes.sabor.map(opt => `<option value="${opt.tipo}"${opt.selected ? ' selected' : ''}>${opt.tipo}</option>`).join('')}</select></div>`;
    }
    if (produtoAtualModal.opcoes && produtoAtualModal.opcoes.tipoAgua) {
        opcoesHtml += `<div class="opcao-secao"><h4 class="opcao-secao-titulo">Tipo</h4><select id="modal-sel-agua" onchange="atualizarPrecoModal()">${produtoAtualModal.opcoes.tipoAgua.map(opt => `<option value="${opt.tipo}" data-preco="${opt.preco.toFixed(2)}"${opt.selected ? ' selected' : ''}>${opt.tipo}</option>`).join('')}</select></div>`;
    }

    if (produtoAtualModal.observacao) {
        opcoesHtml += `<div class="opcao-secao"><h4 class="opcao-secao-titulo">Alguma observação?</h4><input type="text" id="modal-obs" placeholder="Ex: sem cebola, sem picles, etc."></div>`;
    }

    if (produtoAtualModal.opcoes && produtoAtualModal.opcoes.podeTerAdicionais) {
        opcoesHtml += `
            <div class="opcao-secao">
                <h4 class="opcao-secao-titulo">Turbine seu lanche (Adicionais)</h4>
                ${adicionaisDisponiveis.map(add => `
                    <div class="adicional-item" data-preco-adicional="${add.preco.toFixed(2)}">
                        <div class="checkbox-wrapper">
                            <input type="checkbox" class="modal-checkbox-adicional" data-adicional-nome="${add.nome}" onchange="toggleQtdAddModal(this); atualizarPrecoModal()">
                            <label>${add.nome} (+${formatarMoeda(add.preco)})</label>
                        </div>
                        <div class="adicional-controles" style="display:none;">
                            <button type="button" onclick="mudaQtdAddModal(this, -1)">-</button>
                            <span class="quantidade-adicional">1</span>
                            <button type="button" onclick="mudaQtdAddModal(this, 1)">+</button>
                        </div>
                    </div>
                `).join('')}
            </div>`;
    }

    modalOpcoesEl.innerHTML = opcoesHtml;

    // Atualiza o preço exibido no botão
    atualizarPrecoModal();

    // Mostra o Modal
    modalProdutoEl.classList.add('aberto');
    overlayModalEl.classList.add('ativo');
    document.body.style.overflow = 'hidden';
}

function fecharModalProduto() {
    modalProdutoEl.classList.remove('aberto');
    overlayModalEl.classList.remove('ativo');
    document.body.style.overflow = '';
    produtoAtualModal = null;
}

/* ==========================================================================
   3. FUNÇÕES INTERNAS DO MODAL (QUANTIDADES E PREÇO)
   ========================================================================== */
document.getElementById('btn-modal-menos').addEventListener('click', () => {
    if (quantidadeModal > 1) {
        quantidadeModal--;
        modalQtdEl.textContent = quantidadeModal;
        atualizarPrecoModal();
    }
});

document.getElementById('btn-modal-mais').addEventListener('click', () => {
    quantidadeModal++;
    modalQtdEl.textContent = quantidadeModal;
    atualizarPrecoModal();
});

function toggleQtdAddModal(checkbox) {
    const divControle = checkbox.closest('.adicional-item').querySelector('.adicional-controles');
    if (checkbox.checked) {
        divControle.style.display = 'flex';
    } else {
        divControle.style.display = 'none';
        divControle.querySelector('.quantidade-adicional').textContent = '1';
    }
}

function mudaQtdAddModal(btn, delta) {
    const span = btn.parentElement.querySelector('.quantidade-adicional');
    let qtd = parseInt(span.textContent) + delta;
    
    if (qtd < 1) { 
        qtd = 1; 
        const checkbox = btn.closest('.adicional-item').querySelector('.modal-checkbox-adicional');
        checkbox.checked = false; 
        toggleQtdAddModal(checkbox); 
    }
    
    span.textContent = qtd;
    atualizarPrecoModal();
}

function atualizarPrecoModal() {
    if (!produtoAtualModal) return;
    
    let precoUnitario = produtoAtualModal.precoBase;

    // Verifica campos de seleção que alteram o preço
    const selCarne = document.getElementById('modal-sel-carne');
    if (selCarne) precoUnitario = parseFloat(selCarne.options[selCarne.selectedIndex].dataset.preco);

    const selTam = document.getElementById('modal-sel-tamanho');
    if (selTam) precoUnitario = parseFloat(selTam.options[selTam.selectedIndex].dataset.preco);

    const selAgua = document.getElementById('modal-sel-agua');
    if (selAgua) precoUnitario = parseFloat(selAgua.options[selAgua.selectedIndex].dataset.preco);

    // Soma adicionais
    document.querySelectorAll('.modal-checkbox-adicional').forEach(checkbox => {
        if (checkbox.checked) {
            const addEl = checkbox.closest('.adicional-item');
            const precoAdicional = parseFloat(addEl.dataset.precoAdicional);
            const qtdAdicional = parseInt(addEl.querySelector('.quantidade-adicional').textContent);
            precoUnitario += (precoAdicional * qtdAdicional);
        }
    });

    const precoTotal = precoUnitario * quantidadeModal;
    btnModalPrecoTotalEl.textContent = formatarMoeda(precoTotal);
}

/* ==========================================================================
   4. ADICIONAR DO MODAL PARA O CARRINHO
   ========================================================================== */
btnModalAdicionarEl.addEventListener('click', () => {
    if (!produtoAtualModal) return;

    // Coleta dados selecionados no modal
    const selCarne = document.getElementById('modal-sel-carne');
    const selQueijo = document.getElementById('modal-sel-queijo');
    const selBatata = document.getElementById('modal-sel-batata');
    const selTam = document.getElementById('modal-sel-tamanho');
    const selSabor = document.getElementById('modal-sel-sabor');
    const selAgua = document.getElementById('modal-sel-agua');
    const obsInput = document.getElementById('modal-obs');

    let precoUnitario = produtoAtualModal.precoBase;
    
    if (selCarne) precoUnitario = parseFloat(selCarne.options[selCarne.selectedIndex].dataset.preco);
    if (selTam) precoUnitario = parseFloat(selTam.options[selTam.selectedIndex].dataset.preco);
    if (selAgua) precoUnitario = parseFloat(selAgua.options[selAgua.selectedIndex].dataset.preco);

    let adicionaisSelecionados = [];
    document.querySelectorAll('.modal-checkbox-adicional').forEach(checkbox => {
        if (checkbox.checked) {
            const addEl = checkbox.closest('.adicional-item');
            const precoAdicional = parseFloat(addEl.dataset.precoAdicional);
            const qtdAdicional = parseInt(addEl.querySelector('.quantidade-adicional').textContent);
            adicionaisSelecionados.push({
                nome: checkbox.dataset.adicionalNome,
                preco: precoAdicional,
                quantidade: qtdAdicional
            });
            precoUnitario += (precoAdicional * qtdAdicional);
        }
    });

    const itemParaCarrinho = {
        idProduto: produtoAtualModal.id,
        nomeOriginal: produtoAtualModal.nome,
        carne: selCarne ? selCarne.value : '',
        queijo: selQueijo ? selQueijo.value : '',
        batata: selBatata ? selBatata.value : '',
        tamanho: selAgua ? selAgua.value : (selTam ? selTam.value : ''),
        sabor: selSabor ? selSabor.value : '',
        observacao: obsInput ? obsInput.value.trim() : '',
        adicionais: adicionaisSelecionados,
        precoUnitario: precoUnitario,
        quantidade: quantidadeModal
    };

    // Função que será declarada no cart.js
    adicionarItemObjAoCarrinho(itemParaCarrinho);
    
    fecharModalProduto();
});

/* ==========================================================================
   5. ATUALIZAÇÃO VISUAL DO CARRINHO (BOTTOM SHEET)
   ========================================================================== */
// Elementos de valores no Carrinho
const bottomCartQtdEl = document.getElementById('bottom-cart-qtd');
const bottomCartTotalEl = document.getElementById('bottom-cart-total');
const totalItensCarrinhoDisplayEl = document.getElementById('total-itens-carrinho-display');
const taxaEntregaCarrinhoEl = document.getElementById('taxa-entrega-carrinho');
const totalCarrinhoEl = document.getElementById('total-carrinho');

function atualizarCarrinhoUI() {
    listaCarrinhoEl.innerHTML = '';
    let soma = 0; 
    let qtdTotal = 0;

    if (carrinho.length === 0) {
        bottomCartBarEl.classList.remove('ativo');
        listaCarrinhoEl.innerHTML = '<li style="text-align:center; color: var(--cor-texto-mutado); border:none; padding: 30px 0;">Sua sacola está vazia.</li>';
    } else {
        bottomCartBarEl.classList.add('ativo');
        
        carrinho.forEach((item, index) => {
            qtdTotal += item.quantidade;
            const subtotalItem = item.precoUnitario * item.quantidade;
            soma += subtotalItem;

            let detalhesHtml = '';
            if (item.carne) detalhesHtml += `<span class="item-detalhes-carrinho">Carne: ${item.carne}</span>`;
            if (item.queijo) detalhesHtml += `<span class="item-detalhes-carrinho">Queijo: ${item.queijo}</span>`;
            if (item.batata) detalhesHtml += `<span class="item-detalhes-carrinho">Batata: ${item.batata}</span>`;
            if (item.tamanho) detalhesHtml += `<span class="item-detalhes-carrinho">Tamanho/Tipo: ${item.tamanho}</span>`;
            if (item.sabor) detalhesHtml += `<span class="item-detalhes-carrinho">Sabor: ${item.sabor}</span>`;
            
            if (item.adicionais && item.adicionais.length > 0) {
                detalhesHtml += `<span class="item-detalhes-carrinho">+ Adic: ${item.adicionais.map(a => `${a.quantidade}x ${a.nome}`).join(', ')}</span>`;
            }
            if (item.observacao) detalhesHtml += `<span class="item-detalhes-carrinho">Obs: ${item.observacao}</span>`;

            listaCarrinhoEl.innerHTML += `
                <li>
                    <span class="nome-produto">${item.nomeOriginal}</span>
                    ${detalhesHtml}
                    <span class="preco-produto">${formatarMoeda(subtotalItem)}</span>
                    <div class="quantidade-controle">
                        <button onclick="alterarQuantidade(${index}, -1)">-</button>
                        <span>${item.quantidade}</span>
                        <button onclick="alterarQuantidade(${index}, 1)">+</button>
                        <button class="remover-btn" onclick="removerItem(${index})" title="Remover item"><i class="fas fa-trash"></i></button>
                    </div>
                </li>
            `;
        });
    }

    // Atualiza Barra Flutuante
    bottomCartQtdEl.textContent = qtdTotal;
    bottomCartTotalEl.textContent = formatarMoeda(soma);
    
    // Atualiza Subtotal dentro da Sacola
    totalItensCarrinhoDisplayEl.textContent = formatarMoeda(soma);

    // Aciona recálculo do checkout (taxa e total) se a função existir no checkout.js
    if(typeof calcularTotaisCheckout === 'function') {
        calcularTotaisCheckout(soma);
    }
}

/* ==========================================================================
   6. ABRIR E FECHAR A SACOLA DE COMPRAS
   ========================================================================== */
function abrirCarrinho() {
    carrinhoEl.classList.add('aberto');
    overlayCarrinhoEl.classList.add('ativo');
    document.body.style.overflow = 'hidden'; 
}

function fecharCarrinho() {
    carrinhoEl.classList.remove('aberto');
    overlayCarrinhoEl.classList.remove('ativo');
    document.body.style.overflow = ''; 
}

// Event Listeners Globais da UI
bottomCartBarEl.addEventListener('click', abrirCarrinho);
document.getElementById('btn-fechar-carrinho').addEventListener('click', fecharCarrinho);
overlayCarrinhoEl.addEventListener('click', fecharCarrinho);
document.getElementById('btn-fechar-modal').addEventListener('click', fecharModalProduto);
overlayModalEl.addEventListener('click', fecharModalProduto);