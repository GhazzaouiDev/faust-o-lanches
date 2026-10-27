/* ==========================================================================
   CHECKOUT: FINALIZAÇÃO DO PEDIDO
   Responsável pelo formulário, perfil do cliente, cálculo de taxas 
   e envio para o WhatsApp.
   ========================================================================== */

// Elementos do Formulário
const clienteNomeEl = document.getElementById('cliente-nome');
const clienteTelefoneEl = document.getElementById('cliente-telefone');
const retiradaLocalCheckbox = document.getElementById('retirada-local');
const enderecoGrupoContainerEl = document.getElementById('endereco-grupo-container');
const bairroEntregaEl = document.getElementById('bairro-entrega');
const enderecoEntregaEl = document.getElementById('endereco-entrega');
const formaPagamentoEl = document.getElementById('forma-pagamento');
const trocoParaGrupoEl = document.getElementById('troco-para-grupo');
const trocoParaInputEl = document.getElementById('troco-para');
const finalizarPedidoBtn = document.getElementById('finalizar-pedido');
const btnPagarPixEl = document.getElementById('btn-pagar-pix');

/* ==========================================================================
   1. INICIALIZAÇÃO E PERFIL DO CLIENTE
   ========================================================================== */

// Preenche o Select de Bairros com os dados do data.js
function popularSelectBairros() {
    bairroEntregaEl.innerHTML = '<option value="">Selecione o bairro</option>';
    LISTA_BAIRROS.forEach(bairro => {
        const option = document.createElement('option');
        option.value = bairro;
        option.textContent = `${bairro} (R$ ${TAXAS_BAIRROS[bairro].toFixed(2).replace('.', ',')})`;
        bairroEntregaEl.appendChild(option);
    });
}

// Salva os dados de contato e endereço para a próxima compra
function salvarPerfilCliente() {
    const perfil = {
        nome: clienteNomeEl.value.trim(),
        telefone: clienteTelefoneEl.value.trim(),
        retirada: retiradaLocalCheckbox.checked,
        bairro: bairroEntregaEl.value,
        endereco: enderecoEntregaEl.value.trim(),
        formaPagamento: formaPagamentoEl.value
    };
    localStorage.setItem('perfilFaustaoLanches', JSON.stringify(perfil));
}

// Carrega os dados salvos ao abrir a página
function carregarPerfilCliente() {
    const perfilSalvo = localStorage.getItem('perfilFaustaoLanches');
    if (perfilSalvo) {
        const perfil = JSON.parse(perfilSalvo);
        clienteNomeEl.value = perfil.nome || '';
        clienteTelefoneEl.value = perfil.telefone || '';
        retiradaLocalCheckbox.checked = perfil.retirada || false;
        enderecoEntregaEl.value = perfil.endereco || '';
        formaPagamentoEl.value = perfil.formaPagamento || '';
        
        // Timeout pequeno para garantir que o select de bairros já foi populado
        setTimeout(() => {
            bairroEntregaEl.value = perfil.bairro || '';
            atualizarCamposEntrega();
            controlarVisibilidadeTroco();
            // Força a atualização dos totais
            if(typeof atualizarCarrinhoUI === 'function') atualizarCarrinhoUI();
        }, 100);
    }
}

/* ==========================================================================
   2. CONTROLES DE INTERFACE DO FORMULÁRIO
   ========================================================================== */

// Esconde ou mostra os campos de endereço dependendo se for Retirada
function atualizarCamposEntrega() {
    if (retiradaLocalCheckbox.checked) {
        enderecoGrupoContainerEl.classList.add('campo-desabilitado');
        bairroEntregaEl.disabled = true;
        enderecoEntregaEl.disabled = true;
    } else {
        enderecoGrupoContainerEl.classList.remove('campo-desabilitado');
        bairroEntregaEl.disabled = false;
        enderecoEntregaEl.disabled = false;
    }
    salvarPerfilCliente();
    if (typeof atualizarCarrinhoUI === 'function') atualizarCarrinhoUI(); // Recalcula totais
}

// Esconde ou mostra o campo de Troco
function controlarVisibilidadeTroco() {
    if (formaPagamentoEl.value === 'Dinheiro') {
        trocoParaGrupoEl.style.display = 'block';
    } else {
        trocoParaGrupoEl.style.display = 'none';
        trocoParaInputEl.value = ''; // Limpa se trocar a forma
    }
    
    // Mostra botão de atalho do PIX se selecionado
    if (formaPagamentoEl.value === 'Pix') {
        btnPagarPixEl.style.display = 'block';
    } else {
        btnPagarPixEl.style.display = 'none';
    }
    
    salvarPerfilCliente();
}

/* ==========================================================================
   3. CÁLCULO FINANCEIRO FINAL
   ========================================================================== */

// Função chamada pelo cart.js / ui.js sempre que o carrinho muda
function calcularTotaisCheckout(subtotal) {
    let taxaEntrega = 0;

    if (retiradaLocalCheckbox.checked) {
        taxaEntregaCarrinhoEl.textContent = 'Retirada no Balcão';
        taxaEntregaCarrinhoEl.style.color = 'var(--cor-whatsapp)';
    } else if (bairroEntregaEl.value && TAXAS_BAIRROS[bairroEntregaEl.value] !== undefined) {
        taxaEntrega = TAXAS_BAIRROS[bairroEntregaEl.value];
        taxaEntregaCarrinhoEl.textContent = formatarMoeda(taxaEntrega);
        taxaEntregaCarrinhoEl.style.color = 'var(--cor-texto-mutado)';
    } else {
        taxaEntregaCarrinhoEl.textContent = 'Selecione o bairro';
        taxaEntregaCarrinhoEl.style.color = 'var(--cor-primaria)';
    }

    const totalGeral = subtotal + taxaEntrega;
    totalCarrinhoEl.textContent = `Total ${formatarMoeda(totalGeral)}`;
    
    // Salva o total geral em uma variável global para o botão PIX, se precisar depois
    window.totalGeralPedido = totalGeral;
}

