/* ==========================================================================
   DADOS: FAUSTÃO LANCHES
   Este arquivo contém todas as configurações de produtos, categorias,
   adicionais e taxas de entrega por bairro.
   ========================================================================== */

// Número oficial do WhatsApp para receber os pedidos
const SEU_NUMERO_WHATSAPP = '5524998706460'; 

/* ==========================================================================
   1. TAXAS DE ENTREGA E BAIRROS
   ========================================================================== */
const TAXAS_BAIRROS = {
    "Açude": 5.00, "Aero Clube": 6.50, "Água Limpa": 7.00, "Área Rural de Volta Redonda": 10.00,
    "Aterrado": 4.00, "Barreira Cravo": 6.00, "Bela Vista": 5.50, "Belmonte": 7.50,
    "Belo Horizonte": 6.00, "Bom Jesus": 5.00, "Brasilândia": 8.00, "Caieira": 7.00,
    "Cailândia": 7.00, "Candelária": 4.50, "Casa de Pedra": 6.50, "Centro": 3.00, 
    "Cidade Nova": 5.00, "Colorado": 7.00, "Conforto": 4.00, "Coqueiros": 5.50, 
    "Dom Bosco": 6.00, "Duzentos e Quarenta e Nove": 4.00, "Eldorado": 7.00, 
    "Eucaliptal": 5.00, "Jardim Amália": 4.00, "Jardim Belvedere": 6.00, 
    "Jardim Cidade do Aço": 5.00, "Jardim Esperança": 7.00, "Jardim Europa": 6.50, 
    "Jardim Normandia": 5.50, "Jardim Padre Josimo Tavares": 8.00, "Jardim Paraíba": 4.50, 
    "Jardim Ponte Alta": 7.50, "Jardim Primavera": 5.00, "Jardim Suíça": 9.00, 
    "Jardim Tiradentes": 8.50, "Jardim Veneza": 6.00, "Jardim Vila Rica - Tiradentes": 5.00,
    "Laranjal": 4.00, "Limoeiro": 8.00, "Mariana Torres": 7.00, "Minerlândia": 6.00,
    "Mirante do Vale": 7.00, "Monte Castelo": 5.00, "Morada do Campo": 8.50,
    "Morro da Conquista": 6.00, "Morro São Carlos": 5.50, "Niterói": 4.00,
    "Nossa Senhora das Graças": 4.50, "Nova Esperança": 7.00, "Nova Primavera": 6.50,
    "Nova São Luiz": 5.00, "Padre Josino": 8.00, "Parque das Ilhas": 9.00, 
    "Parque Vitória": 8.00, "Pinto da Serra": 7.00, "Ponte Alta": 6.00, 
    "Retiro": 5.00, "Rio das Flores": 12.00, "Roma": 7.00, "Rústico": 9.50, 
    "San Remo": 8.00, "Santa Cruz": 5.00, "Santa Cruz II": 5.50, "Santa Inês": 6.00,
    "Santa Rita do Zarur": 7.00, "Santa Teresa": 4.50, "Santo Agostinho": 3.50,
    "São Carlos": 6.00, "São Cristóvão": 5.00, "São Geraldo": 4.00, "São João": 4.00, 
    "São João Batista": 4.50, "São Lucas": 5.00, "São Luís": 5.50, "São Sebastião": 6.00, 
    "Sessenta": 3.00, "Siderlândia": 7.00, "Siderópolis": 6.50, "Sidervile": 7.00,
    "Três Poços": 8.00, "Vale Verde": 9.00, "Vila Americana": 4.00, "Vila Brasília": 5.00, 
    "Vila Mury": 6.00, "Vila Rica": 5.00, "Vila Rica Ouro Verde": 5.50,
    "Vila Santa Cecília": 3.50, "Voldac": 4.00, "Volta Grande": 6.00, "Volta Grande II": 6.50
};
const TAXA_PADRAO = 0.00;
const LISTA_BAIRROS = Object.keys(TAXAS_BAIRROS).sort();

