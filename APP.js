/**
 * ============================================================================
 * D.PEDRO SOLUÇÕES — APP.JS COMPLETO (ANGOLA)
 * Catálogo CSV Acail | ERP | Serviços | Testemunhas | Parceiros | kanawasoft.shop
 * ============================================================================
 */

const app = {
  // --------------------------------------------------------------------------
  // 1. ESTADO GLOBAL
  // --------------------------------------------------------------------------
  state: {
    currentRoute: 'home',
    searchQuery: '',
    catalogFilter: {
      categoria: 'Todos',
      emStock: false,
      fornecedor: 'Todos',
      sortBy: 'relevancia'
    },
    selectedProductId: 'SOL-PAN550-M',
    selectedProductQty: 10,
    cart: [
      { id: 'SOL-PAN550-M', qty: 10 },
      { id: 'MOB-SEC140-O', qty: 1 },
      { id: 'ACAIL-11500L1212', qty: 50 }
    ],
    quoteItems: [
      { id: 'ACAIL-411000400', qty: 12, note: 'Cortar à medida de 12m standard' },
      { id: 'SOL-PAN550-M', qty: 48, note: 'Fornecer com cablagem e conectores MC4' },
      { id: 'MOB-SEC140-O', qty: 15, note: 'Acabamento carvalho natural com calha elétrica' }
    ],
    checkoutData: {
      tipoCliente: 'B2B',
      nif: '5401123456',
      razaoSocial: 'Angola Construções & Energia, Lda.',
      email: 'compras@angolaconstrucoes.ao',
      telefone: '+244 923 456 789',
      entregaMetodo: 'expressa_viana',
      pagamentoMetodo: 'multicaixa_express',
      pagamentoTelefone: '+244 923 456 789'
    },
    lastOrderNumber: 'DPS-2026-0894',
    adminTab: 'dashboard',
    serviceCategoryFilter: 'Todos',
    kanawasoftPackage: 'business',
    kanawasoftDemoRequested: false
  },

  // --------------------------------------------------------------------------
  // 2. BASE DE DADOS
  // --------------------------------------------------------------------------
  db: {
    empresa: {
      nome: 'D.PEDRO SOLUÇÕES — Comércio e Prestação de Serviços, Lda.',
      nif: '5417289310',
      endereco: 'Polo Industrial de Viana, Rua Principal, Lote 12, Luanda, Angola',
      email: 'comercial@dpedrosolucoes.pl',
      telefoneGeral: '+244 923 456 789 / +244 912 345 678',
      telefoneB2B: '+244 222 789 012',
      whatsapp: '244923456789',
      programaAGT: '412/AGT/2026',
      mapaCoordenadas: 'https://www.google.com/maps?q=Polo+Industrial+de+Viana+Luanda+Angola'
    },

    // Catálogo CSV Acail Angola (preços sem IVA; sale_price_25pct = custo * 1.25)
    produtos: [
      // ---- ENERGIA SOLAR & MOBILIÁRIO (Curados) ----
      {
        id: 'SOL-PAN550-M',
        nome: 'Painel Solar Fotovoltaico Monocristalino 550W',
        categoria: 'Energia Solar & Kits',
        subcategoria: 'Painéis Solares',
        sku: 'SOL-PAN550-M',
        precoBase: 145000,
        unidade: 'UN',
        stock: 142,
        stockMin: 20,
        status: 'Em Stock',
        fornecedor: 'D.PEDRO Pro',
        garantia: 'Tier 1 • 25 Anos Garantia',
        avaliacao: 4.9,
        numAvaliacoes: 38,
        badge: 'Mais Vendido',
        imagem: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Painel fotovoltaico de alta eficiência 21.3% com 144 células Half-Cut. Ideal para projetos industriais e residenciais.',
        especificacoes: {
          'Potência Máxima': '550W',
          'Eficiência': '21,3%',
          'Células': '144 Half-Cut',
          'Dimensões': '2278 x 1134 x 35 mm',
          'Peso': '28.5 kg',
          'Certificação': 'IEC 61215 / ISO 9001'
        },
        tiers: [
          { min: 1, max: 9, preco: 145000 },
          { min: 10, max: 29, preco: 138000 },
          { min: 30, max: 9999, preco: 130000 }
        ]
      },
      {
        id: 'MOB-SEC140-O',
        nome: 'Secretária Executiva Ergonómica 140cm',
        categoria: 'Mobiliário Corporativo',
        subcategoria: 'Secretárias',
        sku: 'MOB-SEC140-O',
        precoBase: 280000,
        unidade: 'UN',
        stock: 64,
        stockMin: 10,
        status: 'Em Stock',
        fornecedor: 'D.PEDRO Pro',
        garantia: 'Garantia 5 Anos Estrutura',
        avaliacao: 4.8,
        numAvaliacoes: 24,
        badge: 'Corporativo',
        imagem: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Secretária executiva 140x80cm com tampo em carvalho natural, estrutura metálica reforçada e passagem de cabos integrada.',
        especificacoes: {
          'Dimensões': '1400 x 800 x 750 mm',
          'Tampo': 'Carvalho Natural 25mm',
          'Estrutura': 'Aço Carbono Pintado',
          'Passa-cabos': 'Integrado com calha elétrica',
          'Peso': '42 kg',
          'Certificação': 'ISO 9001'
        },
        tiers: [
          { min: 1, max: 4, preco: 280000 },
          { min: 5, max: 14, preco: 265000 },
          { min: 15, max: 9999, preco: 248000 }
        ]
      },
      {
        id: 'SOL-INV50K-T',
        nome: 'Inversor Solar Trifásico Industrial 50kW',
        categoria: 'Energia Solar & Kits',
        subcategoria: 'Inversores',
        sku: 'SOL-INV50K-T',
        precoBase: 605000,
        unidade: 'UN',
        stock: 12,
        stockMin: 15,
        status: 'Em Stock',
        fornecedor: 'Huawei',
        garantia: 'Huawei SUN2000 • 10 Anos',
        avaliacao: 4.9,
        numAvaliacoes: 15,
        badge: 'Industrial',
        imagem: 'https://images.unsplash.com/photo-1624397640148-949b1732bb0a?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Inversor solar trifásico Huawei SUN2000 50kW com 4 MPPT, eficiência 98.6% e monitorização Wi-Fi integrada.',
        especificacoes: {
          'Potência': '50 kW',
          'MPPT': '4 MPPT Independentes',
          'Eficiência Máx.': '98.6%',
          'Proteção': 'IP66',
          'Comunicação': 'Wi-Fi / RS485 / App',
          'Certificação': 'CE / IEC 62109'
        },
        tiers: [
          { min: 1, max: 4, preco: 605000 },
          { min: 5, max: 9, preco: 580000 },
          { min: 10, max: 9999, preco: 549000 }
        ]
      },

      // ---- CATÁLOGO CSV ACAIL ANGOLA ----
      {
        id: 'ACAIL-115000612',
        nome: 'VARÃO CONST. A500ER 6 MM C/ 12 MT',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Varões',
        sku: 'ACAIL-115000612',
        precoBase: 2338.44,
        precoCusto: 1870.75,
        unidade: 'KG',
        stock: 500,
        stockMin: 100,
        status: 'Em Stock',
        fornecedor: 'Acail Angola',
        garantia: 'Norma EN 10025-2 • Aço S275JR',
        avaliacao: 4.9,
        numAvaliacoes: 12,
        badge: 'Acail CSV',
        imagem: 'https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Varão de construção A500ER 6mm com 12 metros. Preço sem IVA (custo Acail +25% margem).',
        especificacoes: {
          'Diâmetro': '6 mm',
          'Comprimento': '12 m',
          'Aço': 'A500ER',
          'Fornecedor': 'Acail Angola',
          'Fonte': 'Tabela de Preços 2026.pdf'
        },
        tiers: [
          { min: 1, max: 99, preco: 2338.44 },
          { min: 100, max: 499, preco: 2244.90 },
          { min: 500, max: 9999, preco: 2151.36 }
        ]
      },
      {
        id: 'ACAIL-11500L0812',
        nome: 'VARÃO CONST. LD1 A500NR 8 MM C/ 12MT',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Varões',
        sku: 'ACAIL-11500L0812',
        precoBase: 1360.00,
        precoCusto: 1088.00,
        unidade: 'KG',
        stock: 800,
        stockMin: 100,
        status: 'Em Stock',
        fornecedor: 'Acail Angola',
        garantia: 'A500NR',
        avaliacao: 4.9,
        numAvaliacoes: 20,
        badge: 'Acail CSV',
        imagem: 'https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Varão de construção LD1 A500NR 8mm x 12m. Preço com margem +25%.',
        especificacoes: {
          'Diâmetro': '8 mm',
          'Comprimento': '12 m',
          'Aço': 'A500NR',
          'Fornecedor': 'Acail Angola',
          'Fonte': 'Tabela de Preços 2026.pdf'
        },
        tiers: [
          { min: 1, max: 99, preco: 1360.00 },
          { min: 100, max: 499, preco: 1305.60 },
          { min: 500, max: 9999, preco: 1251.20 }
        ]
      },
      {
        id: 'ACAIL-11500L1012',
        nome: 'VARÃO CONST. LD1 A500NR 10 MM C/ 12MT',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Varões',
        sku: 'ACAIL-11500L1012',
        precoBase: 1360.00,
        precoCusto: 1088.00,
        unidade: 'KG',
        stock: 800,
        stockMin: 100,
        status: 'Em Stock',
        fornecedor: 'Acail Angola',
        garantia: 'A500NR',
        avaliacao: 4.9,
        numAvaliacoes: 18,
        badge: 'Acail CSV',
        imagem: 'https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Varão de construção LD1 A500NR 10mm x 12m. Preço com margem +25%.',
        especificacoes: {
          'Diâmetro': '10 mm',
          'Comprimento': '12 m',
          'Aço': 'A500NR',
          'Fornecedor': 'Acail Angola',
          'Fonte': 'Tabela de Preços 2026.pdf'
        },
        tiers: [
          { min: 1, max: 99, preco: 1360.00 },
          { min: 100, max: 499, preco: 1305.60 },
          { min: 500, max: 9999, preco: 1251.20 }
        ]
      },
      {
        id: 'ACAIL-11500L1212',
        nome: 'VARÃO CONST. LD1 A500NR 12 MM C/ 12MT',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Varões',
        sku: 'ACAIL-11500L1212',
        precoBase: 1360.00,
        precoCusto: 1088.00,
        unidade: 'KG',
        stock: 920,
        stockMin: 100,
        status: 'Em Stock',
        fornecedor: 'Acail Angola',
        garantia: 'A500NR',
        avaliacao: 4.9,
        numAvaliacoes: 31,
        badge: 'Mais Vendido',
        imagem: 'https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Varão de construção LD1 A500NR 12mm x 12m. Preço com margem +25%.',
        especificacoes: {
          'Diâmetro': '12 mm',
          'Comprimento': '12 m',
          'Aço': 'A500NR',
          'Fornecedor': 'Acail Angola',
          'Fonte': 'Tabela de Preços 2026.pdf'
        },
        tiers: [
          { min: 1, max: 99, preco: 1360.00 },
          { min: 100, max: 499, preco: 1305.60 },
          { min: 500, max: 9999, preco: 1251.20 }
        ]
      },
      {
        id: 'ACAIL-11500L1612',
        nome: 'VARÃO CONST. LD1 A500NR 16 MM C/ 12MT',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Varões',
        sku: 'ACAIL-11500L1612',
        precoBase: 1360.00,
        precoCusto: 1088.00,
        unidade: 'KG',
        stock: 720,
        stockMin: 100,
        status: 'Em Stock',
        fornecedor: 'Acail Angola',
        garantia: 'A500NR',
        avaliacao: 4.8,
        numAvaliacoes: 14,
        badge: 'Acail CSV',
        imagem: 'https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Varão de construção LD1 A500NR 16mm x 12m. Preço com margem +25%.',
        especificacoes: {
          'Diâmetro': '16 mm',
          'Comprimento': '12 m',
          'Aço': 'A500NR',
          'Fornecedor': 'Acail Angola',
          'Fonte': 'Tabela de Preços 2026.pdf'
        },
        tiers: [
          { min: 1, max: 99, preco: 1360.00 },
          { min: 100, max: 499, preco: 1305.60 },
          { min: 500, max: 9999, preco: 1251.20 }
        ]
      },
      {
        id: 'ACAIL-11500L2012',
        nome: 'VARÃO CONST. LD1 A500NR 20 MM C/ 12MT',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Varões',
        sku: 'ACAIL-11500L2012',
        precoBase: 1360.00,
        precoCusto: 1088.00,
        unidade: 'KG',
        stock: 600,
        stockMin: 100,
        status: 'Em Stock',
        fornecedor: 'Acail Angola',
        garantia: 'A500NR',
        avaliacao: 4.8,
        numAvaliacoes: 10,
        badge: 'Acail CSV',
        imagem: 'https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Varão de construção LD1 A500NR 20mm x 12m.',
        especificacoes: {
          'Diâmetro': '20 mm',
          'Comprimento': '12 m',
          'Aço': 'A500NR',
          'Fornecedor': 'Acail Angola'
        },
        tiers: [
          { min: 1, max: 99, preco: 1360.00 },
          { min: 100, max: 499, preco: 1305.60 },
          { min: 500, max: 9999, preco: 1251.20 }
        ]
      },
      {
        id: 'ACAIL-12500061010',
        nome: 'ESTRIBOS 10 X 10 6mm',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Estribos',
        sku: 'ACAIL-12500061010',
        precoBase: 394.06,
        precoCusto: 315.25,
        unidade: 'UN',
        stock: 1200,
        stockMin: 200,
        status: 'Em Stock',
        fornecedor: 'Acail Angola',
        garantia: 'Aço A500ER',
        avaliacao: 4.8,
        numAvaliacoes: 9,
        badge: 'Acail CSV',
        imagem: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Estribos pré-moldados 10x10 em aço 6mm. Preço com margem +25%.',
        especificacoes: {
          'Dimensão': '10 x 10 cm',
          'Diâmetro': '6 mm',
          'Fornecedor': 'Acail Angola'
        },
        tiers: [
          { min: 1, max: 199, preco: 394.06 },
          { min: 200, max: 999, preco: 378.30 },
          { min: 1000, max: 9999, preco: 362.54 }
        ]
      },
      {
        id: 'ACAIL-12500061515',
        nome: 'ESTRIBOS 15 X 15 6mm',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Estribos',
        sku: 'ACAIL-12500061515',
        precoBase: 485.00,
        precoCusto: 388.00,
        unidade: 'UN',
        stock: 950,
        stockMin: 200,
        status: 'Em Stock',
        fornecedor: 'Acail Angola',
        garantia: 'Aço A500ER',
        avaliacao: 4.8,
        numAvaliacoes: 7,
        badge: 'Acail CSV',
        imagem: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Estribos pré-moldados 15x15 em aço 6mm.',
        especificacoes: {
          'Dimensão': '15 x 15 cm',
          'Diâmetro': '6 mm',
          'Fornecedor': 'Acail Angola'
        },
        tiers: [
          { min: 1, max: 199, preco: 485.00 },
          { min: 200, max: 999, preco: 465.60 },
          { min: 1000, max: 9999, preco: 446.20 }
        ]
      },
      {
        id: 'ACAIL-12500062020',
        nome: 'ESTRIBOS 20 X 20 6mm',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Estribos',
        sku: 'ACAIL-12500062020',
        precoBase: 636.56,
        precoCusto: 509.25,
        unidade: 'UN',
        stock: 780,
        stockMin: 150,
        status: 'Em Stock',
        fornecedor: 'Acail Angola',
        garantia: 'Aço A500ER',
        avaliacao: 4.8,
        numAvaliacoes: 6,
        badge: 'Acail CSV',
        imagem: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Estribos pré-moldados 20x20 em aço 6mm.',
        especificacoes: {
          'Dimensão': '20 x 20 cm',
          'Diâmetro': '6 mm',
          'Fornecedor': 'Acail Angola'
        },
        tiers: [
          { min: 1, max: 199, preco: 636.56 },
          { min: 200, max: 999, preco: 611.10 },
          { min: 1000, max: 9999, preco: 585.64 }
        ]
      },
      {
        id: 'ACAIL-12500062525',
        nome: 'ESTRIBOS 25 X 25 6mm',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Estribos',
        sku: 'ACAIL-12500062525',
        precoBase: 757.81,
        precoCusto: 606.25,
        unidade: 'UN',
        stock: 520,
        stockMin: 100,
        status: 'Em Stock',
        fornecedor: 'Acail Angola',
        garantia: 'Aço A500ER',
        avaliacao: 4.8,
        numAvaliacoes: 5,
        badge: 'Acail CSV',
        imagem: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Estribos pré-moldados 25x25 em aço 6mm.',
        especificacoes: {
          'Dimensão': '25 x 25 cm',
          'Diâmetro': '6 mm',
          'Fornecedor': 'Acail Angola'
        },
        tiers: [
          { min: 1, max: 99, preco: 757.81 },
          { min: 100, max: 499, preco: 727.50 },
          { min: 500, max: 9999, preco: 697.19 }
        ]
      },
      {
        id: 'ACAIL-PRO30AQ50P',
        nome: 'MALHA SOL AQ50 10 X 10 X 5 (PAINEL 6.00 X 2.40)',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Malhas Sol',
        sku: 'ACAIL-PRO30AQ50P',
        precoBase: 118937.50,
        precoCusto: 95150.00,
        unidade: 'UN',
        stock: 42,
        stockMin: 10,
        status: 'Em Stock',
        fornecedor: 'Acail Angola',
        garantia: 'Aço A500',
        avaliacao: 4.9,
        numAvaliacoes: 8,
        badge: 'Acail CSV',
        imagem: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Malha sol AQ50 10x10x5 em painel 6.00 x 2.40m.',
        especificacoes: {
          'Malha': '10x10x5',
          'Painel': '6.00 x 2.40 m',
          'Fornecedor': 'Acail Angola'
        },
        tiers: [
          { min: 1, max: 9, preco: 118937.50 },
          { min: 10, max: 49, preco: 114180.00 },
          { min: 50, max: 9999, preco: 109422.50 }
        ]
      },
      {
        id: 'ACAIL-40004830290',
        nome: 'TUBO RED. 48.3mm T. SL 1 1/2" esp. 2.9mm C/ 5.80 a 6MT',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Tubos Redondos',
        sku: 'ACAIL-40004830290',
        precoBase: 42495.00,
        precoCusto: 33996.00,
        unidade: 'UN',
        stock: 110,
        stockMin: 20,
        status: 'Em Stock',
        fornecedor: 'Acail Angola',
        garantia: 'EN 10219',
        avaliacao: 4.9,
        numAvaliacoes: 11,
        badge: 'Acail CSV',
        imagem: 'https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Tubo redondo 48.3mm 1 1/2" esp. 2.9mm c/ 5.80 a 6m.',
        especificacoes: {
          'Diâmetro': '48.3 mm',
          'Parede': '2.9 mm',
          'Comprimento': '5.80 a 6 m',
          'Fornecedor': 'Acail Angola'
        },
        tiers: [
          { min: 1, max: 19, preco: 42495.00 },
          { min: 20, max: 99, preco: 40795.20 },
          { min: 100, max: 9999, preco: 39095.40 }
        ]
      },
      {
        id: 'ACAIL-411000400',
        nome: 'TUBO QUAD. 100x100x4.00mm C/ 5.80 a 6MT',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Tubos Quadrados',
        sku: 'ACAIL-411000400',
        precoBase: 158790.00,
        precoCusto: 127032.00,
        unidade: 'UN',
        stock: 65,
        stockMin: 15,
        status: 'Em Stock',
        fornecedor: 'Acail Angola',
        garantia: 'EN 10219 / ISO 9001',
        avaliacao: 5.0,
        numAvaliacoes: 19,
        badge: 'Mais Vendido',
        imagem: 'https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Tubo quadrado 100x100x4mm c/ 5.80 a 6m em aço estrutural.',
        especificacoes: {
          'Secção': '100 x 100 mm',
          'Parede': '4.0 mm',
          'Comprimento': '5.80 a 6 m',
          'Fornecedor': 'Acail Angola'
        },
        tiers: [
          { min: 1, max: 9, preco: 158790.00 },
          { min: 10, max: 49, preco: 152438.40 },
          { min: 50, max: 9999, preco: 146086.80 }
        ]
      },
      {
        id: 'ACAIL-411000500',
        nome: 'TUBO QUAD. 100x100x5.00mm C/ 5.80 a 6MT',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Tubos Quadrados',
        sku: 'ACAIL-411000500',
        precoBase: 196887.50,
        precoCusto: 157510.00,
        unidade: 'UN',
        stock: 48,
        stockMin: 12,
        status: 'Em Stock',
        fornecedor: 'Acail Angola',
        garantia: 'EN 10219',
        avaliacao: 4.9,
        numAvaliacoes: 9,
        badge: 'Acail CSV',
        imagem: 'https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Tubo quadrado 100x100x5mm c/ 5.80 a 6m.',
        especificacoes: {
          'Secção': '100 x 100 mm',
          'Parede': '5.0 mm',
          'Comprimento': '5.80 a 6 m',
          'Fornecedor': 'Acail Angola'
        },
        tiers: [
          { min: 1, max: 9, preco: 196887.50 },
          { min: 10, max: 49, preco: 189012.00 },
          { min: 50, max: 9999, preco: 181136.50 }
        ]
      },
      {
        id: 'ACAIL-411200600',
        nome: 'TUBO QUAD. 120x120x6.00mm C/ 5.80 a 6MT',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Tubos Quadrados',
        sku: 'ACAIL-411200600',
        precoBase: 283513.75,
        precoCusto: 226811.00,
        unidade: 'UN',
        stock: 35,
        stockMin: 10,
        status: 'Em Stock',
        fornecedor: 'Acail Angola',
        garantia: 'EN 10219',
        avaliacao: 4.9,
        numAvaliacoes: 8,
        badge: 'Acail CSV',
        imagem: 'https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Tubo quadrado 120x120x6mm c/ 5.80 a 6m.',
        especificacoes: {
          'Secção': '120 x 120 mm',
          'Parede': '6.0 mm',
          'Comprimento': '5.80 a 6 m',
          'Fornecedor': 'Acail Angola'
        },
        tiers: [
          { min: 1, max: 9, preco: 283513.75 },
          { min: 10, max: 49, preco: 272173.20 },
          { min: 50, max: 9999, preco: 260832.65 }
        ]
      },
      {
        id: 'ACAIL-421000500200',
        nome: 'TUBO RECT. 100x50x2.00mm C/ 5.80 a 6MT',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Tubos Rectangulares',
        sku: 'ACAIL-421000500200',
        precoBase: 56542.50,
        precoCusto: 45234.00,
        unidade: 'UN',
        stock: 120,
        stockMin: 20,
        status: 'Em Stock',
        fornecedor: 'Acail Angola',
        garantia: 'EN 10219',
        avaliacao: 4.8,
        numAvaliacoes: 6,
        badge: 'Acail CSV',
        imagem: 'https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Tubo rectangular 100x50x2mm c/ 5.80 a 6m.',
        especificacoes: {
          'Secção': '100 x 50 mm',
          'Parede': '2.0 mm',
          'Comprimento': '5.80 a 6 m',
          'Fornecedor': 'Acail Angola'
        },
        tiers: [
          { min: 1, max: 19, preco: 56542.50 },
          { min: 20, max: 99, preco: 54280.80 },
          { min: 100, max: 9999, preco: 52019.10 }
        ]
      },
      {
        id: 'ACAIL-451SM0400',
        nome: 'TUBO CANALIZAÇÃO SM 4" (114.3x4.50mm) C/ 5.80 a 6MT',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Tubos Canalização',
        sku: 'ACAIL-451SM0400',
        precoBase: 291361.25,
        precoCusto: 233089.00,
        unidade: 'UN',
        stock: 28,
        stockMin: 8,
        status: 'Em Stock',
        fornecedor: 'Acail Angola',
        garantia: 'EN 10255',
        avaliacao: 4.9,
        numAvaliacoes: 5,
        badge: 'Acail CSV',
        imagem: 'https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Tubo de canalização SM 4" (114.3x4.50mm) c/ 5.80 a 6m.',
        especificacoes: {
          'Diâmetro': '114.3 mm (4")',
          'Parede': '4.50 mm',
          'Comprimento': '5.80 a 6 m',
          'Fornecedor': 'Acail Angola'
        },
        tiers: [
          { min: 1, max: 9, preco: 291361.25 },
          { min: 10, max: 29, preco: 279706.80 },
          { min: 30, max: 9999, preco: 268052.35 }
        ]
      },
      {
        id: 'ACAIL-4SS004015',
        nome: 'TUBO INOX 304 RED. 40x1.5MM C/6MT',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Tubos Inox',
        sku: 'ACAIL-4SS004015',
        precoBase: 138267.50,
        precoCusto: 110614.00,
        unidade: 'UN',
        stock: 36,
        stockMin: 10,
        status: 'Em Stock',
        fornecedor: 'Acail Angola',
        garantia: 'Aço Inox 304',
        avaliacao: 4.9,
        numAvaliacoes: 7,
        badge: 'Acail CSV',
        imagem: 'https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Tubo inox 304 redondo 40x1.5mm c/ 6m.',
        especificacoes: {
          'Material': 'Inox 304',
          'Diâmetro': '40 mm',
          'Parede': '1.5 mm',
          'Comprimento': '6 m',
          'Fornecedor': 'Acail Angola'
        },
        tiers: [
          { min: 1, max: 9, preco: 138267.50 },
          { min: 10, max: 29, preco: 132736.80 },
          { min: 30, max: 9999, preco: 127206.10 }
        ]
      },
      {
        id: 'ACAIL-4SS10802',
        nome: 'TUBO INOX 304 QUAD. 80x80x2MM C/6MT',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Tubos Inox',
        sku: 'ACAIL-4SS10802',
        precoBase: 561591.25,
        precoCusto: 449273.00,
        unidade: 'UN',
        stock: 18,
        stockMin: 5,
        status: 'Em Stock',
        fornecedor: 'Acail Angola',
        garantia: 'Aço Inox 304',
        avaliacao: 4.9,
        numAvaliacoes: 4,
        badge: 'Acail CSV',
        imagem: 'https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Tubo inox 304 quadrado 80x80x2mm c/ 6m.',
        especificacoes: {
          'Material': 'Inox 304',
          'Secção': '80 x 80 mm',
          'Parede': '2.0 mm',
          'Comprimento': '6 m',
          'Fornecedor': 'Acail Angola'
        },
        tiers: [
          { min: 1, max: 4, preco: 561591.25 },
          { min: 5, max: 19, preco: 539127.60 },
          { min: 20, max: 9999, preco: 516663.95 }
        ]
      },
      {
        id: 'ACAIL-5120010003',
        nome: 'CHAPA PRETA 2000 X 1000 X 3.00mm',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Chapas',
        sku: 'ACAIL-5120010003',
        precoBase: 105916.25,
        precoCusto: 84733.00,
        unidade: 'UN',
        stock: 80,
        stockMin: 20,
        status: 'Em Stock',
        fornecedor: 'Acail Angola',
        garantia: 'Aço S275JR',
        avaliacao: 4.8,
        numAvaliacoes: 15,
        badge: 'Acail CSV',
        imagem: 'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Chapa preta 2000x1000x3.00mm. Preço com margem +25%.',
        especificacoes: {
          'Dimensão': '2000 x 1000 mm',
          'Espessura': '3.00 mm',
          'Fornecedor': 'Acail Angola'
        },
        tiers: [
          { min: 1, max: 19, preco: 105916.25 },
          { min: 20, max: 79, preco: 101680.00 },
          { min: 80, max: 9999, preco: 97443.75 }
        ]
      },
      {
        id: 'ACAIL-5125012506',
        nome: 'CHAPA PRETA 2500 X 1250 X 6.00mm',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Chapas',
        sku: 'ACAIL-5125012506',
        precoBase: 330992.50,
        precoCusto: 264794.00,
        unidade: 'UN',
        stock: 44,
        stockMin: 10,
        status: 'Em Stock',
        fornecedor: 'Acail Angola',
        garantia: 'Aço S275JR',
        avaliacao: 4.9,
        numAvaliacoes: 9,
        badge: 'Acail CSV',
        imagem: 'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Chapa preta 2500x1250x6.00mm. Preço com margem +25%.',
        especificacoes: {
          'Dimensão': '2500 x 1250 mm',
          'Espessura': '6.00 mm',
          'Fornecedor': 'Acail Angola'
        },
        tiers: [
          { min: 1, max: 9, preco: 330992.50 },
          { min: 10, max: 29, preco: 317752.80 },
          { min: 30, max: 9999, preco: 304513.10 }
        ]
      },
      {
        id: 'ACAIL-5130015004',
        nome: 'CHAPA PRETA 3000 X 1500 X 4.00mm',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Chapas',
        sku: 'ACAIL-5130015004',
        precoBase: 317747.50,
        precoCusto: 254198.00,
        unidade: 'UN',
        stock: 30,
        stockMin: 8,
        status: 'Em Stock',
        fornecedor: 'Acail Angola',
        garantia: 'Aço S275JR',
        avaliacao: 4.9,
        numAvaliacoes: 6,
        badge: 'Acail CSV',
        imagem: 'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Chapa preta 3000x1500x4.00mm. Preço com margem +25%.',
        especificacoes: {
          'Dimensão': '3000 x 1500 mm',
          'Espessura': '4.00 mm',
          'Fornecedor': 'Acail Angola'
        },
        tiers: [
          { min: 1, max: 9, preco: 317747.50 },
          { min: 10, max: 29, preco: 305037.60 },
          { min: 30, max: 9999, preco: 292327.70 }
        ]
      },
      {
        id: 'ACAIL-5120010010',
        nome: 'CHAPA PRETA 2000 X 1000 X 10.00mm',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Chapas',
        sku: 'ACAIL-5120010010',
        precoBase: 353053.75,
        precoCusto: 282443.00,
        unidade: 'UN',
        stock: 25,
        stockMin: 8,
        status: 'Em Stock',
        fornecedor: 'Acail Angola',
        garantia: 'Aço S275JR',
        avaliacao: 4.9,
        numAvaliacoes: 5,
        badge: 'Acail CSV',
        imagem: 'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Chapa preta 2000x1000x10.00mm.',
        especificacoes: {
          'Dimensão': '2000 x 1000 mm',
          'Espessura': '10.00 mm',
          'Fornecedor': 'Acail Angola'
        },
        tiers: [
          { min: 1, max: 9, preco: 353053.75 },
          { min: 10, max: 29, preco: 338931.60 },
          { min: 30, max: 9999, preco: 324809.45 }
        ]
      },
      {
        id: 'ACAIL-5020010001',
        nome: 'CHAPA POLIDA 2000 X 1000 X 1.00mm',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Chapas',
        sku: 'ACAIL-5020010001',
        precoBase: 27125.00,
        precoCusto: 21700.00,
        unidade: 'UN',
        stock: 70,
        stockMin: 15,
        status: 'Em Stock',
        fornecedor: 'Acail Angola',
        garantia: 'Aço Polido',
        avaliacao: 4.7,
        numAvaliacoes: 5,
        badge: 'Acail CSV',
        imagem: 'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Chapa polida 2000x1000x1.00mm.',
        especificacoes: {
          'Dimensão': '2000 x 1000 mm',
          'Espessura': '1.00 mm',
          'Fornecedor': 'Acail Angola'
        },
        tiers: [
          { min: 1, max: 19, preco: 27125.00 },
          { min: 20, max: 99, preco: 26040.00 },
          { min: 100, max: 9999, preco: 24955.00 }
        ]
      },

      // ---- CATÁLOGO DE FORNECEDORES INTERNACIONAIS (preços sujeitos a confirmação) ----
      {
        id: 'PAT-BAT-LFP-01', nome: 'Bateria de Lítio — linha Pattern Battery', categoria: 'Energia Solar & Kits',
        subcategoria: 'Baterias de Lítio', sku: 'PAT-BAT-LFP-01', precoBase: 0, precoMinVenda: 475, precoMaxVenda: 862.5,
        moedaPreco: 'USD', precoSobConsulta: false, unidade: 'UN', stock: 0, stockMin: 0, status: 'Cotação ao fornecedor',
        fornecedor: 'Pattern Battery', garantia: 'Garantia indicada pelo fornecedor: 5 anos',
        imagem: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Faixa de aquisição indicada: USD 380–690/un. Preço de venda indicativo calculado com margem de 25%; confirmar modelo, capacidade, disponibilidade e transporte.',
        especificacoes: { 'Preço de aquisição': 'USD 380–690/un', 'Preço de venda indicativo': 'USD 475–862,50/un (+25%)', 'MOQ': '50 unidades por modelo', 'Garantia': '5 anos', 'Estado': 'Preço e modelo sujeitos a confirmação' },
        tiers: [], cotacaoObrigatoria: true, origemPreco: 'Proposta comercial Pattern Battery'
      },
      {
        id: 'PAT-INV-01', nome: 'Inversor — linha Pattern Battery', categoria: 'Energia Solar & Kits',
        subcategoria: 'Inversores', sku: 'PAT-INV-01', precoBase: 0, precoMinVenda: 146.25, precoMaxVenda: 288.75,
        moedaPreco: 'USD', precoSobConsulta: false, unidade: 'UN', stock: 0, stockMin: 0, status: 'Cotação ao fornecedor',
        fornecedor: 'Pattern Battery', garantia: 'Garantia indicada pelo fornecedor: 2 anos',
        imagem: 'https://images.unsplash.com/photo-1624397640148-949b1732bb0a?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Faixa de aquisição indicada: USD 117–231/un. Venda indicativa com margem de 25%; potência e especificação do modelo por confirmar.',
        especificacoes: { 'Preço de aquisição': 'USD 117–231/un', 'Preço de venda indicativo': 'USD 146,25–288,75/un (+25%)', 'MOQ': '50 unidades por modelo', 'Garantia': '2 anos', 'Estado': 'Modelo sujeito a confirmação' },
        tiers: [], cotacaoObrigatoria: true, origemPreco: 'Proposta comercial Pattern Battery'
      },
      {
        id: 'SIL-PORC-01', nome: 'Porcelanato / revestimento cerâmico — Silverado Ceramics', categoria: 'Construção & Acabamentos',
        subcategoria: 'Porcelanato', sku: 'SIL-PORC-01', precoBase: 0, precoMinVenda: 4.4375, precoMaxVenda: 6.25,
        moedaPreco: 'USD', precoSobConsulta: false, unidade: 'm²', stock: 0, stockMin: 0, status: 'Cotação ao fornecedor',
        fornecedor: 'Silverado Ceramics', garantia: 'Condições e conformidade a confirmar por referência',
        imagem: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Preço FOB Índia indicado: USD 3,55–5,00/m². Venda indicativa com margem de 25%, sem frete, seguro, direitos aduaneiros ou impostos de importação.',
        especificacoes: { 'Preço FOB aquisição': 'USD 3,55–5,00/m²', 'Preço de venda indicativo': 'USD 4,4375–6,25/m² (+25%)', 'MOQ': 'Contentor de 28 toneladas', 'Pagamento': '30% adiantamento + 70% antes do carregamento', 'Incoterm': 'FOB Índia', 'Estado': 'Frete e custo posto em Luanda por calcular' },
        tiers: [], cotacaoObrigatoria: true, origemPreco: 'Cotação comercial Silverado Ceramics'
      },
      {
        id: 'MUST-ESS-01', nome: 'Sistema de armazenamento de energia solar — MUST Energy', categoria: 'Energia Solar & Kits',
        subcategoria: 'Armazenamento de Energia', sku: 'MUST-ESS-01', precoBase: 0, precoSobConsulta: true,
        unidade: 'Sistema', stock: 0, stockMin: 0, status: 'Solicitar preço e modelo', fornecedor: 'MUST Energy',
        garantia: 'A confirmar por modelo', imagem: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Linha de inversores solares, baterias e sistemas de armazenamento. O fabricante solicitou indicação dos modelos e quantidades para preparar recomendação e cotação.',
        especificacoes: { 'Linha': 'Inversores, baterias e armazenamento', 'Preço': 'Sob consulta', 'Modelo': 'A selecionar com o fabricante', 'Estado': 'Pedir catálogo técnico e cotação' },
        tiers: [], cotacaoObrigatoria: true, origemPreco: 'Contacto comercial MUST Energy'
      },
      {
        id: 'SUM-INC-01', nome: 'Central e dispositivos de deteção de incêndio — SUMRING', categoria: 'Segurança & Incêndio',
        subcategoria: 'Deteção de Incêndio', sku: 'SUM-INC-01', precoBase: 0, precoSobConsulta: true,
        unidade: 'Conjunto', stock: 0, stockMin: 0, status: 'Catálogo recebido • preço pendente', fornecedor: 'SUMRING',
        garantia: 'A confirmar', imagem: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Linha de sistemas e dispositivos de deteção de incêndio. Catálogo recebido; selecionar referências e quantidades antes de pedir preço.',
        especificacoes: { 'Linha': 'Centrais, detetores e acessórios de alarme', 'Normas/certificações indicadas': 'EN54, EN14604, CE, RoHS', 'Preço': 'Sob consulta', 'Estado': 'Referências e disponibilidade por confirmar' },
        tiers: [], cotacaoObrigatoria: true, origemPreco: 'Catálogo SUMRING 2026'
      },
      {
        id: 'XCH-CCTV-01', nome: 'Sistema de videovigilância CCTV — XCH', categoria: 'Segurança Eletrónica',
        subcategoria: 'CCTV & Videovigilância', sku: 'XCH-CCTV-01', precoBase: 0, precoSobConsulta: true,
        unidade: 'Sistema', stock: 0, stockMin: 0, status: 'Amostras disponíveis sob consulta', fornecedor: 'Xinchuangheng (XCH CCTV)',
        garantia: '1 ano indicado pelo fornecedor', imagem: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Linha de câmaras e equipamentos CCTV. O fornecedor aceita pedidos de amostras a partir de 1 unidade; não oferece exclusividade territorial.',
        especificacoes: { 'Linha': 'Câmaras e equipamentos CCTV', 'Amostra mínima': '1 unidade', 'Garantia': '1 ano', 'Exclusividade territorial': 'Não disponível', 'Preço': 'Solicitar por modelo' },
        tiers: [], cotacaoObrigatoria: true, origemPreco: 'Catálogo XCH CCTV'
      },
      {
        id: 'CAP-MOB-INF-01', nome: 'Mobiliário infantil e juvenil — CAPLOONBA', categoria: 'Mobiliário Corporativo',
        subcategoria: 'Mobiliário Infantil e Juvenil', sku: 'CAP-MOB-INF-01', precoBase: 0, precoSobConsulta: true,
        unidade: 'Conjunto', stock: 0, stockMin: 0, status: 'Catálogo 2027 • preço pendente', fornecedor: 'CAPLOONBA',
        garantia: 'A confirmar por produto', imagem: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Mobiliário infantil e juvenil. Condições comerciais recebidas: EXW Turquia; 30% de adiantamento e 70% antes do carregamento. Frete para Angola calculado separadamente.',
        especificacoes: { 'Catálogo': '2027', 'Incoterm': 'EXW Turquia', 'Pagamento': '30% adiantamento + 70% antes do carregamento', 'Transporte': 'A cotar separadamente', 'Preço': 'Por referência e quantidade' },
        tiers: [], cotacaoObrigatoria: true, origemPreco: 'Catálogo comercial CAPLOONBA 2027'
      },
      {
        id: 'INT-REF-01', nome: 'Equipamentos de refrigeração industrial — INTARCON', categoria: 'Climatização & Refrigeração',
        subcategoria: 'Refrigeração Industrial', sku: 'INT-REF-01', precoBase: 0, precoSobConsulta: true,
        unidade: 'Sistema', stock: 0, stockMin: 0, status: 'Projeto e cotação sob consulta', fornecedor: 'INTARCON',
        garantia: 'A confirmar por equipamento', imagem: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Soluções de refrigeração industrial. O fornecedor solicitou informação sobre o plano de comercialização; dimensionamento e preço dependem do projeto.',
        especificacoes: { 'Linha': 'Refrigeração industrial', 'Preço': 'Sob consulta', 'Dados necessários': 'Aplicação, capacidade, temperatura e localização', 'Estado': 'Preparar especificação técnica e plano comercial' },
        tiers: [], cotacaoObrigatoria: true, origemPreco: 'Contacto comercial INTARCON'
      },
      {
        id: 'CAME-AUTO-01', nome: 'Automatização de acessos e portões — CAME', categoria: 'Segurança Eletrónica',
        subcategoria: 'Automatização de Acessos', sku: 'CAME-AUTO-01', precoBase: 0, precoSobConsulta: true,
        unidade: 'Sistema', stock: 0, stockMin: 0, status: 'Distribuição em avaliação', fornecedor: 'CAME / CAME Gulf',
        garantia: 'A confirmar por referência', imagem: 'https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Soluções de automatização de acessos e portões. O contacto foi encaminhado para a equipa CAME Gulf para avaliação de distribuição em Angola.',
        especificacoes: { 'Linha': 'Automatização de acessos', 'Canal comercial': 'CAME Gulf', 'Preço': 'Sob consulta', 'Estado': 'Referências e condições de distribuição por confirmar' },
        tiers: [], cotacaoObrigatoria: true, origemPreco: 'Encaminhamento comercial CAME Gulf'
      },
    ],

    // Encomendas e ERP (mantido igual ao anterior)
    encomendas: [
      {
        id: 'DPS-2026-0894',
        data: '17 Dez 2026',
        dataEntrega: '18 Dez 2026 (09:00 – 16:00)',
        cliente: 'Angola Construções & Energia, Lda.',
        nif: '5401123456',
        email: 'compras@angolaconstrucoes.ao',
        telefone: '+244 923 456 789',
        endereco: 'Polo Industrial de Viana, Rua Principal, Lote 12, Luanda',
        pagamento: 'Multicaixa Express',
        subtotal: 1824562,
        desconto: 70000,
        iva: 255438,
        total: 2080000,
        estado: 'Em Transporte (Viana → Luanda)',
        etapaActual: 3,
        faturaNumero: 'FR AGT2026/0894',
        hashCertificacao: 'xKSp-Hash-AGT-2026-9941A',
        itens: [
          { sku: 'SOL-PAN550-M', descricao: '10x Painel Solar Monocristalino 550W', qty: 10, precoUnit: 138000, total: 1380000 },
          { sku: 'MOB-SEC140-O', descricao: '1x Secretária Executiva Ergonómica 140cm', qty: 1, precoUnit: 280000, total: 280000 },
          { sku: 'ACAIL-411000400', descricao: '1x Tubo Quad. 100x100x4.00mm (6m)', qty: 1, precoUnit: 420000, total: 420000 }
        ]
      },
      {
        id: 'DPS-2026-0841',
        data: '04 Dez 2026',
        cliente: 'Angola Construções & Energia, Lda.',
        total: 1700000,
        estado: 'Entregue',
        etapaActual: 4,
        faturaNumero: 'FR AGT2026/0841',
        itensResumo: '25x Tubo de Aço Quadrado 100x100'
      },
      {
        id: 'DPS-2026-0792',
        data: '19 Nov 2026',
        cliente: 'Angola Construções & Energia, Lda.',
        total: 1210000,
        estado: 'Entregue',
        etapaActual: 4,
        faturaNumero: 'FR AGT2026/0792',
        itensResumo: '2x Inversor Solar Híbrido 5kW'
      }
    ],

    cotacoesERP: [
      {
        id: 'COT-2026-501',
        cliente: 'Angola Construções & Energia, Lda.',
        nif: '5401123456',
        email: 'compras@angolaconstrucoes.ao',
        telefone: 'Eng. Pedro Manuel • +244 923 456 789',
        itens: 'Tubo Quad. 100x100x4mm (12 un), Painel Solar 550W (48 un), Secretária (15 un)',
        valorEstimado: 'Sob Consulta',
        estado: 'Pendente',
        data: 'Há 14 min'
      },
      {
        id: 'COT-2026-502',
        cliente: 'Metalgás Luanda, S.A.',
        nif: '5402289104',
        email: 'engenharia@metalgas.ao',
        telefone: '+244 912 333 444',
        itens: 'Chapa de Aço 6mm (20 un), Tubo Quadrado 100x100 (50 un)',
        valorEstimado: 'Sob Consulta',
        estado: 'Pendente',
        data: 'Há 2 horas'
      },
      {
        id: 'COT-2026-503',
        cliente: 'Soluções Solares do Bengo',
        nif: '5409931822',
        email: 'info@solaresbengo.ao',
        telefone: '+244 923 888 111',
        itens: 'Inversor Trifásico 50kW (3 un), Painel Solar 550W (120 un)',
        valorEstimado: 'Kz 14.250.000',
        estado: 'Respondida',
        data: 'Ontem'
      }
    ],

    mensagensCRM: [
      {
        id: 1,
        remetente: 'Eng. Pedro Manuel (Angola Construções)',
        assunto: 'Pedido de cotação para obra em Viana',
        hora: 'Há 14 min',
        estado: 'Nova',
        tipo: 'email'
      },
      {
        id: 2,
        remetente: 'Dra. Maria Antónia (Clínica Luanda)',
        assunto: 'Orçamento para mobiliário de escritório',
        hora: 'Há 1 h',
        estado: 'Nova',
        tipo: 'phone'
      },
      {
        id: 3,
        remetente: 'José Carlos (Solar Benguela)',
        assunto: 'Dúvida técnica sobre Inversor 50kW',
        hora: 'Há 3 h',
        estado: 'Nova',
        tipo: 'user'
      }
    ],

    // ---- NOVOS MÓDULOS: SERVIÇOS, PORTFÓLIO, PARCEIROS, KANAWASOFT ----
    servicos: [
      {
        id: 'SRV-01',
        titulo: 'Iluminação Pública Solar — Viana, Luanda',
        categoria: 'Iluminação & Energia',
        cliente: 'Administração Municipal de Viana',
        ano: '2025',
        resumo: 'Instalação de 45 postes solares autónomos de 80W LED com baterias de lítio em zonas críticas de Viana.',
        resultados: 'Redução de 72% no custo energético; 4.200 residentes beneficiados.',
        imagem: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80',
        destaque: true
      },
      {
        id: 'SRV-02',
        titulo: 'Estruturas Metálicas Industriais — Benguela',
        categoria: 'Estruturas & Siderurgia',
        cliente: 'Metalgás Luanda, S.A.',
        ano: '2024',
        resumo: 'Fornecimento e montagem de 18 toneladas de tubos quadrados e vigas HEB para pavilhão industrial.',
        resultados: 'Prazo cumprido em 28 dias; certificação ISO 9001.',
        imagem: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
        destaque: true
      },
      {
        id: 'SRV-03',
        titulo: 'Mobiliário Corporativo — Clínica Luanda',
        categoria: 'Mobiliário Corporativo',
        cliente: 'Clínica Sagrada Esperança',
        ano: '2025',
        resumo: 'Fornecimento de 120 secretárias executivas e cadeiras ergonómicas para escritórios clínicos.',
        resultados: 'Entrega em 10 dias; faturação AGT certificada.',
        imagem: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=600&q=80',
        destaque: false
      },
      {
        id: 'SRV-04',
        titulo: 'Sistema Solar Híbrido 50kW — Huambo',
        categoria: 'Iluminação & Energia',
        cliente: 'Consórcio Agro-Huambo',
        ano: '2024',
        resumo: 'Implementação de 3 inversores trifásicos 50kW e 120 painéis solares 550W com monitorização remota.',
        resultados: 'Autonomia de 98%; poupança anual de Kz 18M.',
        imagem: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80',
        destaque: true
      }
    ],

    testemunhas: [
      {
        id: 'TST-01',
        empresa: 'Angola Construções & Energia, Lda.',
        responsavel: 'Eng. Pedro Manuel — Diretor de Obras',
        cargo: 'Cliente B2B desde 2022',
        texto: 'A plataforma ERP e o catálogo Acail integrado permitiram-nos fechar cotações em 2 horas. A fatura AGT sai automaticamente.',
        imagem: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
      },
      {
        id: 'TST-02',
        empresa: 'Metalgás Luanda, S.A.',
        responsavel: 'Dra. Maria Antónia — Diretora de Compras',
        cargo: 'Cliente B2B desde 2021',
        texto: 'A qualidade dos tubos e chapas Acail é impecável. O stock em Viana permitiu entrega em 24h para a nossa obra.',
        imagem: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80'
      },
      {
        id: 'TST-03',
        empresa: 'Soluções Solares do Bengo',
        responsavel: 'José Carlos — CEO',
        cargo: 'Parceiro Técnico desde 2023',
        texto: 'Os inversores 50kW e o suporte técnico 24h fazem toda a diferença nos projetos de energia solar no interior.',
        imagem: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
      }
    ],

    parceiros: [
      { nome: 'Acail Angola', tipo: 'Fornecedor Siderurgia', logo: 'ACAIL', cor: '#DC2626' },
      { nome: 'MUST Energy', tipo: 'Inversores, baterias e armazenamento • cotação pendente', logo: 'MUST', cor: '#EA580C' },
      { nome: 'SUMRING', tipo: 'Deteção de incêndio • catálogo recebido', logo: 'SUMRING', cor: '#DC2626' },
      { nome: 'Xinchuangheng (XCH CCTV)', tipo: 'Videovigilância CCTV • amostras sob consulta', logo: 'XCH', cor: '#2563EB' },
      { nome: 'Pattern Battery', tipo: 'Baterias e inversores • faixas de preço recebidas', logo: 'PATTERN', cor: '#16A34A' },
      { nome: 'Silverado Ceramics', tipo: 'Porcelanato • cotação FOB Índia', logo: 'SILVERADO', cor: '#7C3AED' },
      { nome: 'CAPLOONBA', tipo: 'Mobiliário infantil e juvenil • catálogo 2027', logo: 'CAPLOONBA', cor: '#9333EA' },
      { nome: 'INTARCON', tipo: 'Refrigeração industrial • projeto sob consulta', logo: 'INTARCON', cor: '#0F766E' },
      { nome: 'CAME / CAME Gulf', tipo: 'Automatização de acessos • distribuição em avaliação', logo: 'CAME', cor: '#0F172A' },
      { nome: 'Sogeplast Angola', tipo: 'Fornecedor local • mínimo de compra informado', logo: 'SOGEPLAST', cor: '#0891B2' },
      { nome: 'Walax', tipo: 'Potencial parceiro • avaliação de distribuição', logo: 'WALAX', cor: '#475569' },
      { nome: 'HERMI', tipo: 'Potencial parceiro • oportunidades e projetos', logo: 'HERMI', cor: '#64748B' },
      { nome: 'Huawei Solar', tipo: 'Fornecedor Inversores', logo: 'HUAWEI', cor: '#EA580C' },
      { nome: 'JinkoSolar', tipo: 'Fornecedor Painéis', logo: 'JINKO', cor: '#16A34A' },
      { nome: 'Multicaixa Express', tipo: 'Pagamentos', logo: 'MCX', cor: '#2563EB' },
      { nome: 'AGT Angola', tipo: 'Certificação Fiscal', logo: 'AGT', cor: '#7C3AED' },
      { nome: 'kanawasoft.shop', tipo: 'Software ERP / POS', logo: 'KANAWA', cor: '#6D28D9' }
    ],

    colaboradores: [
      { nome: 'Eng. Pedro Manuel', cargo: 'Diretor Geral & Engenharia', area: 'Gestão & Projetos' },
      { nome: 'Eng. Ana Silva', cargo: 'Responsável Energia Solar', area: 'Engenharia Solar' },
      { nome: 'Dr. João Baptista', cargo: 'Gestor de Compras B2B', area: 'Siderurgia & Logística' },
      { nome: 'Dra. Rita Costa', cargo: 'Especialista ERP / kanawasoft', area: 'Software & Automação' }
    ],

    kanawasoft: {
      dominio: 'kanawasoft.shop',
      apps: [
        {
          id: 'KANA-ERP',
          nome: 'Kanawa ERP Business',
          categoria: 'ERP & Gestão',
          precoBase: 450000,
          ciclo: 'Licença / mês',
          descricao: 'Sistema ERP completo com stock, faturação AGT, cotações B2B, CRM e integração e-commerce.',
          funcionalidades: ['Stock em tempo real', 'Fatura AGT', 'CRM + WhatsApp', 'Relatórios BI']
        },
        {
          id: 'KANA-POS',
          nome: 'Kanawa POS Loja',
          categoria: 'POS & Retalho',
          precoBase: 180000,
          ciclo: 'Licença / mês',
          descricao: 'Ponto de venda rápido para lojas em Angola com Multicaixa Express e impressão de talões.',
          funcionalidades: ['Multicaixa Express', 'Impressão térmica', 'Gestão de caixa', 'Modo offline']
        },
        {
          id: 'KANA-STOCK',
          nome: 'Kanawa Stock Pro',
          categoria: 'Armazém & Logística',
          precoBase: 250000,
          ciclo: 'Licença / mês',
          descricao: 'Controlo de armazém, reservas de lote, inventário cíclico e alertas de stock mínimo.',
          funcionalidades: ['Códigos de barras', 'Lotes e validade', 'Alertas ERP', 'App móvel']
        },
        {
          id: 'KANA-SITE',
          nome: 'Kanawa Site & Loja Online',
          categoria: 'Web & E-commerce',
          precoBase: 320000,
          ciclo: 'Licença / mês',
          descricao: 'Website dinâmico com catálogo, mega menu, checkout AGT e integração com WhatsApp.',
          funcionalidades: ['Catálogo CSV', 'Checkout AGT', 'Mega menu', 'SEO Angola']
        }
      ],
      pacotes: [
        { id: 'starter', nome: 'Starter', preco: 190000, descricao: 'Ideal para pequenos negócios', itens: ['1 utilizador', 'POS básico', 'Fatura AGT', 'Suporte Email'] },
        { id: 'business', nome: 'Business', preco: 450000, descricao: 'Para PMEs em crescimento', itens: ['10 utilizadores', 'ERP completo', 'Stock + CRM', 'Suporte WhatsApp 24h'] },
        { id: 'enterprise', nome: 'Enterprise', preco: 950000, descricao: 'Grandes indústrias e multi-filial', itens: ['Utilizadores ilimitados', 'Multi-armazém', 'Integração API ERP', 'Gestor dedicado'] }
      ]
    }
  },

  // --------------------------------------------------------------------------
  // 3. MÉTODOS AUXILIARES
  // --------------------------------------------------------------------------
  getProduct(id) {
    return this.db.produtos.find(p => p.id === id);
  },

  normalizeCatalogText(value) {
    return String(value || '').normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase().trim();
  },

  getCatalogCategories() {
    return [...new Set(this.db.produtos.map(p => p.categoria).filter(Boolean))]
      .sort((a, b) => a.localeCompare(b, 'pt'));
  },

  getCatalogSuppliers() {
    return [...new Set(this.db.produtos.map(p => p.fornecedor).filter(Boolean))]
      .sort((a, b) => a.localeCompare(b, 'pt'));
  },

  formatProductPrice(product) {
    if (!product) return 'Sob consulta';
    if (product.precoMinVenda != null && product.precoMaxVenda != null) {
      return `${product.moedaPreco || 'USD'} ${product.precoMinVenda.toLocaleString('pt-AO', { minimumFractionDigits: 2, maximumFractionDigits: 4 })} – ${product.precoMaxVenda.toLocaleString('pt-AO', { minimumFractionDigits: 2, maximumFractionDigits: 4 })} / ${product.unidade}`;
    }
    if (product.precoSobConsulta || !product.precoBase) return 'Sob consulta';
    return `Kz ${product.precoBase.toLocaleString('pt-AO')}`;
  },

  requestQuoteForProduct(productId) {
    const product = this.getProduct(productId);
    if (!product) return;
    const existing = this.state.quoteItems.find(item => item.id === productId);
    if (!existing) this.state.quoteItems.push({ id: productId, qty: 1, note: 'Solicitar preço, disponibilidade, prazo e custo de entrega.' });
    this.navigate('quote');
  },

  getTierPrice(product, qty) {
    if (!product) return 0;
    if (product.tiers) {
      for (const tier of product.tiers) {
        if (qty >= tier.min && qty <= tier.max) {
          return tier.preco;
        }
      }
    }
    return product.precoBase;
  },

  calculateCartTotals(cartItems) {
    let subtotalSemIva = 0;
    let itensDetalhados = [];

    for (const item of cartItems) {
      const prod = this.getProduct(item.id);
      if (!prod) continue;
      const unitPrice = this.getTierPrice(prod, item.qty);
      const lineTotal = unitPrice * item.qty;
      subtotalSemIva += lineTotal;
      itensDetalhados.push({
        ...prod,
        qty: item.qty,
        unitPrice,
        lineTotal
      });
    }

    const fatorIva = 1.14;
    const totalComIva = subtotalSemIva;
    const baseTributavel = Math.round(totalComIva / fatorIva);
    const iva = totalComIva - baseTributavel;

    return {
      itens: itensDetalhados,
      totalGeral: totalComIva,
      baseTributavel,
      iva,
      descontoB2B: itensDetalhados.reduce((acc, it) => {
        const diff = (it.precoBase - it.unitPrice) * it.qty;
        return acc + (diff > 0 ? diff : 0);
      }, 0)
    };
  },

  updateHeaderCartBadge() {
    const totals = this.calculateCartTotals(this.state.cart);
    const count = this.state.cart.reduce((acc, i) => acc + i.qty, 0);
    const label = document.getElementById('header-cart-label');
    if (label) {
      label.textContent = `Carrinho (${count} itens) • Kz ${totals.totalGeral.toLocaleString('pt-AO')}`;
    }
  },

  // --------------------------------------------------------------------------
  // 4. NAVEGAÇÃO E AÇÕES
  // --------------------------------------------------------------------------
  navigate(route) {
    this.state.currentRoute = route;
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const isAdmin = route === 'admin';
    const header = document.getElementById('main-header');
    const footer = document.getElementById('main-footer');
    if (header) header.classList.toggle('hidden', isAdmin);
    if (footer) footer.classList.toggle('hidden', isAdmin);

    this.render();
  },

  toggleMobileMenu(forceState) {
    const menu = document.getElementById('mobile-menu');
    if (!menu) return;
    const shouldOpen = typeof forceState === 'boolean' ? forceState : menu.classList.contains('hidden');
    menu.classList.toggle('hidden', !shouldOpen);
    if (window.lucide) lucide.createIcons();
  },

  handleSearch(val) {
    this.state.searchQuery = val;
    if (this.state.currentRoute !== 'catalog' && val.trim() !== '') {
      this.navigate('catalog');
    } else {
      this.render();
    }
  },

  filterCatalog(termo) {
    this.state.searchQuery = termo;
    this.state.catalogFilter.categoria = 'Todos';
    this.navigate('catalog');
  },

  selectProduct(productId) {
    this.state.selectedProductId = productId;
    this.state.selectedProductQty = 10;
    this.navigate('product');
  },

  setSelectedProductQty(q) {
    this.state.selectedProductQty = Math.max(1, q);
    this.render();
  },

  updateCartItemQty(productId, delta) {
    const item = this.state.cart.find(i => i.id === productId);
    if (item) item.qty = Math.max(1, item.qty + delta);
    this.updateHeaderCartBadge();
    this.render();
  },

  removeCartItem(productId) {
    this.state.cart = this.state.cart.filter(i => i.id !== productId);
    this.updateHeaderCartBadge();
    this.showToast('Item removido do carrinho.', 'info');
    this.render();
  },

  addToCart(productId, qty = 1) {
    const product = this.getProduct(productId);
    if (!product || product.cotacaoObrigatoria || product.precoSobConsulta || !product.precoBase) {
      this.showToast('Este produto requer cotação ao fornecedor antes da encomenda.', 'info');
      this.requestQuoteForProduct(productId);
      return;
    }
    const existing = this.state.cart.find(i => i.id === productId);
    if (existing) existing.qty += qty;
    else this.state.cart.push({ id: productId, qty });
    this.updateHeaderCartBadge();
    this.showToast(`Produto adicionado (${qty} un) ao carrinho.`, 'success');
    this.render();
  },

  updateQuoteQty(productId, delta) {
    const item = this.state.quoteItems.find(i => i.id === productId);
    if (item) {
      item.qty = Math.max(1, item.qty + delta);
      this.render();
    }
  },

  removeQuoteItem(productId) {
    this.state.quoteItems = this.state.quoteItems.filter(i => i.id !== productId);
    this.showToast('Produto removido da cotação B2B.', 'info');
    this.render();
  },

  confirmCheckoutOrder() {
    const totals = this.calculateCartTotals(this.state.cart);
    if (totals.totalGeral <= 0) {
      this.showToast('O carrinho está vazio.', 'error');
      return;
    }
    const newOrderId = 'DPS-2026-0894';
    this.state.lastOrderNumber = newOrderId;

    const existingOrderIndex = this.db.encomendas.findIndex(o => o.id === newOrderId);
    const newOrder = {
      id: newOrderId,
      data: '17 Dez 2026',
      dataEntrega: 'Amanhã, 18 Dez 2026 (09:00 – 16:00)',
      cliente: this.state.checkoutData.razaoSocial,
      nif: this.state.checkoutData.nif,
      email: this.state.checkoutData.email,
      telefone: this.state.checkoutData.telefone,
      endereco: 'Polo Industrial de Viana, Rua Principal, Lote 12, Luanda',
      pagamento: 'Multicaixa Express',
      subtotal: totals.baseTributavel,
      desconto: totals.descontoB2B,
      iva: totals.iva,
      total: totals.totalGeral,
      estado: 'Em Transporte (Viana → Luanda)',
      etapaActual: 3,
      faturaNumero: 'FR AGT2026/0894',
      hashCertificacao: 'xKSp-Hash-AGT-2026-' + Math.floor(1000 + Math.random() * 9000),
      itens: totals.itens.map(it => ({
        sku: it.sku,
        descricao: `${it.qty}x ${it.nome}`,
        qty: it.qty,
        precoUnit: it.unitPrice,
        total: it.lineTotal
      }))
    };

    if (existingOrderIndex >= 0) this.db.encomendas[existingOrderIndex] = newOrder;
    else this.db.encomendas.unshift(newOrder);

    this.showToast('Pagamento via Multicaixa Express validado! Fatura AGT emitida.', 'success');
    this.navigate('confirmation');
  },

  showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const colors = {
      success: 'bg-emerald-600 text-white',
      info: 'bg-slate-900 text-white',
      error: 'bg-red-600 text-white'
    };
    const div = document.createElement('div');
    div.className = `px-4 py-3 rounded-xl shadow-lg text-xs font-semibold flex items-center gap-2 transition-all duration-300 ${colors[type] || colors.info}`;
    div.innerHTML = `<span>${message}</span>`;
    container.appendChild(div);
    setTimeout(() => div.remove(), 3500);
  },

  openInvoiceModal(orderId = 'DPS-2026-0894') {
    const order = this.db.encomendas.find(o => o.id === orderId) || this.db.encomendas[0];
    const modal = document.getElementById('invoice-modal');
    const body = document.getElementById('invoice-modal-body');
    if (!modal || !body) return;

    body.innerHTML = `
      <div class="grid grid-cols-2 gap-4 text-xs mb-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
        <div>
          <p class="font-bold text-slate-900">${this.db.empresa.nome}</p>
          <p class="text-slate-500">NIF: ${this.db.empresa.nif}</p>
          <p class="text-slate-500">${this.db.empresa.endereco}</p>
        </div>
        <div class="text-right">
          <p class="font-bold text-slate-900">${order.cliente}</p>
          <p class="text-slate-500">NIF: ${order.nif}</p>
          <p class="text-slate-500">Luanda, Angola</p>
        </div>
      </div>
      <table class="w-full text-xs mb-4">
        <thead>
          <tr class="border-b text-left text-slate-500">
            <th class="py-2">Descrição</th>
            <th class="py-2 text-right">Qtd</th>
            <th class="py-2 text-right">Valor Unit.</th>
            <th class="py-2 text-right">Total</th>
          </tr>
        </thead>
        <tbody>
          ${(order.itens || []).map(it => `
            <tr class="border-b border-slate-100">
              <td class="py-2 font-medium">${it.descricao}</td>
              <td class="py-2 text-right">${it.qty}</td>
              <td class="py-2 text-right">Kz ${it.precoUnit.toLocaleString('pt-AO')}</td>
              <td class="py-2 text-right font-semibold">Kz ${it.total.toLocaleString('pt-AO')}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
      <div class="border-t pt-3 space-y-1 text-xs text-right">
        <p>Base Tributável: <strong>Kz ${(order.subtotal || 1824562).toLocaleString('pt-AO')}</strong></p>
        <p>IVA (14%): <strong>Kz ${(order.iva || 255438).toLocaleString('pt-AO')}</strong></p>
        <p class="text-base font-extrabold text-slate-900 pt-1">Total Pago: Kz ${order.total.toLocaleString('pt-AO')}</p>
        <p class="text-[10px] text-slate-400">Processado por programa certificado AGT n.º ${this.db.empresa.programaAGT} • ${order.hashCertificacao || 'xKSp-Hash-AGT'}</p>
      </div>
      <div class="mt-5 flex justify-end gap-2">
        <button onclick="window.print()" class="btn-orange text-xs">
          <i data-lucide="printer" class="w-4 h-4"></i> Imprimir / Guardar PDF
        </button>
      </div>
    `;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    if (window.lucide) lucide.createIcons();
  },

  closeInvoiceModal() {
    const modal = document.getElementById('invoice-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  },

  // --------------------------------------------------------------------------
  // 5. ROUTER DE RENDERIZAÇÃO
  // --------------------------------------------------------------------------
  render() {
    const root = document.getElementById('app-root');
    if (!root) return;
    const route = this.state.currentRoute;

    switch (route) {
      case 'home': root.innerHTML = this.renderHome(); break;
      case 'catalog': root.innerHTML = this.renderCatalog(); break;
      case 'product': root.innerHTML = this.renderProductDetail(); break;
      case 'checkout': root.innerHTML = this.renderCheckout(); break;
      case 'confirmation': root.innerHTML = this.renderConfirmation(); break;
      case 'client': root.innerHTML = this.renderClientArea(); break;
      case 'quote': root.innerHTML = this.renderQuoteB2B(); break;
      case 'about': root.innerHTML = this.renderAbout(); break;
      case 'contact': root.innerHTML = this.renderContact(); break;
      case 'admin': root.innerHTML = this.renderAdminERP(); break;
      case 'services': root.innerHTML = this.renderServices(); break;
      case 'partners': root.innerHTML = this.renderPartners(); break;
      case 'location': root.innerHTML = this.renderLocation(); break;
      case 'kanawasoft': root.innerHTML = this.renderKanawasoft(); break;
      default: root.innerHTML = this.renderHome();
    }

    if (window.lucide) lucide.createIcons();
  },

  // ==========================================================================
  // MÓDULO HOME
  // ==========================================================================
  renderHome() {
    const destaques = this.db.produtos.slice(0, 4);
    return `
      <section class="hero-navy">
        <div class="max-w-[1280px] mx-auto grid lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-7 space-y-4">
            <span class="badge-orange">E-COMMERCE INDUSTRIAL & CORPORATIVO • ANGOLA</span>
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              Soluções Integradas em Siderurgia, Mobiliário, Energia Solar e Software ERP
            </h1>
            <p class="text-slate-300 text-xs sm:text-sm max-w-xl">
              Catálogo de fornecedores nacionais e internacionais, propostas B2B e serviços técnicos; preços e disponibilidade confirmados antes da venda. Licenças <strong>kanawasoft.shop</strong> para digitalizar o seu negócio.
            </p>
            <div class="flex flex-wrap gap-2.5 pt-2">
              <button onclick="app.navigate('catalog')" class="btn-orange">Explorar Catálogo Acail →</button>
              <button onclick="app.navigate('kanawasoft')" class="btn-purple">kanawasoft.shop</button>
              <button onclick="app.navigate('quote')" class="bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-4 py-2.5 rounded-lg border border-white/20">
                Solicitar Cotação B2B
              </button>
            </div>
          </div>
          <div class="lg:col-span-5 grid grid-cols-2 gap-3">
            <img src="https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=400&q=80" class="rounded-xl h-44 w-full object-cover border border-white/10" />
            <img src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=400&q=80" class="rounded-xl h-44 w-full object-cover border border-white/10 mt-4" />
          </div>
        </div>
      </section>

      <div class="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 space-y-10">
        <section>
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-xl font-extrabold text-slate-900">Destaques do Catálogo Acail CSV</h2>
            <button onclick="app.navigate('catalog')" class="text-xs font-bold text-orange-600 hover:underline">Ver Todos →</button>
          </div>
          <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            ${destaques.map(p => `
              <div class="card-erp flex flex-col justify-between hover:shadow-md transition">
                <div>
                  <div class="relative mb-3">
                    <img src="${p.imagem}" class="w-full h-36 object-cover rounded-lg cursor-pointer" onclick="app.selectProduct('${p.id}')" />
                    <span class="${p.cotacaoObrigatoria ? 'badge-orange' : 'badge-green'} absolute top-2 left-2">${p.status}</span>
                  </div>
                  <h3 onclick="app.selectProduct('${p.id}')" class="font-bold text-sm text-slate-900 hover:text-orange-600 cursor-pointer">${p.nome}</h3>
                  <p class="text-[11px] text-slate-400">SKU: ${p.sku} • ${p.fornecedor || ''}</p>
                </div>
                <div class="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span class="text-[10px] text-slate-400 block">Preço s/ IVA</span>
                    <span class="font-extrabold text-sm text-slate-900">${this.formatProductPrice(p)}</span>
                  </div>
                  <button onclick="app.addToCart('${p.id}', 1)" class="btn-orange text-xs py-2 px-3">Adicionar</button>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <section class="grid md:grid-cols-3 gap-5">
          <div class="card-erp space-y-2">
            <span class="badge-orange">Serviços & Obras</span>
            <h3 class="font-extrabold text-base text-slate-900">Iluminação Pública Solar</h3>
            <p class="text-xs text-slate-500">Projetos já executados em Viana, Benguela e Huambo com poupança comprovada.</p>
            <button onclick="app.navigate('services')" class="text-xs font-bold text-orange-600">Ver Portfólio →</button>
          </div>
          <div class="card-erp space-y-2">
            <span class="badge-green">Testemunhas</span>
            <h3 class="font-extrabold text-base text-slate-900">Parceiros & Colaboradores</h3>
            <p class="text-xs text-slate-500">Mais de 500 clientes corporativos e rede técnica em toda Angola.</p>
            <button onclick="app.navigate('partners')" class="text-xs font-bold text-orange-600">Conhecer →</button>
          </div>
          <div class="card-erp space-y-2 border-purple-200">
            <span class="badge-purple">kanawasoft.shop</span>
            <h3 class="font-extrabold text-base text-slate-900">Aplicativos ERP & POS</h3>
            <p class="text-xs text-slate-500">Pacotes SaaS prontos para o seu negócio com orçamento e demonstrativo online.</p>
            <button onclick="app.navigate('kanawasoft')" class="text-xs font-bold text-purple-700">Ver Pacotes →</button>
          </div>
        </section>
      </div>
    `;
  },

  // ==========================================================================
  // MÓDULO CATÁLOGO (Com CSV Acail)
  // ==========================================================================
  renderCatalog() {
    const query = this.normalizeCatalogText(this.state.searchQuery);
    const filter = this.state.catalogFilter;
    const categories = this.getCatalogCategories();
    const suppliers = this.getCatalogSuppliers();

    let filtered = this.db.produtos.filter(product => {
      const searchable = [
        product.nome, product.sku, product.id, product.categoria,
        product.subcategoria, product.fornecedor, product.descricaoCurta
      ].map(value => this.normalizeCatalogText(value)).join(' ');
      const matchesSearch = !query || searchable.includes(query);
      const matchesCategory = filter.categoria === 'Todos' || product.categoria === filter.categoria;
      const matchesSupplier = filter.fornecedor === 'Todos' || product.fornecedor === filter.fornecedor;
      const matchesStock = !filter.emStock || (Number(product.stock) > 0 && !product.cotacaoObrigatoria);
      return matchesSearch && matchesCategory && matchesSupplier && matchesStock;
    });

    if (filter.sortBy === 'nome') {
      filtered.sort((a, b) => a.nome.localeCompare(b.nome, 'pt'));
    } else if (filter.sortBy === 'stock') {
      filtered.sort((a, b) => (Number(b.stock) || 0) - (Number(a.stock) || 0));
    } else if (filter.sortBy === 'preco') {
      filtered.sort((a, b) => {
        const priceA = Number(a.precoBase) > 0 ? Number(a.precoBase) : Number(a.precoMinVenda) || Infinity;
        const priceB = Number(b.precoBase) > 0 ? Number(b.precoBase) : Number(b.precoMinVenda) || Infinity;
        return priceA - priceB;
      });
    }

    const stockCount = this.db.produtos.filter(p => Number(p.stock) > 0 && !p.cotacaoObrigatoria).length;
    const quoteCount = this.db.produtos.filter(p => p.cotacaoObrigatoria || p.precoSobConsulta || !Number(p.precoBase)).length;

    return `
      <section class="hero-navy py-7">
        <div class="max-w-[1280px] mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 class="text-2xl font-extrabold">Catálogo de Produtos — D.PEDRO SOLUÇÕES</h1>
            <p class="text-slate-300 text-xs mt-1">Produtos de fornecedores nacionais e internacionais. Preços, stock, prazos e condições são confirmados antes da encomenda.</p>
          </div>
          <button onclick="app.navigate('quote')" class="btn-orange text-xs">Pedir Cotação B2B</button>
        </div>
      </section>

      <div class="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 grid lg:grid-cols-12 gap-6">
        <aside class="lg:col-span-3 space-y-4">
          <div class="card-erp space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="font-bold text-sm">Filtros do catálogo</h3>
              <button onclick="app.state.searchQuery=''; app.state.catalogFilter={categoria:'Todos',emStock:false,fornecedor:'Todos',sortBy:'relevancia'}; app.render();" class="text-[11px] text-orange-600 font-bold">Limpar</button>
            </div>
            <div>
              <label class="text-xs font-semibold text-slate-700 block mb-1.5">Pesquisar</label>
              <input type="search" value="${this.state.searchQuery.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}" placeholder="Produto, SKU ou fornecedor..." oninput="app.state.searchQuery=this.value; app.render();" class="w-full border border-slate-200 rounded-lg px-3 py-2 text-xs" />
            </div>
            <div>
              <label class="text-xs font-semibold text-slate-700 block mb-1.5">Categorias</label>
              <select onchange="app.state.catalogFilter.categoria=this.value; app.render();" class="w-full border border-slate-200 rounded-lg px-3 py-2 text-xs">
                <option value="Todos" ${filter.categoria === 'Todos' ? 'selected' : ''}>Todas as categorias</option>
                ${categories.map(category => `<option value="${category}" ${filter.categoria === category ? 'selected' : ''}>${category}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="text-xs font-semibold text-slate-700 block mb-1.5">Fornecedor</label>
              <select onchange="app.state.catalogFilter.fornecedor=this.value; app.render();" class="w-full border border-slate-200 rounded-lg px-3 py-2 text-xs">
                <option value="Todos" ${filter.fornecedor === 'Todos' ? 'selected' : ''}>Todos os fornecedores</option>
                ${suppliers.map(supplier => `<option value="${supplier}" ${filter.fornecedor === supplier ? 'selected' : ''}>${supplier}</option>`).join('')}
              </select>
            </div>
            <label class="flex items-center gap-2 text-xs text-slate-700">
              <input type="checkbox" ${filter.emStock ? 'checked' : ''} onchange="app.state.catalogFilter.emStock=this.checked; app.render();" class="accent-orange-500" />
              Mostrar apenas artigos com stock
            </label>
            <div>
              <label class="text-xs font-semibold text-slate-700 block mb-1.5">Ordenar por</label>
              <select onchange="app.state.catalogFilter.sortBy=this.value; app.render();" class="w-full border border-slate-200 rounded-lg px-3 py-2 text-xs">
                <option value="relevancia" ${filter.sortBy === 'relevancia' ? 'selected' : ''}>Relevância</option>
                <option value="nome" ${filter.sortBy === 'nome' ? 'selected' : ''}>Nome</option>
                <option value="preco" ${filter.sortBy === 'preco' ? 'selected' : ''}>Preço crescente</option>
                <option value="stock" ${filter.sortBy === 'stock' ? 'selected' : ''}>Maior stock</option>
              </select>
            </div>
            <button onclick="app.navigate('quote')" class="w-full bg-slate-900 text-white text-xs font-bold py-2.5 rounded-lg">Pedir Cotação Personalizada</button>
          </div>
        </aside>

        <div class="lg:col-span-9">
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
            <div class="card-erp"><p class="text-[10px] text-slate-500">Produtos registados</p><p class="text-xl font-extrabold">${this.db.produtos.length}</p></div>
            <div class="card-erp"><p class="text-[10px] text-slate-500">Com stock registado</p><p class="text-xl font-extrabold">${stockCount}</p></div>
            <div class="card-erp"><p class="text-[10px] text-slate-500">Sujeitos a cotação</p><p class="text-xl font-extrabold">${quoteCount}</p></div>
          </div>
          <div class="flex justify-between items-center mb-4 text-xs text-slate-500">
            <span>A mostrar <strong>${filtered.length}</strong> de <strong>${this.db.produtos.length}</strong> produtos</span>
            <span>${categories.length} categorias • ${suppliers.length} fornecedores</span>
          </div>
          ${filtered.length ? `
            <div class="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
              ${filtered.map(product => `
                <div class="card-erp flex flex-col justify-between hover:shadow-md transition">
                  <div>
                    <div class="relative mb-3">
                      <img src="${product.imagem || ''}" alt="${product.nome}" loading="lazy" class="w-full h-36 object-cover rounded-lg cursor-pointer" onclick="app.selectProduct('${product.id}')" />
                      <span class="${product.cotacaoObrigatoria || product.precoSobConsulta ? 'badge-orange' : 'badge-green'} absolute top-2 left-2">${product.status || 'Disponibilidade a confirmar'}</span>
                    </div>
                    <h3 onclick="app.selectProduct('${product.id}')" class="font-bold text-sm text-slate-900 hover:text-orange-600 cursor-pointer">${product.nome}</h3>
                    <p class="text-[11px] text-slate-400">SKU: ${product.sku || product.id} • ${product.fornecedor || 'Fornecedor a confirmar'}</p>
                    <p class="text-[11px] text-slate-500 mt-1">${product.categoria || 'Sem categoria'} • Stock: ${Number(product.stock) > 0 ? product.stock : 'A confirmar'}</p>
                  </div>
                  <div class="mt-3 pt-3 border-t border-slate-100">
                    <div class="flex justify-between items-center mb-2">
                      <div>
                        <span class="text-[10px] text-slate-400 block">${product.precoMinVenda != null ? 'Venda indicativa (' + (product.moedaPreco || 'USD') + ')' : product.cotacaoObrigatoria || product.precoSobConsulta ? 'Preço comercial' : 'Unitário (Kz)'} • ${product.unidade || 'UN'}</span>
                        <span class="font-extrabold text-sm text-slate-900">${this.formatProductPrice(product)}</span>
                      </div>
                      <span class="badge-orange">B2B</span>
                    </div>
                    <div class="flex gap-2">
                      <button onclick="app.selectProduct('${product.id}')" class="flex-1 border border-slate-300 text-xs font-bold py-2 rounded-lg">Detalhes</button>
                      <button onclick="${product.cotacaoObrigatoria || product.precoSobConsulta || !Number(product.precoBase) ? `app.requestQuoteForProduct('${product.id}')` : `app.addToCart('${product.id}', 1)`}" class="flex-1 btn-orange text-xs py-2">${product.cotacaoObrigatoria || product.precoSobConsulta || !Number(product.precoBase) ? 'Pedir preço' : 'Adicionar'}</button>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : `
            <div class="card-erp text-center py-12">
              <p class="font-bold text-slate-800">Nenhum produto encontrado</p>
              <p class="text-xs text-slate-500 mt-1">Altere os filtros ou limpe a pesquisa.</p>
              <button onclick="app.state.searchQuery=''; app.state.catalogFilter={categoria:'Todos',emStock:false,fornecedor:'Todos',sortBy:'relevancia'}; app.render();" class="btn-orange text-xs mt-4">Limpar filtros</button>
            </div>
          `}
        </div>
      </div>
    `;
  },

  // ==========================================================================
  // MÓDULO DETALHE PRODUTO
  // ==========================================================================
  renderProductDetail() {
    const prod = this.getProduct(this.state.selectedProductId) || this.db.produtos[0];
    const qty = this.state.selectedProductQty;
    const unitPrice = this.getTierPrice(prod, qty);
    const total = unitPrice * qty;

    return `
      <div class="max-w-[1280px] mx-auto px-4 sm:px-6 py-6">
        <div class="text-xs text-slate-500 mb-5">Início › Catálogo › ${prod.categoria} › <span class="text-slate-900 font-semibold">${prod.nome}</span></div>
        <div class="grid lg:grid-cols-12 gap-8">
          <div class="lg:col-span-5">
            <div class="card-erp relative">
              <span class="absolute top-4 right-4 bg-slate-900/90 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full">${prod.garantia}</span>
              <img src="${prod.imagem}" class="w-full h-80 object-cover rounded-xl" />
            </div>
          </div>
          <div class="lg:col-span-7 space-y-4">
            <div class="flex justify-between items-center">
              <span class="${prod.cotacaoObrigatoria ? 'badge-orange' : 'badge-green'}">${prod.cotacaoObrigatoria ? 'Disponível mediante cotação' : `● Em Stock (${prod.stock} ${prod.unidade} em Viana)`}</span>
              <span class="text-xs text-slate-400 font-semibold">SKU: ${prod.sku} • ${prod.fornecedor || ''}</span>
            </div>
            <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900">${prod.nome}</h1>
            <p class="text-xs text-slate-500">${prod.descricaoCurta}</p>
            <div class="py-2 border-y">
              <div class="text-2xl sm:text-3xl font-extrabold text-slate-900">${this.formatProductPrice(prod)}</div>
              <p class="text-xs text-slate-500">${prod.cotacaoObrigatoria ? 'Valor indicativo ou sob consulta; confirmar disponibilidade, transporte e impostos antes da encomenda.' : `Por ${prod.unidade} • IVA calculado na faturação`}</p>
            </div>
            <div class="bg-orange-50/60 border border-orange-200 rounded-xl p-4 space-y-2">
              <div class="flex justify-between items-center">
                <span class="font-bold text-xs">${prod.cotacaoObrigatoria ? 'Condições comerciais' : 'Desconto por Quantidade (B2B)'}:</span>
                <span class="badge-orange">B2B</span>
              </div>
              ${prod.cotacaoObrigatoria ? `<p class="text-xs text-slate-700">${prod.especificacoes.Estado || 'Preço, quantidade mínima e prazo a confirmar com o fornecedor.'}</p>` : ''}
              ${(prod.tiers || []).map(t => {
                const active = qty >= t.min && qty <= t.max;
                const rangeLabel = t.max >= 9999 ? `+${t.min} ${prod.unidade}` : `${t.min}–${t.max} ${prod.unidade}`;
                return `
                  <div class="flex justify-between text-xs py-1.5 px-2.5 rounded-lg ${active ? 'bg-orange-500 text-white font-bold' : 'text-slate-700'}">
                    <span>${rangeLabel}</span>
                    <span>Kz ${t.preco.toLocaleString('pt-AO')}/${prod.unidade}</span>
                  </div>
                `;
              }).join('')}
            </div>
            <div class="flex flex-wrap gap-3">
              ${prod.cotacaoObrigatoria ? '' : `<div class="flex items-center border rounded-lg overflow-hidden">
                <button onclick="app.setSelectedProductQty(${qty - 1})" class="px-3.5 py-2.5 font-bold">−</button>
                <span class="px-4 py-2.5 font-bold text-sm">${qty}</span>
                <button onclick="app.setSelectedProductQty(${qty + 1})" class="px-3.5 py-2.5 font-bold">+</button>
              </div>`}
              ${prod.cotacaoObrigatoria ? `<button onclick="app.requestQuoteForProduct('${prod.id}')" class="btn-orange flex-1 py-3">Adicionar à cotação B2B</button>` : `<button onclick="app.addToCart('${prod.id}', ${qty})" class="btn-orange flex-1 py-3">Adicionar • Kz ${total.toLocaleString('pt-AO')}</button>`}
              <button onclick="app.navigate('quote')" class="bg-slate-900 text-white font-bold text-xs px-4 py-3 rounded-lg">Pedir Cotação B2B</button>
            </div>
          </div>
        </div>
        <div class="mt-8 card-erp">
          <h3 class="font-extrabold text-base mb-3">Especificações Técnicas & Fonte</h3>
          <div class="grid sm:grid-cols-3 gap-3 text-xs">
            ${Object.entries(prod.especificacoes).map(([k, v]) => `
              <div class="bg-slate-50 p-3 rounded-lg">
                <span class="text-slate-400 block">${k}</span>
                <span class="font-bold text-slate-900">${v}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  },

  // ==========================================================================
  // MÓDULO SERVIÇOS & ILUMINAÇÃO (PORTFÓLIO)
  // ==========================================================================
  renderServices() {
    const cat = this.state.serviceCategoryFilter;
    const filtered = cat === 'Todos' ? this.db.servicos : this.db.servicos.filter(s => s.categoria === cat);
    return `
      <section class="hero-navy py-8">
        <div class="max-w-[1280px] mx-auto">
          <span class="badge-orange">ENGENHARIA, ILUMINAÇÃO PÚBLICA & OBRAS</span>
          <h1 class="text-2xl sm:text-3xl font-extrabold mt-2">Serviços Técnicos & Projetos Já Prestados</h1>
          <p class="text-slate-300 text-xs mt-1">Conheça os projetos executados em Viana, Benguela, Huambo e Luanda com certificação AGT e ERP.</p>
        </div>
      </section>

      <div class="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div class="flex flex-wrap gap-2 text-xs">
          ${['Todos', 'Iluminação & Energia', 'Estruturas & Siderurgia', 'Mobiliário Corporativo'].map(c => `
            <button onclick="app.state.serviceCategoryFilter='${c}'; app.render();" class="px-3 py-1.5 rounded-full font-bold border ${cat === c ? 'bg-orange-500 text-white border-orange-500' : 'bg-white text-slate-600 border-slate-200'}">${c}</button>
          `).join('')}
        </div>

        <div class="grid md:grid-cols-2 gap-6">
          ${filtered.map(s => `
            <div class="card-erp space-y-3">
              <img src="${s.imagem}" class="w-full h-48 object-cover rounded-lg" />
              <div class="flex items-center justify-between">
                <span class="badge-orange">${s.categoria}</span>
                <span class="text-xs text-slate-400">${s.ano}</span>
              </div>
              <h3 class="font-extrabold text-base text-slate-900">${s.titulo}</h3>
              <p class="text-xs text-slate-500"><strong>Cliente:</strong> ${s.cliente}</p>
              <p class="text-xs text-slate-600">${s.resumo}</p>
              <div class="bg-emerald-50 border border-emerald-200 p-3 rounded-lg text-xs text-emerald-700 font-semibold">
                ✓ Resultado: ${s.resultados}
              </div>
              <button onclick="app.navigate('quote')" class="btn-orange text-xs w-full py-2.5">Solicitar Proposta Semelhante</button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  // ==========================================================================
  // MÓDULO TESTEMUNHAS, PARCEIROS & COLABORADORES
  // ==========================================================================
  renderPartners() {
    return `
      <section class="hero-navy py-8">
        <div class="max-w-[1280px] mx-auto">
          <span class="badge-green">CONFIANÇA CORPORATIVA</span>
          <h1 class="text-2xl sm:text-3xl font-extrabold mt-2">Projetos Testemunhas, Parceiros & Colaboradores</h1>
          <p class="text-slate-300 text-xs mt-1">Mais de 500 clientes B2B em Angola e alianças técnicas com os principais fabricantes mundiais.</p>
        </div>
      </section>

      <div class="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 space-y-10">
        <section>
          <h2 class="text-lg font-extrabold text-slate-900 mb-4">Testemunhas de Clientes</h2>
          <div class="grid md:grid-cols-3 gap-5">
            ${this.db.testemunhas.map(t => `
              <div class="card-erp space-y-3">
                <div class="flex items-center gap-3">
                  <img src="${t.imagem}" class="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <div class="font-bold text-xs text-slate-900">${t.responsavel}</div>
                    <div class="text-[11px] text-slate-400">${t.cargo}</div>
                  </div>
                </div>
                <p class="text-xs text-slate-600 italic">"${t.texto}"</p>
                <div class="text-[11px] font-bold text-orange-600">${t.empresa}</div>
              </div>
            `).join('')}
          </div>
        </section>

        <section>
          <h2 class="text-lg font-extrabold text-slate-900 mb-4">Parceiros Estratégicos & Fornecedores</h2>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            ${this.db.parceiros.map(p => `
              <div class="card-erp text-center space-y-1">
                <div class="text-lg font-extrabold" style="color:${p.cor}">${p.logo}</div>
                <div class="font-bold text-xs text-slate-900">${p.nome}</div>
                <div class="text-[10px] text-slate-400">${p.tipo}</div>
              </div>
            `).join('')}
          </div>
        </section>

        <section>
          <h2 class="text-lg font-extrabold text-slate-900 mb-4">Equipa & Colaboradores</h2>
          <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            ${this.db.colaboradores.map(c => `
              <div class="card-erp space-y-1">
                <div class="font-bold text-sm text-slate-900">${c.nome}</div>
                <div class="text-xs text-orange-600 font-semibold">${c.cargo}</div>
                <div class="text-[11px] text-slate-400">${c.area}</div>
              </div>
            `).join('')}
          </div>
        </section>
      </div>
    `;
  },

  // ==========================================================================
  // MÓDULO MAPA DE LOCALIZAÇÃO (VIANA)
  // ==========================================================================
  renderLocation() {
    return `
      <section class="hero-navy py-8">
        <div class="max-w-[1280px] mx-auto">
          <span class="badge-orange">LOCALIZAÇÃO & LOGÍSTICA</span>
          <h1 class="text-2xl sm:text-3xl font-extrabold mt-2">Sede & Centro de Distribuição — Viana, Luanda</h1>
          <p class="text-slate-300 text-xs mt-1">Polo Industrial de Viana, Estrada Nacional 230, Km 18, Luanda, Angola.</p>
        </div>
      </section>

      <div class="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 grid lg:grid-cols-12 gap-6">
        <div class="lg:col-span-7 card-erp space-y-4">
          <iframe
            title="Mapa D.PEDRO SOLUÇÕES Viana"
            src="https://www.google.com/maps?q=Polo+Industrial+de+Viana,+Luanda,+Angola&output=embed"
            class="w-full h-80 rounded-xl border border-slate-200"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"></iframe>
          <div class="flex flex-wrap justify-between items-center gap-2">
            <div class="text-xs text-slate-500">
              <strong>Coordenadas:</strong> Estrada Nacional 230, Km 18 • Fácil acesso EN 230 / Via Expressa
            </div>
            <a href="https://www.google.com/maps?q=Polo+Industrial+de+Viana+Luanda+Angola" target="_blank" rel="noopener" class="btn-orange text-xs">
              <i data-lucide="map-pin" class="w-4 h-4"></i> Abrir no Google Maps
            </a>
          </div>
        </div>

        <div class="lg:col-span-5 space-y-4">
          <div class="card-erp space-y-2 text-xs">
            <h3 class="font-extrabold text-sm text-slate-900">Armazém Central & Polo Industrial</h3>
            <p class="text-slate-600"><strong>Morada:</strong> ${this.db.empresa.endereco}</p>
            <p class="text-slate-600"><strong>Horário:</strong> Seg–Sex 08:00–17:00 | Sáb 08:00–12:00</p>
            <p class="text-slate-600"><strong>Contacto:</strong> ${this.db.empresa.telefoneGeral}</p>
          </div>
          <div class="card-erp space-y-2 text-xs">
            <h3 class="font-extrabold text-sm text-slate-900">Cobertura Logística em Angola</h3>
            <ul class="space-y-1.5 text-slate-600">
              <li>✓ <strong>Luanda / Viana:</strong> Entrega expressa 24h–48h (Grátis acima de Kz 500.000)</li>
              <li>✓ <strong>Benguela / Lobito:</strong> 48h–72h</li>
              <li>✓ <strong>Huambo / Huíla:</strong> 72h</li>
              <li>✓ <strong>Cabinda / Zaire:</strong> Via transportadora parceira</li>
            </ul>
          </div>
        </div>
      </div>
    `;
  },

  // ==========================================================================
  // MÓDULO KANAWASOFT.SHOP (APLICATIVOS & PACOTES)
  // ==========================================================================
  renderKanawasoft() {
    const k = this.db.kanawasoft;
    return `
      <section class="card-purple my-6 mx-auto max-w-[1280px]">
        <div class="max-w-[1280px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div class="space-y-2">
            <span class="badge-purple">ECOSSISTEMA DIGITAL • ANGOLA</span>
            <h1 class="text-2xl sm:text-3xl font-extrabold">${k.dominio} — Aplicativos ERP, POS & Gestão</h1>
            <p class="text-purple-100 text-xs sm:text-sm max-w-2xl">
              Adquira licenças SaaS para gerir stock, faturação AGT, loja online e vendas em Angola. Escolha um pacote ou peça um demonstrativo.
            </p>
          </div>
          <button onclick="app.showToast('Demonstrativo agendado! A equipa kanawasoft entrará em contacto.', 'success')" class="btn-orange text-xs">
            Agendar Demonstrativo
          </button>
        </div>
      </section>

      <div class="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 space-y-10">
        <section>
          <h2 class="text-lg font-extrabold text-slate-900 mb-4">Aplicativos Disponíveis</h2>
          <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            ${k.apps.map(a => `
              <div class="card-erp flex flex-col justify-between space-y-3">
                <div class="space-y-1.5">
                  <span class="badge-purple">${a.categoria}</span>
                  <h3 class="font-extrabold text-base text-slate-900">${a.nome}</h3>
                  <p class="text-xs text-slate-500">${a.descricao}</p>
                  <div class="text-sm font-extrabold text-purple-700">Kz ${a.precoBase.toLocaleString('pt-AO')} <span class="text-[10px] font-normal text-slate-400">${a.ciclo}</span></div>
                  <ul class="text-[11px] text-slate-600 space-y-1 pt-1">
                    ${a.funcionalidades.map(f => `<li>✓ ${f}</li>`).join('')}
                  </ul>
                </div>
                <button onclick="app.showToast('Aplicativo ${a.nome} adicionado ao pedido de orçamento!', 'success')" class="btn-purple text-xs w-full py-2.5">Pedir Orçamento</button>
              </div>
            `).join('')}
          </div>
        </section>

        <section>
          <h2 class="text-lg font-extrabold text-slate-900 mb-4">Pacotes de Licenciamento</h2>
          <div class="grid md:grid-cols-3 gap-5">
            ${k.pacotes.map(p => {
              const active = this.state.kanawasoftPackage === p.id;
              return `
                <div class="${active ? 'card-highlight' : 'card-erp'} flex flex-col justify-between space-y-4">
                  <div class="space-y-2">
                    <div class="flex justify-between items-center">
                      <h3 class="font-extrabold text-lg text-slate-900">${p.nome}</h3>
                      ${active ? '<span class="badge-orange">Selecionado</span>' : ''}
                    </div>
                    <p class="text-xs text-slate-500">${p.descricao}</p>
                    <div class="text-2xl font-extrabold text-purple-700">Kz ${p.preco.toLocaleString('pt-AO')}<span class="text-xs font-normal text-slate-400">/mês</span></div>
                    <ul class="text-xs text-slate-600 space-y-1.5 pt-2">
                      ${p.itens.map(i => `<li>✓ ${i}</li>`).join('')}
                    </ul>
                  </div>
                  <div class="space-y-2">
                    <button onclick="app.state.kanawasoftPackage='${p.id}'; app.render();" class="w-full border border-purple-300 text-purple-700 font-bold text-xs py-2 rounded-lg hover:bg-purple-50">
                      Escolher Pacote ${p.nome}
                    </button>
                    <button onclick="app.showToast('Demonstrativo agendado para o pacote ${p.nome}!', 'success')" class="btn-purple text-xs w-full py-2">
                      Pedir Demonstrativo
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <section class="card-erp space-y-3">
          <h2 class="font-extrabold text-base text-slate-900">Pedido de Orçamento / Demonstrativo kanawasoft.shop</h2>
          <div class="grid sm:grid-cols-3 gap-3 text-xs">
            <input class="input-erp" placeholder="Nome da Empresa" />
            <input class="input-erp" placeholder="NIF / Contribuinte" />
            <input class="input-erp" placeholder="Email Corporativo" />
            <input class="input-erp" placeholder="Telefone / WhatsApp" />
            <input class="input-erp" placeholder="Nº de Utilizadores" />
            <select class="input-erp">
              <option>Urgente (Até 7 dias)</option>
              <option>30 dias</option>
              <option>90 dias</option>
            </select>
          </div>
          <button onclick="app.showToast('Pedido de orçamento kanawasoft.shop enviado! Resposta em 24h.', 'success')" class="btn-purple text-xs">
            <i data-lucide="send" class="w-4 h-4"></i> Enviar Pedido de Orçamento + Demonstrativo
          </button>
        </section>
      </div>
    `;
  },

  // ==========================================================================
  // CHECKOUT, CONFIRMAÇÃO, CLIENTE, COTAÇÃO, SOBRE, CONTACTO, ADMIN
  // ==========================================================================
  renderCheckout() {
    const totals = this.calculateCartTotals(this.state.cart);
    const cd = this.state.checkoutData;
    return `
      <div class="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 grid lg:grid-cols-12 gap-6">
        <div class="lg:col-span-8 space-y-6">
          <div class="card-erp space-y-4">
            <h2 class="font-extrabold text-base">1. Dados de Faturação (Certificação AGT)</h2>
            <div class="grid sm:grid-cols-2 gap-4 text-xs">
              <div><label class="block mb-1 font-semibold">NIF</label><input class="input-erp" value="${cd.nif}" /></div>
              <div><label class="block mb-1 font-semibold">Razão Social</label><input class="input-erp" value="${cd.razaoSocial}" /></div>
              <div><label class="block mb-1 font-semibold">Email</label><input class="input-erp" value="${cd.email}" /></div>
              <div><label class="block mb-1 font-semibold">Telefone</label><input class="input-erp" value="${cd.telefone}" /></div>
            </div>
          </div>
          <div class="card-erp space-y-3 text-xs">
            <h2 class="font-extrabold text-base">2. Entrega & Pagamento</h2>
            <div class="p-3 rounded-xl border-2 border-orange-500 bg-orange-50/40 font-bold">Entrega Expressa em Luanda/Viana (24h) — Grátis</div>
            <div class="p-3 rounded-xl border-2 border-orange-500 bg-orange-50/30 font-bold">Multicaixa Express (+244 923 456 789)</div>
          </div>
        </div>
        <div class="lg:col-span-4">
          <div class="card-erp space-y-3 sticky top-28">
            <h2 class="font-extrabold text-base border-b pb-2">Resumo (${totals.itens.length} itens)</h2>
            ${totals.itens.map(it => `
              <div class="flex justify-between text-xs gap-2">
                <span>${it.qty}x ${it.nome}</span>
                <span class="font-bold">Kz ${it.lineTotal.toLocaleString('pt-AO')}</span>
              </div>
            `).join('')}
            <div class="border-t pt-2 text-xs space-y-1">
              <div class="flex justify-between"><span>Base Tributável:</span><span>Kz ${totals.baseTributavel.toLocaleString('pt-AO')}</span></div>
              <div class="flex justify-between"><span>IVA (14%):</span><span>Kz ${totals.iva.toLocaleString('pt-AO')}</span></div>
              <div class="flex justify-between text-base font-extrabold"><span>Total:</span><span>Kz ${totals.totalGeral.toLocaleString('pt-AO')}</span></div>
            </div>
            <button onclick="app.confirmCheckoutOrder()" class="w-full btn-orange py-3 text-sm">Confirmar Pedido e Pagar</button>
          </div>
        </div>
      </div>
    `;
  },

  renderConfirmation() {
    const order = this.db.encomendas.find(o => o.id === this.state.lastOrderNumber) || this.db.encomendas[0];
    return `
      <div class="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div class="card-erp border-l-4 border-emerald-500 flex flex-wrap justify-between items-center gap-4">
          <div>
            <h1 class="text-xl sm:text-2xl font-extrabold text-slate-900">Encomenda #${order.id} Confirmada e Paga!</h1>
            <p class="text-xs text-slate-600">Pagamento via Multicaixa Express validado • Fatura AGT emitida para ${order.email}</p>
          </div>
          <div class="flex gap-2">
            <button onclick="app.openInvoiceModal('${order.id}')" class="btn-orange text-xs">Descarregar Fatura AGT (PDF)</button>
            <button onclick="app.navigate('client')" class="border border-slate-300 text-xs font-bold px-4 py-2.5 rounded-lg">Área do Cliente →</button>
          </div>
        </div>
        <div class="card-erp">
          <h2 class="font-extrabold text-base mb-3">FATURA-RECIBO FR AGT2026/0894</h2>
          <table class="w-full text-xs">
            <thead><tr class="border-b text-left text-slate-400"><th class="py-2">Descrição</th><th class="py-2 text-right">Unit.</th><th class="py-2 text-right">Total</th></tr></thead>
            <tbody>
              ${(order.itens || []).map(it => `
                <tr class="border-b"><td class="py-2">${it.descricao}</td><td class="py-2 text-right">Kz ${it.precoUnit.toLocaleString('pt-AO')}</td><td class="py-2 text-right font-bold">Kz ${it.total.toLocaleString('pt-AO')}</td></tr>
              `).join('')}
            </tbody>
          </table>
          <div class="text-right text-xs mt-3 space-y-1">
            <p>Base Tributável: <strong>Kz ${order.subtotal.toLocaleString('pt-AO')}</strong></p>
            <p>IVA (14%): <strong>Kz ${order.iva.toLocaleString('pt-AO')}</strong></p>
            <p class="text-base font-extrabold">Total Pago: Kz ${order.total.toLocaleString('pt-AO')}</p>
          </div>
        </div>
      </div>
    `;
  },

  renderClientArea() {
    return `
      <div class="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 space-y-6">
        <h1 class="text-2xl font-extrabold text-slate-900">Minhas Encomendas e Faturas</h1>
        <div class="card-erp space-y-3">
          ${this.db.encomendas.map(ord => `
            <div class="border-b pb-3 flex flex-wrap justify-between items-center gap-2 text-xs">
              <div>
                <strong class="text-sm text-slate-900">#${ord.id}</strong> • ${ord.data} • ${ord.cliente}
                <div class="text-slate-500">${ord.itensResumo || 'Encomenda B2B com fatura AGT certificada'}</div>
              </div>
              <div class="flex items-center gap-2">
                <span class="font-extrabold">Kz ${ord.total.toLocaleString('pt-AO')}</span>
                <span class="${ord.etapaActual === 4 ? 'badge-green' : 'badge-orange'}">${ord.estado}</span>
                <button onclick="app.openInvoiceModal('${ord.id}')" class="border px-2.5 py-1 rounded font-bold">PDF Fatura AGT</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  renderQuoteB2B() {
    return `
      <div class="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 space-y-6">
        <h1 class="text-2xl font-extrabold text-slate-900">Pedir Cotação B2B</h1>
        <div class="grid lg:grid-cols-12 gap-6">
          <div class="lg:col-span-7 card-erp space-y-3">
            ${this.state.quoteItems.map(qi => {
              const p = this.getProduct(qi.id);
              if (!p) return '';
              return `
                <div class="p-3 border rounded-xl flex justify-between items-center text-xs gap-3">
                  <div>
                    <div class="font-bold text-slate-900">${p.nome}</div>
                    <div class="text-slate-400">SKU: ${p.sku} • Notas: ${qi.note}</div>
                  </div>
                  <div class="flex items-center gap-2">
                    <button onclick="app.updateQuoteQty('${p.id}', -1)" class="px-2 py-1 border rounded font-bold">−</button>
                    <span class="font-bold">${qi.qty}</span>
                    <button onclick="app.updateQuoteQty('${p.id}', 1)" class="px-2 py-1 border rounded font-bold">+</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
          <div class="lg:col-span-5 card-erp space-y-3 text-xs">
            <h3 class="font-extrabold text-base">Dados da Empresa & Entrega</h3>
            <input class="input-erp" value="5401123456" placeholder="NIF" />
            <input class="input-erp" value="Angola Construções & Energia, Lda." placeholder="Empresa" />
            <input class="input-erp" value="compras@angolaconstrucoes.ao" placeholder="Email" />
            <button onclick="app.showToast('Cotação enviada ao ERP!', 'success'); app.navigate('admin');" class="btn-orange w-full py-3">Enviar Pedido de Cotação para o ERP</button>
          </div>
        </div>
      </div>
    `;
  },

  renderAbout() {
    return `
      <section class="hero-navy py-10">
        <div class="max-w-[1280px] mx-auto">
          <span class="badge-orange">SOBRE NÓS • D.PEDRO SOLUÇÕES</span>
          <h1 class="text-2xl sm:text-3xl font-extrabold mt-2">Excelência em Siderurgia, Mobiliário, Energia Solar e Software</h1>
          <p class="text-slate-300 text-xs mt-2 max-w-2xl">Empresa angolana com sede em Luanda, Polo Industrial de Viana, dedicada ao fornecimento B2B, projetos de iluminação solar e transformação digital com kanawasoft.shop.</p>
        </div>
      </section>
    `;
  },

  renderContact() {
    return `
      <div class="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 grid lg:grid-cols-12 gap-6">
        <div class="lg:col-span-7 card-erp space-y-3">
          <h1 class="text-xl font-extrabold text-slate-900">Entre em Contacto Connosco</h1>
          <div class="grid sm:grid-cols-2 gap-3 text-xs">
            <input class="input-erp" placeholder="Nome Completo" />
            <input class="input-erp" placeholder="Empresa / NIF" />
            <input class="input-erp" placeholder="Email Corporativo" />
            <input class="input-erp" placeholder="Telefone / WhatsApp" />
          </div>
          <textarea rows="3" class="input-erp" placeholder="Mensagem / Detalhes do Projeto..."></textarea>
          <button onclick="app.showToast('Mensagem enviada ao CRM/ERP!', 'success')" class="btn-orange w-full py-3">Enviar Mensagem</button>
        </div>
        <div class="lg:col-span-5 space-y-4 text-xs">
          <div class="card-erp space-y-1">
            <h3 class="font-extrabold text-sm text-slate-900">Sede & Centro de Distribuição</h3>
            <p class="text-slate-600">${this.db.empresa.endereco}</p>
            <p class="text-slate-600"><strong>Email:</strong> ${this.db.empresa.email}</p>
            <p class="text-slate-600"><strong>Telefone:</strong> ${this.db.empresa.telefoneGeral}</p>
          </div>
          <a href="https://wa.me/${this.db.empresa.whatsapp}" target="_blank" rel="noopener" class="btn-orange w-full py-3">Falar no WhatsApp (+244 923 456 789)</a>
        </div>
      </div>
    `;
  },

  renderAdminERP() {
    return `
      <div class="min-h-screen grid lg:grid-cols-12 bg-slate-100">
        <aside class="lg:col-span-2 bg-[#0F172A] text-white p-4 space-y-4">
          <div class="font-extrabold text-sm">D.PEDRO ERP • ADMIN</div>
          <div class="text-xs text-slate-400">Eng. Pedro Manuel</div>
          <button onclick="app.navigate('home')" class="w-full bg-orange-500 text-white text-xs font-bold py-2 rounded-lg">Voltar ao Website</button>
        </aside>
        <main class="lg:col-span-10 p-6 space-y-6">
          <h1 class="text-lg font-extrabold text-slate-900">Painel Administrativo ERP — Gestão Integrada</h1>
          <div class="grid sm:grid-cols-5 gap-4">
            <div class="card-erp"><div class="text-xs text-slate-500">Produtos no catálogo</div><div class="text-2xl font-extrabold">${this.db.produtos.length}</div></div>
            <div class="card-erp"><div class="text-xs text-slate-500">Fornecedores/parceiros</div><div class="text-2xl font-extrabold">${this.db.parceiros.length}</div></div>
            <div class="card-erp"><div class="text-xs text-slate-500">Itens sob cotação</div><div class="text-2xl font-extrabold">${this.db.produtos.filter(p => p.cotacaoObrigatoria).length}</div></div>
            <div class="card-erp"><div class="text-xs text-slate-500">Cotações Pendentes</div><div class="text-2xl font-extrabold">${this.db.cotacoesERP.length}</div></div>
            <div class="card-erp"><div class="text-xs text-slate-500">Mensagens CRM</div><div class="text-2xl font-extrabold">${this.db.mensagensCRM.length}</div></div>
          </div>
          <div class="card-erp">
            <h2 class="font-extrabold text-sm mb-3">Cotações Recentes B2B</h2>
            <table class="w-full text-xs">
              <thead><tr class="border-b text-left text-slate-400"><th class="py-2">Cliente</th><th class="py-2">Itens</th><th class="py-2">Estado</th></tr></thead>
              <tbody>
                ${this.db.cotacoesERP.map(c => `
                  <tr class="border-b"><td class="py-2 font-bold">${c.cliente}</td><td class="py-2">${c.itens}</td><td class="py-2"><span class="badge-orange">${c.estado}</span></td></tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    `;
  }
};

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  app.updateHeaderCartBadge();
  app.navigate('home');
});