/* ==========================================================================
   4. FINALIZAÇÃO E ENVIO PARA O WHATSAPP
   ========================================================================== */

finalizarPedidoBtn.addEventListener('click', (e) => {
    e.preventDefault();

    // 1. Validações Básicas
    if (carrinho.length === 0) {
        alert('Sua sacola está vazia! Adicione produtos antes de finalizar.');
        return;
    }

    const nome = clienteNomeEl.value.trim();
    const telefone = clienteTelefoneEl.value.trim();
    const isRetirada = retiradaLocalCheckbox.checked;
    const bairro = bairroEntregaEl.value;
    const endereco = enderecoEntregaEl.value.trim();
    const pagamento = formaPagamentoEl.value;
    const troco = trocoParaInputEl.value.trim();

    if (!nome || !telefone) {
        alert('Por favor, preencha seu Nome e Telefone.');
        return;
    }

    if (!isRetirada && (!bairro || !endereco)) {
        alert('Por favor, selecione seu Bairro e preencha o Endereço completo para a entrega.');
        return;
    }

    if (!pagamento) {
        alert('Por favor, selecione a Forma de Pagamento.');
        return;
    }

    if (pagamento === 'Dinheiro' && !troco) {
        if(!confirm('Você não informou o valor para o troco. Deseja enviar o pedido assim mesmo (sem troco)?')) {
            return;
        }
    }

    // 2. Construção da Mensagem
    let msg = `Olá, Faustão Lanches! Gostaria de fazer o seguinte pedido:\n\n`;
    
    msg += `👤 *DADOS DO CLIENTE*\n`;
    msg += `Nome: ${nome}\n`;
    msg += `Telefone: ${telefone}\n\n`;
    
    msg += `🛒 *RESUMO DO PEDIDO*\n`;
    let subtotal = 0;
    
    carrinho.forEach(item => {
        const precoItemTotal = item.precoUnitario * item.quantidade;
        subtotal += precoItemTotal;
        
        msg += `▪️ *${item.quantidade}x ${item.nomeOriginal}* - ${formatarMoeda(precoItemTotal)}\n`;
        
        if (item.carne) msg += `   └ Carne: ${item.carne}\n`;
        if (item.queijo) msg += `   └ Queijo: ${item.queijo}\n`;
        if (item.batata) msg += `   └ Batata: ${item.batata}\n`;
        if (item.tamanho) msg += `   └ Tamanho: ${item.tamanho}\n`;
        if (item.sabor) msg += `   └ Sabor: ${item.sabor}\n`;
        
        if (item.adicionais && item.adicionais.length > 0) {
            msg += `   └ Adicionais:\n`;
            item.adicionais.forEach(add => {
                msg += `      + ${add.quantidade}x ${add.nome}\n`;
            });
        }
        
        if (item.observacao) msg += `   └ Obs: *${item.observacao}*\n`;
    });

    msg += `\n🛵 *ENTREGA*\n`;
    let taxaEntrega = 0;
    
    if (isRetirada) {
        msg += `Tipo: *VOU RETIRAR NO BALCÃO*\n`;
    } else {
        taxaEntrega = TAXAS_BAIRROS[bairro] || 0;
        msg += `Bairro: ${bairro}\n`;
        msg += `Endereço: ${endereco}\n`;
        msg += `Taxa de Entrega: ${formatarMoeda(taxaEntrega)}\n`;
    }

    msg += `\n💳 *PAGAMENTO*\n`;
    msg += `Forma: *${pagamento}*\n`;
    if (pagamento === 'Dinheiro' && troco) {
        msg += `Troco para: R$ ${troco}\n`;
    }

    const totalFinal = subtotal + taxaEntrega;
    msg += `\n====================\n`;
    msg += `💰 *TOTAL A PAGAR: ${formatarMoeda(totalFinal)}*\n`;
    msg += `====================\n`;

    // 3. Atualiza os botões (Se for Pix, deixa link dinâmico preparado)
    const urlWhatsApp = `https://wa.me/${SEU_NUMERO_WHATSAPP}?text=${encodeURIComponent(msg)}`;
    btnPagarPixEl.href = `pix.html?valor=${totalFinal.toFixed(2)}&mensagem=${encodeURIComponent(msg)}`;

    // 4. Envia o usuário pro Zap!
    salvarPerfilCliente();
    window.open(urlWhatsApp, '_blank');
});

/* ==========================================================================
   5. LISTENERS DE EVENTOS DE FORMULÁRIO
   ========================================================================== */
retiradaLocalCheckbox.addEventListener('change', atualizarCamposEntrega);
bairroEntregaEl.addEventListener('change', () => {
    salvarPerfilCliente();
    if(typeof atualizarCarrinhoUI === 'function') atualizarCarrinhoUI();
});
formaPagamentoEl.addEventListener('change', controlarVisibilidadeTroco);

clienteNomeEl.addEventListener('input', salvarPerfilCliente);
clienteTelefoneEl.addEventListener('input', salvarPerfilCliente);
enderecoEntregaEl.addEventListener('input', salvarPerfilCliente);