/* ==========================================================================
   2. CATEGORIAS DE PRODUTOS
   ========================================================================== */
const categoriasMap = {
    'hamburgueres': 'hamburgueres',
    'lanches-especiais': 'lanches-especiais',
    'porcoes': 'porcoes',
    'bebidas': 'bebidas'
};

const categoriasDisplayNameMap = {
    'hamburgueres': 'Hambúrgueres',
    'lanches-especiais': 'Lanches Especiais',
    'porcoes': 'Porções',
    'bebidas': 'Bebidas'
};

/* ==========================================================================
   3. ADICIONAIS DISPONÍVEIS (PARA OS LANCHES E PORÇÕES)
   ========================================================================== */
const adicionaisDisponiveis = [
    { nome: 'Bacon', preco: 4.00, id: 'adicional-bacon' },
    { nome: 'Carne 56g', preco: 3.00, id: 'adicional-carne56g' },
    { nome: 'Picanha 120g', preco: 6.00, id: 'adicional-picanha120g' },
    { nome: 'Cheddar', preco: 2.00, id: 'adicional-cheddar' },
    { nome: 'Catupiry', preco: 4.00, id: 'adicional-catupiry' },
    { nome: 'Cebola', preco: 2.00, id: 'adicional-cebola' },
    { nome: 'Ovo', preco: 2.00, id: 'adicional-ovo' },
    { nome: 'Ovo de Codorna', preco: 1.00, id: 'adicional-ovocodorna' }
];

/* ==========================================================================
   4. LISTA COMPLETA DE PRODUTOS
   ========================================================================== */
const produtosData = [
    // --- HAMBÚRGUERES CLÁSSICOS ---
    { id: 'hamburguer-bovino', categoria: 'hamburgueres', nome: 'Hambúrguer', imagem: 'assets/hamburguer_bovino.webp', descricao: 'Pão, Carne, Presunto, Queijo.', opcoes: { carne: [ { tipo: 'Bovino', preco: 10.00, selected: true }, { tipo: 'Artesanal', preco: 12.00 } ], queijo: [ { tipo: 'Cheddar', selected: true }, { tipo: 'Catupiry' } ], batata: [ { tipo: 'Palha', preco: 0.00, selected: true }, { tipo: 'Frita', preco: 0.00 } ], podeTerAdicionais: true }, observacao: true, precoBase: 10.00 },
    { id: 'xburguer', categoria: 'hamburgueres', nome: 'X BURGUER', imagem: 'assets/hamburguer_bovino.webp', descricao: 'Pão, Carne, Presunto, Queijo.', opcoes: { carne: [ { tipo: 'Bovino', preco: 12.00, selected: true }, { tipo: 'Artesanal', preco: 14.00 } ], queijo: [ { tipo: 'Cheddar', selected: true }, { tipo: 'Catupiry' } ], batata: [ { tipo: 'Palha', preco: 0.00, selected: true }, { tipo: 'Frita', preco: 0.00 } ], podeTerAdicionais: true }, observacao: true, precoBase: 12.00 },
    { id: 'xsalada', categoria: 'hamburgueres', nome: 'X SALADA', imagem: 'assets/hamburguer_bovino.webp', descricao: 'Pão, Carne, Presunto, Queijo, Alface, Tomate.', opcoes: { carne: [ { tipo: 'Bovino', preco: 13.00, selected: true }, { tipo: 'Artesanal', preco: 15.00 } ], queijo: [ { tipo: 'Cheddar', selected: true }, { tipo: 'Catupiry' } ], batata: [ { tipo: 'Palha', preco: 0.00, selected: true }, { tipo: 'Frita', preco: 0.00 } ], podeTerAdicionais: true }, observacao: true, precoBase: 13.00 },
    { id: 'xegg', categoria: 'hamburgueres', nome: 'X EGG', imagem: 'assets/hamburguer_bovino.webp', descricao: 'Pão, Carne, Presunto, Queijo, Ovo.', opcoes: { carne: [ { tipo: 'Bovino', preco: 13.00, selected: true }, { tipo: 'Artesanal', preco: 15.00 } ], queijo: [ { tipo: 'Cheddar', selected: true }, { tipo: 'Catupiry' } ], batata: [ { tipo: 'Palha', preco: 0.00, selected: true }, { tipo: 'Frita', preco: 0.00 } ], podeTerAdicionais: true }, observacao: true, precoBase: 13.00 },
    { id: 'xbacon', categoria: 'hamburgueres', nome: 'X BACON', imagem: 'assets/hamburguer_bovino.webp', descricao: 'Pão, Carne, Presunto, Queijo, Bacon.', opcoes: { carne: [ { tipo: 'Bovino', preco: 15.00, selected: true }, { tipo: 'Artesanal', preco: 16.00 } ], queijo: [ { tipo: 'Cheddar', selected: true }, { tipo: 'Catupiry' } ], batata: [ { tipo: 'Palha', preco: 0.00, selected: true }, { tipo: 'Frita', preco: 0.00 } ], podeTerAdicionais: true }, observacao: true, precoBase: 15.00 },
    { id: 'xeggsalada', categoria: 'hamburgueres', nome: 'X EGG SALADA', imagem: 'assets/hamburguer_bovino.webp', descricao: 'Pão, Carne, Presunto, Queijo, Alface, Tomate, Ovo.', opcoes: { carne: [ { tipo: 'Bovino', preco: 16.00, selected: true }, { tipo: 'Artesanal', preco: 16.00 } ], queijo: [ { tipo: 'Cheddar', selected: true }, { tipo: 'Catupiry' } ], batata: [ { tipo: 'Palha', preco: 0.00, selected: true }, { tipo: 'Frita', preco: 0.00 } ], podeTerAdicionais: true }, observacao: true, precoBase: 16.00 },
    { id: 'xsaladabacon', categoria: 'hamburgueres', nome: 'X SALADA BACON', imagem: 'assets/hamburguer_bovino.webp', descricao: 'Pão, Carne, Presunto, Queijo, Alface, Tomate, Bacon.', opcoes: { carne: [ { tipo: 'Bovino', preco: 18.00, selected: true }, { tipo: 'Artesanal', preco: 18.00 } ], queijo: [ { tipo: 'Cheddar', selected: true }, { tipo: 'Catupiry' } ], batata: [ { tipo: 'Palha', preco: 0.00, selected: true }, { tipo: 'Frita', preco: 0.00 } ], podeTerAdicionais: true }, observacao: true, precoBase: 18.00 },
    { id: 'xeggsaladabacon', categoria: 'hamburgueres', nome: 'X EGG SALADA BACON', imagem: 'assets/hamburguer_bovino.webp', descricao: 'Pão, Carne, Presunto, Queijo, Ovo, Alface, Tomate, Bacon.', opcoes: { carne: [ { tipo: 'Bovino', preco: 18.00, selected: true }, { tipo: 'Artesanal', preco: 20.00 } ], queijo: [ { tipo: 'Cheddar', selected: true }, { tipo: 'Catupiry' } ], batata: [ { tipo: 'Palha', preco: 0.00, selected: true }, { tipo: 'Frita', preco: 0.00 } ], podeTerAdicionais: true }, observacao: true, precoBase: 18.00 },
    { id: 'xeggbacon', categoria: 'hamburgueres', nome: 'X EGG BACON', imagem: 'assets/hamburguer_bovino.webp', descricao: 'Pão, Carne, Presunto, Queijo, Ovo, Bacon.', opcoes: { carne: [ { tipo: 'Bovino', preco: 17.00, selected: true }, { tipo: 'Artesanal', preco: 18.00 } ], queijo: [ { tipo: 'Cheddar', selected: true }, { tipo: 'Catupiry' } ], batata: [ { tipo: 'Palha', preco: 0.00, selected: true }, { tipo: 'Frita', preco: 0.00 } ], podeTerAdicionais: true }, observacao: true, precoBase: 17.00 },
    { id: 'xtudo', categoria: 'hamburgueres', nome: 'X TUDO', imagem: 'assets/hamburguer_bovino.webp', descricao: 'Pão, Carne, Presunto, Queijo, Alface, Tomate, Ovo, Bacon.', opcoes: { carne: [ { tipo: 'Bovino', preco: 20.00, selected: true }, { tipo: 'Artesanal', preco: 22.00 } ], queijo: [ { tipo: 'Cheddar', selected: true }, { tipo: 'Catupiry' } ], batata: [ { tipo: 'Palha', preco: 0.00, selected: true }, { tipo: 'Frita', preco: 0.00 } ], podeTerAdicionais: true }, observacao: true, precoBase: 20.00 },
    { id: 'tudao', categoria: 'hamburgueres', nome: 'TUDÃO', imagem: 'assets/hamburguer_bovino.webp', descricao: 'Pão, 2 Carnes, 2 Queijos, 2 Presuntos, Ovo, Bacon.', opcoes: { carne: [ { tipo: 'Bovino', preco: 23.00, selected: true }, { tipo: 'Artesanal', preco: 27.00 } ], queijo: [ { tipo: 'Cheddar', selected: true }, { tipo: 'Catupiry' } ], batata: [ { tipo: 'Palha', preco: 0.00, selected: true }, { tipo: 'Frita', preco: 0.00 } ], podeTerAdicionais: true }, observacao: true, precoBase: 23.00 },
    { id: 'faminto', categoria: 'hamburgueres', nome: 'FAMINTO', imagem: 'assets/hamburguer_bovino.webp', descricao: 'Pão, 3 Carnes, 3 Ovos, Bacon, 3 Queijos, 3 Presuntos, Alface, Tomate, Milho, Ovo de Codorna, Batata Frita.', opcoes: { carne: [ { tipo: 'Bovino', preco: 27.00, selected: true }, { tipo: 'Artesanal', preco: 35.00 } ], queijo: [ { tipo: 'Cheddar', selected: true }, { tipo: 'Catupiry' } ], batata: [ { tipo: 'Palha', preco: 0.00, selected: true }, { tipo: 'Frita', preco: 0.00 } ], podeTerAdicionais: true }, observacao: true, precoBase: 27.00 },

    // --- LANCHES ESPECIAIS ---
    { id: 'triplox', categoria: 'lanches-especiais', nome: 'TRIPLO X', imagem: 'assets/hamburguer_bovino.webp', descricao: 'Pão, 3 carnes, 3 queijos.', opcoes: { carne: [ { tipo: 'Bovino', preco: 18.00, selected: true }, { tipo: 'Artesanal', preco: 22.00 } ], queijo: [ { tipo: 'Cheddar', selected: true }, { tipo: 'Catupiry' } ], batata: [ { tipo: 'Palha', preco: 0.00, selected: true }, { tipo: 'Frita', preco: 0.00 } ], podeTerAdicionais: true }, observacao: true, precoBase: 18.00 },
    { id: 'doubletudo', categoria: 'lanches-especiais', nome: 'DOUBLE TUDO', imagem: 'assets/hamburguer_bovino.webp', descricao: 'Pão, 2 carnes, 2 queijos, 2 presuntos, ovo, alface e tomate.', opcoes: { carne: [ { tipo: 'Bovino', preco: 18.00, selected: true }, { tipo: 'Artesanal', preco: 20.00 } ], queijo: [ { tipo: 'Cheddar', selected: true }, { tipo: 'Catupiry' } ], batata: [ { tipo: 'Palha', preco: 0.00, selected: true }, { tipo: 'Frita', preco: 0.00 } ], podeTerAdicionais: true }, observacao: true, precoBase: 18.00 },

    // --- PORÇÕES ---
    { id: 'fritas-cheddar', categoria: 'porcoes', nome: 'PORÇÃO BATATA Cheddar', imagem: 'assets/porcao_batata_cheddar.webp', descricao: 'Batata frita crocante, servida com muito cheddar.', observacao: true, precoBase: 15.00, opcoes: { podeTerAdicionais: true } },
    { id: 'fritas-belga', categoria: 'porcoes', nome: 'PORÇÃO BELGA', imagem: 'assets/porcao_batata_cheddar.webp', descricao: 'Batata, cheddar, catupiry, queijo ralado e bacon.', observacao: true, precoBase: 30.00, opcoes: { podeTerAdicionais: true } },

    // --- BEBIDAS ---
    { id: 'agua', categoria: 'bebidas', nome: 'ÁGUA', imagem: 'assets/agua_sem_gas.webp', descricao: 'Refrescante, escolha o tipo.', opcoes: { tipoAgua: [ { tipo: 'Sem Gás', preco: 3.00, selected: true }, { tipo: 'Com Gás', preco: 3.50 } ] } , precoBase: 3.00 },
    { id: 'ativ-plus', categoria: 'bebidas', nome: 'ATIV PLUS', imagem: 'assets/ativ_plus.webp', descricao: 'Escolha o sabor ideal.', opcoes: { sabor: [ { tipo: 'Guaraná', selected: true }, { tipo: 'Guaraná e Açaí' }, { tipo: 'Laranja e Acerola' } ] }, precoBase: 2.00 },
    { id: 'guaraviton', categoria: 'bebidas', nome: 'GUARAVITON', imagem: 'assets/guaraviton.webp', descricao: 'Energia natural.', precoBase: 5.00 },
    { id: 'coca-cola', categoria: 'bebidas', nome: 'COCA-COLA', imagem: 'assets/coca_lata.webp', descricao: 'Bem gelada. Escolha o tamanho.', opcoes: { tamanho: [{ tipo: 'Lata', preco: 6.00, selected: true }, { tipo: 'KS', preco: 5.00 }, { tipo: '600ml', preco: 8.00 }, { tipo: 'Litro', preco: 10.00 }, { tipo: 'Litro PET', preco: 10.00 }, { tipo: '2L', preco: 15.00 }] }, precoBase: 6.00 },
    { id: 'limoneto', categoria: 'bebidas', nome: 'LIMONETO', imagem: 'assets/limoneto.webp', descricao: 'Refrigerante sabor limão.', precoBase: 7.00 },
    { id: 'cibal', categoria: 'bebidas', nome: 'CIBAL', imagem: 'assets/cibal_600ml.webp', descricao: 'Escolha o tamanho.', opcoes: { tamanho: [{ tipo: '600ml', preco: 6.00, selected: true }, { tipo: 'Litro', preco: 10.00 }] }, precoBase: 6.00 },
    { id: 'del-vale', categoria: 'bebidas', nome: 'DEL VALE', imagem: 'assets/del_vale.webp', descricao: 'Suco Del Valle. Escolha o sabor.', opcoes: { sabor: [{ tipo: 'Maracujá', selected: true }, { tipo: 'Uva' }, { tipo: 'Goiaba' }, { tipo: 'Pêssego' }] }, precoBase: 6.00 },
    { id: 'guarana-antarctica-2l', categoria: 'bebidas', nome: 'GUARANÁ ANTÁRTICA 2 L', imagem: 'assets/guarana_antarctica.webp', descricao: 'Para dividir com a galera.', precoBase: 10.00 },
    { id: 'mantiqueira', categoria: 'bebidas', nome: 'MANTIQUEIRA', imagem: 'assets/mantiqueira.webp', descricao: 'Escolha o tamanho.', opcoes: { tamanho: [{ tipo: '500ml', preco: 6.00, selected: true }, { tipo: '2L', preco: 10.00 }] }, precoBase: 6.00 },
    { id: 'energetico', categoria: 'bebidas', nome: 'ENERGÉTICO', imagem: 'assets/energetico.webp', descricao: 'Para dar aquele gás.', precoBase: 12.00 }
];