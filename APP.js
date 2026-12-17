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
      // ---- IMPORTAÇÃO DE CATÁLOGOS RECEBIDOS DE FORNECEDORES (17/12/2026) ----
      ...[{"id":"SOG-101","nome":"BALDE 8L","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-101","precoBase":1506.23,"precoCusto":1204.98,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"101","Preço de aquisição (inclui IVA)":"AOA 1,204.98","Preço de venda indicativo (+25%)":"AOA 1,506.23","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-105","nome":"BALDE 45L","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-105","precoBase":6458.1,"precoCusto":5166.48,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"105","Preço de aquisição (inclui IVA)":"AOA 5,166.48","Preço de venda indicativo (+25%)":"AOA 6,458.10","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-170","nome":"BALDE 8L@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-170","precoBase":1425,"precoCusto":1140,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"170","Preço de aquisição (inclui IVA)":"AOA 1,140.00","Preço de venda indicativo (+25%)":"AOA 1,425.00","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-169","nome":"BALDE 45L@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-169","precoBase":5141.4,"precoCusto":4113.12,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"169","Preço de aquisição (inclui IVA)":"AOA 4,113.12","Preço de venda indicativo (+25%)":"AOA 5,141.40","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-108","nome":"BALDE 10L","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-108","precoBase":1747.05,"precoCusto":1397.64,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"108","Preço de aquisição (inclui IVA)":"AOA 1,397.64","Preço de venda indicativo (+25%)":"AOA 1,747.05","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-107","nome":"BALDE 140L","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-107","precoBase":20324.78,"precoCusto":16259.82,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"107","Preço de aquisição (inclui IVA)":"AOA 16,259.82","Preço de venda indicativo (+25%)":"AOA 20,324.78","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-163","nome":"BALDE 10L@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-163","precoBase":1343.78,"precoCusto":1075.02,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"163","Preço de aquisição (inclui IVA)":"AOA 1,075.02","Preço de venda indicativo (+25%)":"AOA 1,343.78","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-164","nome":"BALDE 140L@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-164","precoBase":15441.3,"precoCusto":12353.04,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"164","Preço de aquisição (inclui IVA)":"AOA 12,353.04","Preço de venda indicativo (+25%)":"AOA 15,441.30","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-113","nome":"BALDE 15L NOVO","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-113","precoBase":2255.77,"precoCusto":1804.62,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"113","Preço de aquisição (inclui IVA)":"AOA 1,804.62","Preço de venda indicativo (+25%)":"AOA 2,255.77","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-177","nome":"BALDE 110L","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-177","precoBase":16188,"precoCusto":12950.4,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"177","Preço de aquisição (inclui IVA)":"AOA 12,950.40","Preço de venda indicativo (+25%)":"AOA 16,188.00","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-165","nome":"BALDE 15L NOVO@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-165","precoBase":1812.6,"precoCusto":1450.08,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"165","Preço de aquisição (inclui IVA)":"AOA 1,450.08","Preço de venda indicativo (+25%)":"AOA 1,812.60","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-178","nome":"BALDE 110L@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-178","precoBase":13266.75,"precoCusto":10613.4,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"178","Preço de aquisição (inclui IVA)":"AOA 10,613.40","Preço de venda indicativo (+25%)":"AOA 13,266.75","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-110","nome":"BALDE 25L","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-110","precoBase":4118.25,"precoCusto":3294.6,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"110","Preço de aquisição (inclui IVA)":"AOA 3,294.60","Preço de venda indicativo (+25%)":"AOA 4,118.25","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-109","nome":"BALDE DE LIXO","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-109","precoBase":3355.88,"precoCusto":2684.7,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"109","Preço de aquisição (inclui IVA)":"AOA 2,684.70","Preço de venda indicativo (+25%)":"AOA 3,355.88","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-166","nome":"BALDE 25L@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-166","precoBase":3187.73,"precoCusto":2550.18,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"166","Preço de aquisição (inclui IVA)":"AOA 2,550.18","Preço de venda indicativo (+25%)":"AOA 3,187.73","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-171","nome":"BALDE DE LIXO@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-171","precoBase":2700.38,"precoCusto":2160.3,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"171","Preço de aquisição (inclui IVA)":"AOA 2,160.30","Preço de venda indicativo (+25%)":"AOA 2,700.38","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-104","nome":"BALDE 30L","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-104","precoBase":5081.55,"precoCusto":4065.24,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"104","Preço de aquisição (inclui IVA)":"AOA 4,065.24","Preço de venda indicativo (+25%)":"AOA 5,081.55","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-115","nome":"BALDE DE LIXO MEDIA","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-115","precoBase":8394.67,"precoCusto":6715.74,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"115","Preço de aquisição (inclui IVA)":"AOA 6,715.74","Preço de venda indicativo (+25%)":"AOA 8,394.67","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-167","nome":"BALDE 30L@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-167","precoBase":4049.85,"precoCusto":3239.88,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"167","Preço de aquisição (inclui IVA)":"AOA 3,239.88","Preço de venda indicativo (+25%)":"AOA 4,049.85","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-172","nome":"BALDE DE LIXO MEDIA@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-172","precoBase":6389.7,"precoCusto":5111.76,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"172","Preço de aquisição (inclui IVA)":"AOA 5,111.76","Preço de venda indicativo (+25%)":"AOA 6,389.70","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-114","nome":"BALDE 35L","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-114","precoBase":6260.03,"precoCusto":5008.02,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"114","Preço de aquisição (inclui IVA)":"AOA 5,008.02","Preço de venda indicativo (+25%)":"AOA 6,260.03","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-168","nome":"BALDE 35L @2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-168","precoBase":4993.2,"precoCusto":3994.56,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"168","Preço de aquisição (inclui IVA)":"AOA 3,994.56","Preço de venda indicativo (+25%)":"AOA 4,993.20","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-111","nome":"BALDE TINTA OLEO MASSA 25L","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-111","precoBase":6912.68,"precoCusto":5530.14,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"111","Preço de aquisição (inclui IVA)":"AOA 5,530.14","Preço de venda indicativo (+25%)":"AOA 6,912.68","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-173","nome":"BALDE TINTA OLEO MASSA 25L@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-173","precoBase":5514.75,"precoCusto":4411.8,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"173","Preço de aquisição (inclui IVA)":"AOA 4,411.80","Preço de venda indicativo (+25%)":"AOA 5,514.75","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-400","nome":"BALDE 5L (YOGURT/ TINTA/ DETERGENTE)","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-400","precoBase":1043.1,"precoCusto":834.48,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"400","Preço de aquisição (inclui IVA)":"AOA 834.48","Preço de venda indicativo (+25%)":"AOA 1,043.10","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-668","nome":"BALDE DE LIX 120L","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-668","precoBase":44374.5,"precoCusto":35499.6,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"668","Preço de aquisição (inclui IVA)":"AOA 35,499.60","Preço de venda indicativo (+25%)":"AOA 44,374.50","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-542","nome":"BALDE 5L (YOGURT/ TINTA/ )TRANSPARENT","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-542","precoBase":1137.15,"precoCusto":909.72,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"542","Preço de aquisição (inclui IVA)":"AOA 909.72","Preço de venda indicativo (+25%)":"AOA 1,137.15","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-669","nome":"BALDE DE LIX 45L","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-669","precoBase":14163.08,"precoCusto":11330.46,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"669","Preço de aquisição (inclui IVA)":"AOA 11,330.46","Preço de venda indicativo (+25%)":"AOA 14,163.08","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-702","nome":"BANCO PEQUENO","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-702","precoBase":1757.03,"precoCusto":1405.62,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"702","Preço de aquisição (inclui IVA)":"AOA 1,405.62","Preço de venda indicativo (+25%)":"AOA 1,757.03","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-703","nome":"BANCO GRANDE NOVO","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-703","precoBase":4119.67,"precoCusto":3295.74,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"703","Preço de aquisição (inclui IVA)":"AOA 3,295.74","Preço de venda indicativo (+25%)":"AOA 4,119.67","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-715","nome":"BANCO PEQUENO@ 2C","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-715","precoBase":1360.88,"precoCusto":1088.7,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"715","Preço de aquisição (inclui IVA)":"AOA 1,088.70","Preço de venda indicativo (+25%)":"AOA 1,360.88","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-720","nome":"BANCO GRANDE NOVO@ 2C","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-720","precoBase":3290.33,"precoCusto":2632.26,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"720","Preço de aquisição (inclui IVA)":"AOA 2,632.26","Preço de venda indicativo (+25%)":"AOA 3,290.33","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-701","nome":"BANCO GRANDE","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-701","precoBase":4349.1,"precoCusto":3479.28,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"701","Preço de aquisição (inclui IVA)":"AOA 3,479.28","Preço de venda indicativo (+25%)":"AOA 4,349.10","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-704","nome":"BANCO GRANDE BAMBO","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-704","precoBase":4133.93,"precoCusto":3307.14,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"704","Preço de aquisição (inclui IVA)":"AOA 3,307.14","Preço de venda indicativo (+25%)":"AOA 4,133.93","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-714","nome":"BANCO GRANDE@ 2C","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-714","precoBase":3164.93,"precoCusto":2531.94,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"714","Preço de aquisição (inclui IVA)":"AOA 2,531.94","Preço de venda indicativo (+25%)":"AOA 3,164.93","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-719","nome":"BANCO GRANDE BAMBO@ 2C","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-719","precoBase":3180.6,"precoCusto":2544.48,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"719","Preço de aquisição (inclui IVA)":"AOA 2,544.48","Preço de venda indicativo (+25%)":"AOA 3,180.60","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-730","nome":"BANCO PREMIUM GRANDE","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-730","precoBase":4780.88,"precoCusto":3824.7,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"730","Preço de aquisição (inclui IVA)":"AOA 3,824.70","Preço de venda indicativo (+25%)":"AOA 4,780.88","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-732","nome":"BANCO PREMIUM GRANDE @2C","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-732","precoBase":4320.6,"precoCusto":3456.48,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"732","Preço de aquisição (inclui IVA)":"AOA 3,456.48","Preço de venda indicativo (+25%)":"AOA 4,320.60","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-201","nome":"BANHEIRA JUMBO","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-201","precoBase":10352.63,"precoCusto":8282.1,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"201","Preço de aquisição (inclui IVA)":"AOA 8,282.10","Preço de venda indicativo (+25%)":"AOA 10,352.63","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-205","nome":"BANHEIRA NOVO","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-205","precoBase":5430.68,"precoCusto":4344.54,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"205","Preço de aquisição (inclui IVA)":"AOA 4,344.54","Preço de venda indicativo (+25%)":"AOA 5,430.68","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-294","nome":"BANHEIRA JUMBO@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-294","precoBase":8021.33,"precoCusto":6417.06,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"294","Preço de aquisição (inclui IVA)":"AOA 6,417.06","Preço de venda indicativo (+25%)":"AOA 8,021.33","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-273","nome":"BANHEIRA NOVO@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-273","precoBase":4218,"precoCusto":3374.4,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"273","Preço de aquisição (inclui IVA)":"AOA 3,374.40","Preço de venda indicativo (+25%)":"AOA 4,218.00","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-202","nome":"BANHEIRA GRANDE","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-202","precoBase":5387.93,"precoCusto":4310.34,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"202","Preço de aquisição (inclui IVA)":"AOA 4,310.34","Preço de venda indicativo (+25%)":"AOA 5,387.93","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-206","nome":"BANHEIRA MEDIA","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-206","precoBase":1566.07,"precoCusto":1252.86,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"206","Preço de aquisição (inclui IVA)":"AOA 1,252.86","Preço de venda indicativo (+25%)":"AOA 1,566.07","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-291","nome":"BANHEIRA GRANDE@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-291","precoBase":4062.68,"precoCusto":3250.14,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"291","Preço de aquisição (inclui IVA)":"AOA 3,250.14","Preço de venda indicativo (+25%)":"AOA 4,062.68","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-270","nome":"BANHEIRA MEDIA@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-270","precoBase":1209.83,"precoCusto":967.86,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"270","Preço de aquisição (inclui IVA)":"AOA 967.86","Preço de venda indicativo (+25%)":"AOA 1,209.83","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-203","nome":"BANHEIRA GRANDE COM PEGA","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-203","precoBase":7622.33,"precoCusto":6097.86,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"203","Preço de aquisição (inclui IVA)":"AOA 6,097.86","Preço de venda indicativo (+25%)":"AOA 7,622.33","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-207","nome":"BANHEIRA MEDIA ROSA","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-207","precoBase":1640.18,"precoCusto":1312.14,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"207","Preço de aquisição (inclui IVA)":"AOA 1,312.14","Preço de venda indicativo (+25%)":"AOA 1,640.18","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-292","nome":"BANHEIRA GRANDE COM PEGA@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-292","precoBase":5618.78,"precoCusto":4495.02,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"292","Preço de aquisição (inclui IVA)":"AOA 4,495.02","Preço de venda indicativo (+25%)":"AOA 5,618.78","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-297","nome":"BANHEIRA MEDIA ROSA@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-297","precoBase":1269.68,"precoCusto":1015.74,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"297","Preço de aquisição (inclui IVA)":"AOA 1,015.74","Preço de venda indicativo (+25%)":"AOA 1,269.68","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-204","nome":"BANHEIRA HUAMBO","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-204","precoBase":3962.93,"precoCusto":3170.34,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"204","Preço de aquisição (inclui IVA)":"AOA 3,170.34","Preço de venda indicativo (+25%)":"AOA 3,962.93","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-208","nome":"BANHEIRA PETITA","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-208","precoBase":937.65,"precoCusto":750.12,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"208","Preço de aquisição (inclui IVA)":"AOA 750.12","Preço de venda indicativo (+25%)":"AOA 937.65","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-271","nome":"BANHEIRA HUAMBO@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-271","precoBase":2955.45,"precoCusto":2364.36,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"271","Preço de aquisição (inclui IVA)":"AOA 2,364.36","Preço de venda indicativo (+25%)":"AOA 2,955.45","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-298","nome":"BANHEIRA PETITA@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-298","precoBase":725.33,"precoCusto":580.26,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"298","Preço de aquisição (inclui IVA)":"AOA 580.26","Preço de venda indicativo (+25%)":"AOA 725.33","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-209","nome":"BANHEIRA PETITA NOVA","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-209","precoBase":1061.63,"precoCusto":849.3,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"209","Preço de aquisição (inclui IVA)":"AOA 849.30","Preço de venda indicativo (+25%)":"AOA 1,061.63","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-216","nome":"BANHEIRA FLORA 40LTR","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-216","precoBase":3521.18,"precoCusto":2816.94,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"216","Preço de aquisição (inclui IVA)":"AOA 2,816.94","Preço de venda indicativo (+25%)":"AOA 3,521.18","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-272","nome":"BANHEIRA PETITA NOVA@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-272","precoBase":807.98,"precoCusto":646.38,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"272","Preço de aquisição (inclui IVA)":"AOA 646.38","Preço de venda indicativo (+25%)":"AOA 807.98","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-287","nome":"BANHEIRA FLORA 40LTR@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-287","precoBase":2478.07,"precoCusto":1982.46,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"287","Preço de aquisição (inclui IVA)":"AOA 1,982.46","Preço de venda indicativo (+25%)":"AOA 2,478.07","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-210","nome":"BANHEIRA MALANGA","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-210","precoBase":3687.9,"precoCusto":2950.32,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"210","Preço de aquisição (inclui IVA)":"AOA 2,950.32","Preço de venda indicativo (+25%)":"AOA 3,687.90","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-220","nome":"BANHEIRA BON JESUS COM TAMPA","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-220","precoBase":2262.9,"precoCusto":1810.32,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"220","Preço de aquisição (inclui IVA)":"AOA 1,810.32","Preço de venda indicativo (+25%)":"AOA 2,262.90","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-295","nome":"BANHEIRA MALANGA@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-295","precoBase":2805.83,"precoCusto":2244.66,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"295","Preço de aquisição (inclui IVA)":"AOA 2,244.66","Preço de venda indicativo (+25%)":"AOA 2,805.83","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-284","nome":"Produto Sogeplast código 284","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-284","precoBase":1737.08,"precoCusto":1389.66,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"284","Preço de aquisição (inclui IVA)":"AOA 1,389.66","Preço de venda indicativo (+25%)":"AOA 1,737.08","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-211","nome":"BANHEIRA MALANGA ROSA","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-211","precoBase":4112.55,"precoCusto":3290.04,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"211","Preço de aquisição (inclui IVA)":"AOA 3,290.04","Preço de venda indicativo (+25%)":"AOA 4,112.55","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-218","nome":"BANHEIRA BON JESUS SEM TAMPA","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-218","precoBase":1450.65,"precoCusto":1160.52,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"218","Preço de aquisição (inclui IVA)":"AOA 1,160.52","Preço de venda indicativo (+25%)":"AOA 1,450.65","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-296","nome":"BANHEIRA MALANGA ROSA@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-296","precoBase":2687.55,"precoCusto":2150.04,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"296","Preço de aquisição (inclui IVA)":"AOA 2,150.04","Preço de venda indicativo (+25%)":"AOA 2,687.55","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-285","nome":"Produto Sogeplast código 285","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-285","precoBase":1094.4,"precoCusto":875.52,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"285","Preço de aquisição (inclui IVA)":"AOA 875.52","Preço de venda indicativo (+25%)":"AOA 1,094.40","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-212","nome":"BANHEIRA BEBE","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-212","precoBase":3675.08,"precoCusto":2940.06,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"212","Preço de aquisição (inclui IVA)":"AOA 2,940.06","Preço de venda indicativo (+25%)":"AOA 3,675.08","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-221","nome":"BANHEIRA BENGO COM TAMPA","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-221","precoBase":1668.68,"precoCusto":1334.94,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"221","Preço de aquisição (inclui IVA)":"AOA 1,334.94","Preço de venda indicativo (+25%)":"AOA 1,668.68","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-280","nome":"BANHEIRA BEBE@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-280","precoBase":2820.08,"precoCusto":2256.06,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"280","Preço de aquisição (inclui IVA)":"AOA 2,256.06","Preço de venda indicativo (+25%)":"AOA 2,820.08","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-275","nome":"BANHEIRA BENGO COM TAMPA@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-275","precoBase":1390.8,"precoCusto":1112.64,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"275","Preço de aquisição (inclui IVA)":"AOA 1,112.64","Preço de venda indicativo (+25%)":"AOA 1,390.80","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-214","nome":"Produto Sogeplast código 214","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-214","precoBase":4062.68,"precoCusto":3250.14,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"214","Preço de aquisição (inclui IVA)":"AOA 3,250.14","Preço de venda indicativo (+25%)":"AOA 4,062.68","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-258","nome":"BANHEIRA FLORA 80LTR","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-258","precoBase":8331.98,"precoCusto":6665.58,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"258","Preço de aquisição (inclui IVA)":"AOA 6,665.58","Preço de venda indicativo (+25%)":"AOA 8,331.98","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-286","nome":"Produto Sogeplast código 286","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-286","precoBase":3125.03,"precoCusto":2500.02,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"286","Preço de aquisição (inclui IVA)":"AOA 2,500.02","Preço de venda indicativo (+25%)":"AOA 3,125.03","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-289","nome":"BANHEIRA FLORA 80LTR@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-289","precoBase":5899.5,"precoCusto":4719.6,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"289","Preço de aquisição (inclui IVA)":"AOA 4,719.60","Preço de venda indicativo (+25%)":"AOA 5,899.50","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-215","nome":"BANHEIRA FLORA 5LTR","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-215","precoBase":668.33,"precoCusto":534.66,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"215","Preço de aquisição (inclui IVA)":"AOA 534.66","Preço de venda indicativo (+25%)":"AOA 668.33","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-260","nome":"BANHEIRA FLORA 60LTR","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-260","precoBase":5721.38,"precoCusto":4577.1,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"260","Preço de aquisição (inclui IVA)":"AOA 4,577.10","Preço de venda indicativo (+25%)":"AOA 5,721.38","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-290","nome":"BANHEIRA FLORA 5LTR@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-290","precoBase":487.35,"precoCusto":389.88,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"290","Preço de aquisição (inclui IVA)":"AOA 389.88","Preço de venda indicativo (+25%)":"AOA 487.35","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-288","nome":"BANHEIRA FLORA 60LTR@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-288","precoBase":4424.63,"precoCusto":3539.7,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"288","Preço de aquisição (inclui IVA)":"AOA 3,539.70","Preço de venda indicativo (+25%)":"AOA 4,424.63","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-213","nome":"BANHEIRA BENGO SEM TAMPA","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-213","precoBase":1218.38,"precoCusto":974.7,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"213","Preço de aquisição (inclui IVA)":"AOA 974.70","Preço de venda indicativo (+25%)":"AOA 1,218.38","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-219","nome":"BANHEIRA UIGE","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-219","precoBase":5962.2,"precoCusto":4769.76,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"219","Preço de aquisição (inclui IVA)":"AOA 4,769.76","Preço de venda indicativo (+25%)":"AOA 5,962.20","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-274","nome":"BANHEIRA BENGO SEM TAMPA@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-274","precoBase":981.83,"precoCusto":785.46,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"274","Preço de aquisição (inclui IVA)":"AOA 785.46","Preço de venda indicativo (+25%)":"AOA 981.83","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-334","nome":"BANHEIRA UIGE@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-334","precoBase":4075.5,"precoCusto":3260.4,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"334","Preço de aquisição (inclui IVA)":"AOA 3,260.40","Preço de venda indicativo (+25%)":"AOA 4,075.50","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-217","nome":"Produto Sogeplast código 217","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-217","precoBase":1037.4,"precoCusto":829.92,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"217","Preço de aquisição (inclui IVA)":"AOA 829.92","Preço de venda indicativo (+25%)":"AOA 1,037.40","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-293","nome":"BANHEIRA GRANDE FORTE@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-293","precoBase":4337.7,"precoCusto":3470.16,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"293","Preço de aquisição (inclui IVA)":"AOA 3,470.16","Preço de venda indicativo (+25%)":"AOA 4,337.70","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-227","nome":"BANHEIRA AUSTRALIA MEDIA","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-227","precoBase":2049.15,"precoCusto":1639.32,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"227","Preço de aquisição (inclui IVA)":"AOA 1,639.32","Preço de venda indicativo (+25%)":"AOA 2,049.15","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-267","nome":"Produto Sogeplast código 267","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-267","precoBase":48575.4,"precoCusto":38860.32,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"267","Preço de aquisição (inclui IVA)":"AOA 38,860.32","Preço de venda indicativo (+25%)":"AOA 48,575.40","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-279","nome":"BANHEIRA AUSTRALIA MEDIA@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-279","precoBase":1568.93,"precoCusto":1255.14,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"279","Preço de aquisição (inclui IVA)":"AOA 1,255.14","Preço de venda indicativo (+25%)":"AOA 1,568.93","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-276","nome":"Produto Sogeplast código 276","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-276","precoBase":43261.58,"precoCusto":34609.26,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"276","Preço de aquisição (inclui IVA)":"AOA 34,609.26","Preço de venda indicativo (+25%)":"AOA 43,261.58","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-228","nome":"BANHEIRA AUSTRALIA","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-228","precoBase":2724.6,"precoCusto":2179.68,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"228","Preço de aquisição (inclui IVA)":"AOA 2,179.68","Preço de venda indicativo (+25%)":"AOA 2,724.60","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-268","nome":"Produto Sogeplast código 268","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-268","precoBase":36125.18,"precoCusto":28900.14,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"268","Preço de aquisição (inclui IVA)":"AOA 28,900.14","Preço de venda indicativo (+25%)":"AOA 36,125.18","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-278","nome":"BANHEIRA AUSTRALIA@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-278","precoBase":2081.93,"precoCusto":1665.54,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"278","Preço de aquisição (inclui IVA)":"AOA 1,665.54","Preço de venda indicativo (+25%)":"AOA 2,081.93","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-277","nome":"Produto Sogeplast código 277","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-277","precoBase":24179.4,"precoCusto":19343.52,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"277","Preço de aquisição (inclui IVA)":"AOA 19,343.52","Preço de venda indicativo (+25%)":"AOA 24,179.40","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-226","nome":"BANHEIRA SOL SEM TAMPA","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-226","precoBase":3106.5,"precoCusto":2485.2,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"226","Preço de aquisição (inclui IVA)":"AOA 2,485.20","Preço de venda indicativo (+25%)":"AOA 3,106.50","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-347","nome":"BANHEIRA GIRASOL PEQENA","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-347","precoBase":401.85,"precoCusto":321.48,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"347","Preço de aquisição (inclui IVA)":"AOA 321.48","Preço de venda indicativo (+25%)":"AOA 401.85","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-333","nome":"BANHEIRA SOL SEM TAMPA@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-333","precoBase":2509.43,"precoCusto":2007.54,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"333","Preço de aquisição (inclui IVA)":"AOA 2,007.54","Preço de venda indicativo (+25%)":"AOA 2,509.43","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-355","nome":"BANHEIRA GIRASOL PEQENA@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-355","precoBase":313.5,"precoCusto":250.8,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"355","Preço de aquisição (inclui IVA)":"AOA 250.80","Preço de venda indicativo (+25%)":"AOA 313.50","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-230","nome":"BANHEIRA SOL COM TAMPA","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-230","precoBase":5731.35,"precoCusto":4585.08,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"230","Preço de aquisição (inclui IVA)":"AOA 4,585.08","Preço de venda indicativo (+25%)":"AOA 5,731.35","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-348","nome":"BANHEIRA GERASOL MEDIA","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-348","precoBase":699.68,"precoCusto":559.74,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"348","Preço de aquisição (inclui IVA)":"AOA 559.74","Preço de venda indicativo (+25%)":"AOA 699.68","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-300","nome":"BANHEIRA SOL COM TAMPA@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-300","precoBase":2850,"precoCusto":2280,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"300","Preço de aquisição (inclui IVA)":"AOA 2,280.00","Preço de venda indicativo (+25%)":"AOA 2,850.00","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-354","nome":"BANHEIRA GERASOL MEDIA@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-354","precoBase":608.47,"precoCusto":486.78,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"354","Preço de aquisição (inclui IVA)":"AOA 486.78","Preço de venda indicativo (+25%)":"AOA 608.47","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-349","nome":"BANHEIRA GERASOL COM PEGA","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-349","precoBase":1124.33,"precoCusto":899.46,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"349","Preço de aquisição (inclui IVA)":"AOA 899.46","Preço de venda indicativo (+25%)":"AOA 1,124.33","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-224","nome":"Produto Sogeplast código 224","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-224","precoBase":1550.4,"precoCusto":1240.32,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"224","Preço de aquisição (inclui IVA)":"AOA 1,240.32","Preço de venda indicativo (+25%)":"AOA 1,550.40","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-353","nome":"BANHEIRA GERASOL COM PEGA@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-353","precoBase":862.13,"precoCusto":689.7,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"353","Preço de aquisição (inclui IVA)":"AOA 689.70","Preço de venda indicativo (+25%)":"AOA 862.13","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-358","nome":"BANHEIRA MARIA","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-358","precoBase":4821.05,"precoCusto":3856.84,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"358","Preço de aquisição (inclui IVA)":"AOA 3,856.84","Preço de venda indicativo (+25%)":"AOA 4,821.05","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-359","nome":"BANHEIRA MARIA @ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-359","precoBase":2975.4,"precoCusto":2380.32,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"359","Preço de aquisição (inclui IVA)":"AOA 2,380.32","Preço de venda indicativo (+25%)":"AOA 2,975.40","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-366","nome":"BANHEIRA FRUTTOZA","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-366","precoBase":1462.05,"precoCusto":1169.64,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"366","Preço de aquisição (inclui IVA)":"AOA 1,169.64","Preço de venda indicativo (+25%)":"AOA 1,462.05","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-385","nome":"BANHEIRA FRUTOZA @ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-385","precoBase":1288.2,"precoCusto":1030.56,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"385","Preço de aquisição (inclui IVA)":"AOA 1,030.56","Preço de venda indicativo (+25%)":"AOA 1,288.20","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1901","nome":"BAU GRANDE 180L","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1901","precoBase":20475,"precoCusto":16380,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1901","Preço de aquisição (inclui IVA)":"AOA 16,380.00","Preço de venda indicativo (+25%)":"AOA 20,475.00","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1913","nome":"BAU GRANDE 180L@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1913","precoBase":16399.69,"precoCusto":13119.75,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1913","Preço de aquisição (inclui IVA)":"AOA 13,119.75","Preço de venda indicativo (+25%)":"AOA 16,399.69","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1902","nome":"BAU PEQUENO 120L","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1902","precoBase":14700,"precoCusto":11760,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1902","Preço de aquisição (inclui IVA)":"AOA 11,760.00","Preço de venda indicativo (+25%)":"AOA 14,700.00","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1919","nome":"BAUZINHO 20L","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1919","precoBase":4444.13,"precoCusto":3555.3,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1919","Preço de aquisição (inclui IVA)":"AOA 3,555.30","Preço de venda indicativo (+25%)":"AOA 4,444.13","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1914","nome":"BAU PEQUENO 120L@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1914","precoBase":11781,"precoCusto":9424.8,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1914","Preço de aquisição (inclui IVA)":"AOA 9,424.80","Preço de venda indicativo (+25%)":"AOA 11,781.00","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1920","nome":"BAUZINHO 20L @2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1920","precoBase":3556.88,"precoCusto":2845.5,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1920","Preço de aquisição (inclui IVA)":"AOA 2,845.50","Preço de venda indicativo (+25%)":"AOA 3,556.88","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1903","nome":"BAU DE BOLINHO 42L","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1903","precoBase":6075.56,"precoCusto":4860.45,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1903","Preço de aquisição (inclui IVA)":"AOA 4,860.45","Preço de venda indicativo (+25%)":"AOA 6,075.56","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1916","nome":"BAU DE BOLINHO 42L@ 2C","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1916","precoBase":4843.13,"precoCusto":3874.5,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1916","Preço de aquisição (inclui IVA)":"AOA 3,874.50","Preço de venda indicativo (+25%)":"AOA 4,843.13","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-301","nome":"CADEIRA CORACAO","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-301","precoBase":8500.13,"precoCusto":6800.1,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"301","Preço de aquisição (inclui IVA)":"AOA 6,800.10","Preço de venda indicativo (+25%)":"AOA 8,500.13","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-314","nome":"CADEIRA BAMBO FERRO","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-314","precoBase":16799.32,"precoCusto":13439.46,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"314","Preço de aquisição (inclui IVA)":"AOA 13,439.46","Preço de venda indicativo (+25%)":"AOA 16,799.32","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-336","nome":"CADEIRA CORACAO@ 2C","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-336","precoBase":6587.78,"precoCusto":5270.22,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"336","Preço de aquisição (inclui IVA)":"AOA 5,270.22","Preço de venda indicativo (+25%)":"AOA 6,587.78","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-335","nome":"CADEIRA BAMBO FERRO@ 2C","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-335","precoBase":14862.75,"precoCusto":11890.2,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"335","Preço de aquisição (inclui IVA)":"AOA 11,890.20","Preço de venda indicativo (+25%)":"AOA 14,862.75","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-302","nome":"CADEIRA NOVO","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-302","precoBase":8960.4,"precoCusto":7168.32,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"302","Preço de aquisição (inclui IVA)":"AOA 7,168.32","Preço de venda indicativo (+25%)":"AOA 8,960.40","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-330","nome":"CADEIRA NOVO@ 2C","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-330","precoBase":6545.03,"precoCusto":5236.02,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"330","Preço de aquisição (inclui IVA)":"AOA 5,236.02","Preço de venda indicativo (+25%)":"AOA 6,545.03","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-304","nome":"CADEIRA SEM BRAÇO","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-304","precoBase":8056.95,"precoCusto":6445.56,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"304","Preço de aquisição (inclui IVA)":"AOA 6,445.56","Preço de venda indicativo (+25%)":"AOA 8,056.95","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-307","nome":"CADEIRA DORIS","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-307","precoBase":9442.05,"precoCusto":7553.64,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"307","Preço de aquisição (inclui IVA)":"AOA 7,553.64","Preço de venda indicativo (+25%)":"AOA 9,442.05","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-317","nome":"CADEIRA SEM BRAÇO@ 2C","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-317","precoBase":5662.95,"precoCusto":4530.36,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"317","Preço de aquisição (inclui IVA)":"AOA 4,530.36","Preço de venda indicativo (+25%)":"AOA 5,662.95","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-332","nome":"CADEIRA DORIS@ 2C","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-332","precoBase":7317.38,"precoCusto":5853.9,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"332","Preço de aquisição (inclui IVA)":"AOA 5,853.90","Preço de venda indicativo (+25%)":"AOA 7,317.38","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-316","nome":"CADEIRA SEM BRAÇO FORTE","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-316","precoBase":10687.5,"precoCusto":8550,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"316","Preço de aquisição (inclui IVA)":"AOA 8,550.00","Preço de venda indicativo (+25%)":"AOA 10,687.50","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-303","nome":"CADEIRA PEQUENO ANTIGUA","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-303","precoBase":3582.45,"precoCusto":2865.96,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"303","Preço de aquisição (inclui IVA)":"AOA 2,865.96","Preço de venda indicativo (+25%)":"AOA 3,582.45","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-341","nome":"CADEIRA SEM BRAÇO FORTE@ 2C","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-341","precoBase":7499.78,"precoCusto":5999.82,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"341","Preço de aquisição (inclui IVA)":"AOA 5,999.82","Preço de venda indicativo (+25%)":"AOA 7,499.78","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-337","nome":"CADEIRA PEQUENO ANTIGUA @ 2C","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-337","precoBase":2775.9,"precoCusto":2220.72,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"337","Preço de aquisição (inclui IVA)":"AOA 2,220.72","Preço de venda indicativo (+25%)":"AOA 2,775.90","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-310","nome":"CADEIRA PEQUENO SEM BRAÇO","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-310","precoBase":2812.95,"precoCusto":2250.36,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"310","Preço de aquisição (inclui IVA)":"AOA 2,250.36","Preço de venda indicativo (+25%)":"AOA 2,812.95","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-311","nome":"CADEIRA PEQUENO BONECO","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-311","precoBase":3224.78,"precoCusto":2579.82,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"311","Preço de aquisição (inclui IVA)":"AOA 2,579.82","Preço de venda indicativo (+25%)":"AOA 3,224.78","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-340","nome":"CADEIRA PEQUENO SEM BRAÇO@ 2C","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-340","precoBase":2163.15,"precoCusto":1730.52,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"340","Preço de aquisição (inclui IVA)":"AOA 1,730.52","Preço de venda indicativo (+25%)":"AOA 2,163.15","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-338","nome":"CADEIRA PEQUENO BONECO@ 2C","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-338","precoBase":2499.45,"precoCusto":1999.56,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"338","Preço de aquisição (inclui IVA)":"AOA 1,999.56","Preço de venda indicativo (+25%)":"AOA 2,499.45","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-308","nome":"CADEIRA PEQUENO NOVO","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-308","precoBase":2713.2,"precoCusto":2170.56,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"308","Preço de aquisição (inclui IVA)":"AOA 2,170.56","Preço de venda indicativo (+25%)":"AOA 2,713.20","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-339","nome":"CADEIRA PEQUENO NOVO@ 2C","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-339","precoBase":2100.45,"precoCusto":1680.36,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"339","Preço de aquisição (inclui IVA)":"AOA 1,680.36","Preço de venda indicativo (+25%)":"AOA 2,100.45","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-593","nome":"CADEIRA BEBE DORIS","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-593","precoBase":3187.73,"precoCusto":2550.18,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"593","Preço de aquisição (inclui IVA)":"AOA 2,550.18","Preço de venda indicativo (+25%)":"AOA 3,187.73","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-637","nome":"CADEIRA BEBE DORIS@2C","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-637","precoBase":2637.68,"precoCusto":2110.14,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"637","Preço de aquisição (inclui IVA)":"AOA 2,110.14","Preço de venda indicativo (+25%)":"AOA 2,637.68","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-345","nome":"CADEIRA GRANDE","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-345","precoBase":10188.75,"precoCusto":8151,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"345","Preço de aquisição (inclui IVA)":"AOA 8,151.00","Preço de venda indicativo (+25%)":"AOA 10,188.75","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-320","nome":"CADEIRAO","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-320","precoBase":46249.8,"precoCusto":36999.84,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"320","Preço de aquisição (inclui IVA)":"AOA 36,999.84","Preço de venda indicativo (+25%)":"AOA 46,249.80","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-321","nome":"CADEIRA SEM BRAÇO FORTE NOVO","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-321","precoBase":9875.25,"precoCusto":7900.2,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"321","Preço de aquisição (inclui IVA)":"AOA 7,900.20","Preço de venda indicativo (+25%)":"AOA 9,875.25","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-605","nome":"CESTO QUADRADA GRANDE","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-605","precoBase":3575.33,"precoCusto":2860.26,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"605","Preço de aquisição (inclui IVA)":"AOA 2,860.26","Preço de venda indicativo (+25%)":"AOA 3,575.33","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-612","nome":"CESTINHO","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-612","precoBase":3087.98,"precoCusto":2470.38,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"612","Preço de aquisição (inclui IVA)":"AOA 2,470.38","Preço de venda indicativo (+25%)":"AOA 3,087.98","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-631","nome":"CESTO QUADRADA GRANDE@ 2C","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-631","precoBase":2850,"precoCusto":2280,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"631","Preço de aquisição (inclui IVA)":"AOA 2,280.00","Preço de venda indicativo (+25%)":"AOA 2,850.00","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-614","nome":"CESTINHO@ 2C","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-614","precoBase":2438.18,"precoCusto":1950.54,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"614","Preço de aquisição (inclui IVA)":"AOA 1,950.54","Preço de venda indicativo (+25%)":"AOA 2,438.18","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-602","nome":"CESTO REDONDO GRANDE","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-602","precoBase":3662.25,"precoCusto":2929.8,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"602","Preço de aquisição (inclui IVA)":"AOA 2,929.80","Preço de venda indicativo (+25%)":"AOA 3,662.25","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-604","nome":"CESTO DE COMPRA EMBALAGEM","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-604","precoBase":39986.93,"precoCusto":31989.54,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"604","Preço de aquisição (inclui IVA)":"AOA 31,989.54","Preço de venda indicativo (+25%)":"AOA 39,986.93","Embalagem do catálogo":"20","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-633","nome":"CESTO REDONDO GRANDE@ 2C","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-633","precoBase":2905.58,"precoCusto":2324.46,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"633","Preço de aquisição (inclui IVA)":"AOA 2,324.46","Preço de venda indicativo (+25%)":"AOA 2,905.58","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-629","nome":"Produto Sogeplast código 629","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-629","precoBase":32018.33,"precoCusto":25614.66,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"629","Preço de aquisição (inclui IVA)":"AOA 25,614.66","Preço de venda indicativo (+25%)":"AOA 32,018.33","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-607","nome":"CESTO COMPRIDO NOVA","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-607","precoBase":5490.53,"precoCusto":4392.42,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"607","Preço de aquisição (inclui IVA)":"AOA 4,392.42","Preço de venda indicativo (+25%)":"AOA 5,490.53","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-610","nome":"CESTO DE COMPRA ROSA","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-610","precoBase":2875.65,"precoCusto":2300.52,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"610","Preço de aquisição (inclui IVA)":"AOA 2,300.52","Preço de venda indicativo (+25%)":"AOA 2,875.65","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-628","nome":"CESTO COMPRIDO NOVA@ 2C","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-628","precoBase":4188.08,"precoCusto":3350.46,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"628","Preço de aquisição (inclui IVA)":"AOA 3,350.46","Preço de venda indicativo (+25%)":"AOA 4,188.08","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-630","nome":"CESTO DE COMPRA ROSA@ 2C","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-630","precoBase":2287.13,"precoCusto":1829.7,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"630","Preço de aquisição (inclui IVA)":"AOA 1,829.70","Preço de venda indicativo (+25%)":"AOA 2,287.13","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-608","nome":"CESTO QUADRADA NOVA","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-608","precoBase":6453.83,"precoCusto":5163.06,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"608","Preço de aquisição (inclui IVA)":"AOA 5,163.06","Preço de venda indicativo (+25%)":"AOA 6,453.83","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-664","nome":"COADOR DE LEGUMES","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-664","precoBase":7719.23,"precoCusto":6175.38,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"664","Preço de aquisição (inclui IVA)":"AOA 6,175.38","Preço de venda indicativo (+25%)":"AOA 7,719.23","Embalagem do catálogo":"10","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-632","nome":"CESTO QUADRADA NOVA@ 2C","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-632","precoBase":5167.05,"precoCusto":4133.64,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"632","Preço de aquisição (inclui IVA)":"AOA 4,133.64","Preço de venda indicativo (+25%)":"AOA 5,167.05","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-667","nome":"COADOR DE LEGUMES@2C","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-667","precoBase":6336.98,"precoCusto":5069.58,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"667","Preço de aquisição (inclui IVA)":"AOA 5,069.58","Preço de venda indicativo (+25%)":"AOA 6,336.98","Embalagem do catálogo":"10","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-901","nome":"ESTANTINHO TRIANGULAR","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-901","precoBase":6499.43,"precoCusto":5199.54,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"901","Preço de aquisição (inclui IVA)":"AOA 5,199.54","Preço de venda indicativo (+25%)":"AOA 6,499.43","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-920","nome":"ESTANTE COM RODA COBERTO NOVA","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-920","precoBase":9288.15,"precoCusto":7430.52,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"920","Preço de aquisição (inclui IVA)":"AOA 7,430.52","Preço de venda indicativo (+25%)":"AOA 9,288.15","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-902","nome":"ESTANTE COM RODA NOVA","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-902","precoBase":8961.83,"precoCusto":7169.46,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"902","Preço de aquisição (inclui IVA)":"AOA 7,169.46","Preço de venda indicativo (+25%)":"AOA 8,961.83","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-917","nome":"ESTANTE COM RODA NOVA@ 2C","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-917","precoBase":7170.6,"precoCusto":5736.48,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"917","Preço de aquisição (inclui IVA)":"AOA 5,736.48","Preço de venda indicativo (+25%)":"AOA 7,170.60","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-903","nome":"ESTANTE GRANDE","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-903","precoBase":10061.92,"precoCusto":8049.54,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"903","Preço de aquisição (inclui IVA)":"AOA 8,049.54","Preço de venda indicativo (+25%)":"AOA 10,061.92","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-609","nome":"CAIXA DE PAU/FRUTA GRANDE","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-609","precoBase":8934.19,"precoCusto":7147.35,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"609","Preço de aquisição (inclui IVA)":"AOA 7,147.35","Preço de venda indicativo (+25%)":"AOA 8,934.19","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-611","nome":"CAIXA DE FRUTAMEDIA","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-611","precoBase":2824.5,"precoCusto":2259.6,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"611","Preço de aquisição (inclui IVA)":"AOA 2,259.60","Preço de venda indicativo (+25%)":"AOA 2,824.50","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-606","nome":"CAIXA DE FRUTA","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-606","precoBase":3799.69,"precoCusto":3039.75,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"606","Preço de aquisição (inclui IVA)":"AOA 3,039.75","Preço de venda indicativo (+25%)":"AOA 3,799.69","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1109","nome":"JARRA PEQUENO 1L EMBALAGEM","categoria":"Utensílios Domésticos","subcategoria":"Catálogo Sogeplast","sku":"SOG-1109","precoBase":11237.55,"precoCusto":8990.04,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1109","Preço de aquisição (inclui IVA)":"AOA 8,990.04","Preço de venda indicativo (+25%)":"AOA 11,237.55","Embalagem do catálogo":"25","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1101","nome":"JARA 2.5L EMBALAGEM","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1101","precoBase":49900.65,"precoCusto":39920.52,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1101","Preço de aquisição (inclui IVA)":"AOA 39,920.52","Preço de venda indicativo (+25%)":"AOA 49,900.65","Embalagem do catálogo":"50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1137","nome":"JARRA PEQUENO 1L EMBALAGEM@ 2C","categoria":"Utensílios Domésticos","subcategoria":"Catálogo Sogeplast","sku":"SOG-1137","precoBase":10010.63,"precoCusto":8008.5,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1137","Preço de aquisição (inclui IVA)":"AOA 8,008.50","Preço de venda indicativo (+25%)":"AOA 10,010.63","Embalagem do catálogo":"25","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1136","nome":"JARA 2.5L EMBALAGEM@ 2C","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1136","precoBase":40039.65,"precoCusto":32031.72,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1136","Preço de aquisição (inclui IVA)":"AOA 32,031.72","Preço de venda indicativo (+25%)":"AOA 40,039.65","Embalagem do catálogo":"50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1108","nome":"JARRA GRANDE 3L EMBALAGEM","categoria":"Utensílios Domésticos","subcategoria":"Catálogo Sogeplast","sku":"SOG-1108","precoBase":56750.63,"precoCusto":45400.5,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1108","Preço de aquisição (inclui IVA)":"AOA 45,400.50","Preço de venda indicativo (+25%)":"AOA 56,750.63","Embalagem do catálogo":"50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1111","nome":"CAÇAROLA EMBALAGEM","categoria":"Utensílios Domésticos","subcategoria":"Catálogo Sogeplast","sku":"SOG-1111","precoBase":17142.75,"precoCusto":13714.2,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1111","Preço de aquisição (inclui IVA)":"AOA 13,714.20","Preço de venda indicativo (+25%)":"AOA 17,142.75","Embalagem do catálogo":"50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1135","nome":"JARRA GRANDE 3L EMBALAGEM@ 2C","categoria":"Utensílios Domésticos","subcategoria":"Catálogo Sogeplast","sku":"SOG-1135","precoBase":48250.5,"precoCusto":38600.4,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1135","Preço de aquisição (inclui IVA)":"AOA 38,600.40","Preço de venda indicativo (+25%)":"AOA 48,250.50","Embalagem do catálogo":"50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1131","nome":"CAÇAROLA EMBALAGEM@ 2C","categoria":"Utensílios Domésticos","subcategoria":"Catálogo Sogeplast","sku":"SOG-1131","precoBase":15643.65,"precoCusto":12514.92,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1131","Preço de aquisição (inclui IVA)":"AOA 12,514.92","Preço de venda indicativo (+25%)":"AOA 15,643.65","Embalagem do catálogo":"50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1102","nome":"COPO EMBALAGEM","categoria":"Utensílios Domésticos","subcategoria":"Catálogo Sogeplast","sku":"SOG-1102","precoBase":11518.28,"precoCusto":9214.62,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1102","Preço de aquisição (inclui IVA)":"AOA 9,214.62","Preço de venda indicativo (+25%)":"AOA 11,518.28","Embalagem do catálogo":"50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1127","nome":"COPO CANECA PP EMBALAGEM","categoria":"Utensílios Domésticos","subcategoria":"Catálogo Sogeplast","sku":"SOG-1127","precoBase":6275.7,"precoCusto":5020.56,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1127","Preço de aquisição (inclui IVA)":"AOA 5,020.56","Preço de venda indicativo (+25%)":"AOA 6,275.70","Embalagem do catálogo":"25","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1134","nome":"COPO EMBALAGEM@ 2C","categoria":"Utensílios Domésticos","subcategoria":"Catálogo Sogeplast","sku":"SOG-1134","precoBase":10124.63,"precoCusto":8099.7,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1134","Preço de aquisição (inclui IVA)":"AOA 8,099.70","Preço de venda indicativo (+25%)":"AOA 10,124.63","Embalagem do catálogo":"50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1132","nome":"COPO CANECA PP EMBALAGEM@ 2C","categoria":"Utensílios Domésticos","subcategoria":"Catálogo Sogeplast","sku":"SOG-1132","precoBase":5362.28,"precoCusto":4289.82,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1132","Preço de aquisição (inclui IVA)":"AOA 4,289.82","Preço de venda indicativo (+25%)":"AOA 5,362.28","Embalagem do catálogo":"24","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1107","nome":"COPO BOLA EMBALAGEM","categoria":"Utensílios Domésticos","subcategoria":"Catálogo Sogeplast","sku":"SOG-1107","precoBase":16199.4,"precoCusto":12959.52,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1107","Preço de aquisição (inclui IVA)":"AOA 12,959.52","Preço de venda indicativo (+25%)":"AOA 16,199.40","Embalagem do catálogo":"50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1133","nome":"COPO BOLA EMBALAGEM@ 2C","categoria":"Utensílios Domésticos","subcategoria":"Catálogo Sogeplast","sku":"SOG-1133","precoBase":12937.58,"precoCusto":10350.06,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1133","Preço de aquisição (inclui IVA)":"AOA 10,350.06","Preço de venda indicativo (+25%)":"AOA 12,937.58","Embalagem do catálogo":"50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1104","nome":"Produto Sogeplast código 1104","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1104","precoBase":20787.9,"precoCusto":16630.32,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1104","Preço de aquisição (inclui IVA)":"AOA 16,630.32","Preço de venda indicativo (+25%)":"AOA 20,787.90","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1112","nome":"COPO DE VINHO EMBALAGEM","categoria":"Utensílios Domésticos","subcategoria":"Catálogo Sogeplast","sku":"SOG-1112","precoBase":13412.1,"precoCusto":10729.68,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1112","Preço de aquisição (inclui IVA)":"AOA 10,729.68","Preço de venda indicativo (+25%)":"AOA 13,412.10","Embalagem do catálogo":"24","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1146","nome":"Produto Sogeplast código 1146","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1146","precoBase":17335.13,"precoCusto":13868.1,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1146","Preço de aquisição (inclui IVA)":"AOA 13,868.10","Preço de venda indicativo (+25%)":"AOA 17,335.13","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1144","nome":"COPO DE CHAMPANHA EMBALAGEM","categoria":"Utensílios Domésticos","subcategoria":"Catálogo Sogeplast","sku":"SOG-1144","precoBase":10204.42,"precoCusto":8163.54,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1144","Preço de aquisição (inclui IVA)":"AOA 8,163.54","Preço de venda indicativo (+25%)":"AOA 10,204.42","Embalagem do catálogo":"24","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1147","nome":"COPO GRANDE PP EMBALAGEM","categoria":"Utensílios Domésticos","subcategoria":"Catálogo Sogeplast","sku":"SOG-1147","precoBase":13745.55,"precoCusto":10996.44,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1147","Preço de aquisição (inclui IVA)":"AOA 10,996.44","Preço de venda indicativo (+25%)":"AOA 13,745.55","Embalagem do catálogo":"50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1155","nome":"Produto Sogeplast código 1155","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1155","precoBase":16874.85,"precoCusto":13499.88,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1155","Preço de aquisição (inclui IVA)":"AOA 13,499.88","Preço de venda indicativo (+25%)":"AOA 16,874.85","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1305","nome":"TILGELINHA EMBALAGEM","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1305","precoBase":17236.8,"precoCusto":13789.44,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1305","Preço de aquisição (inclui IVA)":"AOA 13,789.44","Preço de venda indicativo (+25%)":"AOA 17,236.80","Embalagem do catálogo":"50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1301","nome":"TIGELA EMBALAGEM","categoria":"Utensílios Domésticos","subcategoria":"Catálogo Sogeplast","sku":"SOG-1301","precoBase":27955.65,"precoCusto":22364.52,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1301","Preço de aquisição (inclui IVA)":"AOA 22,364.52","Preço de venda indicativo (+25%)":"AOA 27,955.65","Embalagem do catálogo":"25","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1331","nome":"TIGELINHA EMABALAGEM @2C (50)","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1331","precoBase":15538.2,"precoCusto":12430.56,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1331","Preço de aquisição (inclui IVA)":"AOA 12,430.56","Preço de venda indicativo (+25%)":"AOA 15,538.20","Embalagem do catálogo":"50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1302","nome":"TIGELA 2L EMBALAGEM","categoria":"Utensílios Domésticos","subcategoria":"Catálogo Sogeplast","sku":"SOG-1302","precoBase":29849.48,"precoCusto":23879.58,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1302","Preço de aquisição (inclui IVA)":"AOA 23,879.58","Preço de venda indicativo (+25%)":"AOA 29,849.48","Embalagem do catálogo":"50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1306","nome":"MARMITA 1.5L EMBALAGEM","categoria":"Utensílios Domésticos","subcategoria":"Catálogo Sogeplast","sku":"SOG-1306","precoBase":22509.3,"precoCusto":18007.44,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1306","Preço de aquisição (inclui IVA)":"AOA 18,007.44","Preço de venda indicativo (+25%)":"AOA 22,509.30","Embalagem do catálogo":"50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1304","nome":"TIGELA 3.2L EMBALAGEM","categoria":"Utensílios Domésticos","subcategoria":"Catálogo Sogeplast","sku":"SOG-1304","precoBase":35499.6,"precoCusto":28399.68,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1304","Preço de aquisição (inclui IVA)":"AOA 28,399.68","Preço de venda indicativo (+25%)":"AOA 35,499.60","Embalagem do catálogo":"50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1307","nome":"MARMITA 2.5L EMBALAGEM","categoria":"Utensílios Domésticos","subcategoria":"Catálogo Sogeplast","sku":"SOG-1307","precoBase":30180.08,"precoCusto":24144.06,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1307","Preço de aquisição (inclui IVA)":"AOA 24,144.06","Preço de venda indicativo (+25%)":"AOA 30,180.08","Embalagem do catálogo":"50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1303","nome":"TIGELA 5L EMBALAGEM","categoria":"Utensílios Domésticos","subcategoria":"Catálogo Sogeplast","sku":"SOG-1303","precoBase":48937.35,"precoCusto":39149.88,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1303","Preço de aquisição (inclui IVA)":"AOA 39,149.88","Preço de venda indicativo (+25%)":"AOA 48,937.35","Embalagem do catálogo":"50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1308","nome":"MARMITA 4L EMBALAGEM","categoria":"Utensílios Domésticos","subcategoria":"Catálogo Sogeplast","sku":"SOG-1308","precoBase":43174.65,"precoCusto":34539.72,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1308","Preço de aquisição (inclui IVA)":"AOA 34,539.72","Preço de venda indicativo (+25%)":"AOA 43,174.65","Embalagem do catálogo":"50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1342","nome":"Produto Sogeplast código 1342","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1342","precoBase":28125.23,"precoCusto":22500.18,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1342","Preço de aquisição (inclui IVA)":"AOA 22,500.18","Preço de venda indicativo (+25%)":"AOA 28,125.23","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1350","nome":"Produto Sogeplast código 1350","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1350","precoBase":17888.03,"precoCusto":14310.42,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1350","Preço de aquisição (inclui IVA)":"AOA 14,310.42","Preço de venda indicativo (+25%)":"AOA 17,888.03","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1358","nome":"Produto Sogeplast código 1358","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1358","precoBase":27937.13,"precoCusto":22349.7,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1358","Preço de aquisição (inclui IVA)":"AOA 22,349.70","Preço de venda indicativo (+25%)":"AOA 27,937.13","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1801","nome":"PRATO DE SOPA EMBALAGEM","categoria":"Utensílios Domésticos","subcategoria":"Catálogo Sogeplast","sku":"SOG-1801","precoBase":12524.33,"precoCusto":10019.46,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1801","Preço de aquisição (inclui IVA)":"AOA 10,019.46","Preço de venda indicativo (+25%)":"AOA 12,524.33","Embalagem do catálogo":"1x50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1819","nome":"PRATO DE FRUTA PP EMBALAGEM","categoria":"Utensílios Domésticos","subcategoria":"Catálogo Sogeplast","sku":"SOG-1819","precoBase":15625.13,"precoCusto":12500.1,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1819","Preço de aquisição (inclui IVA)":"AOA 12,500.10","Preço de venda indicativo (+25%)":"AOA 15,625.13","Embalagem do catálogo":"1x25","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1802","nome":"Produto Sogeplast código 1802","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1802","precoBase":23124.9,"precoCusto":18499.92,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1802","Preço de aquisição (inclui IVA)":"AOA 18,499.92","Preço de venda indicativo (+25%)":"AOA 23,124.90","Embalagem do catálogo":"50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1818","nome":"Produto Sogeplast código 1818","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1818","precoBase":24099.6,"precoCusto":19279.68,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1818","Preço de aquisição (inclui IVA)":"AOA 19,279.68","Preço de venda indicativo (+25%)":"AOA 24,099.60","Embalagem do catálogo":"25","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1803","nome":"Produto Sogeplast código 1803","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1803","precoBase":27999.83,"precoCusto":22399.86,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1803","Preço de aquisição (inclui IVA)":"AOA 22,399.86","Preço de venda indicativo (+25%)":"AOA 27,999.83","Embalagem do catálogo":"50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1805","nome":"Produto Sogeplast código 1805","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1805","precoBase":34037.55,"precoCusto":27230.04,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1805","Preço de aquisição (inclui IVA)":"AOA 27,230.04","Preço de venda indicativo (+25%)":"AOA 34,037.55","Embalagem do catálogo":"25","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1804","nome":"PRATO PLASTICO","categoria":"Utensílios Domésticos","subcategoria":"Catálogo Sogeplast","sku":"SOG-1804","precoBase":16575.6,"precoCusto":13260.48,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1804","Preço de aquisição (inclui IVA)":"AOA 13,260.48","Preço de venda indicativo (+25%)":"AOA 16,575.60","Embalagem do catálogo":"1x50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1809","nome":"Produto Sogeplast código 1809","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1809","precoBase":40025.4,"precoCusto":32020.32,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1809","Preço de aquisição (inclui IVA)":"AOA 32,020.32","Preço de venda indicativo (+25%)":"AOA 40,025.40","Embalagem do catálogo":"25","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1359","nome":"TAÇA COM TAMPA EMABALAGEM","categoria":"Utensílios Domésticos","subcategoria":"Catálogo Sogeplast","sku":"SOG-1359","precoBase":21550.28,"precoCusto":17240.22,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1359","Preço de aquisição (inclui IVA)":"AOA 17,240.22","Preço de venda indicativo (+25%)":"AOA 21,550.28","Embalagem do catálogo":"1x50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1826","nome":"Produto Sogeplast código 1826","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1826","precoBase":37912.13,"precoCusto":30329.7,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1826","Preço de aquisição (inclui IVA)":"AOA 30,329.70","Preço de venda indicativo (+25%)":"AOA 37,912.13","Embalagem do catálogo":"25","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1806","nome":"TABULEIRO EMBALAGEM","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1806","precoBase":66302.4,"precoCusto":53041.92,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1806","Preço de aquisição (inclui IVA)":"AOA 53,041.92","Preço de venda indicativo (+25%)":"AOA 66,302.40","Embalagem do catálogo":"50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1815","nome":"TABULEIRO EMBALAGEM@ 2C","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1815","precoBase":53031.38,"precoCusto":42425.1,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1815","Preço de aquisição (inclui IVA)":"AOA 42,425.10","Preço de venda indicativo (+25%)":"AOA 53,031.38","Embalagem do catálogo":"50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1822","nome":"TABULEIRO COM DESENHO GRANDE","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1822","precoBase":24974.55,"precoCusto":19979.64,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1822","Preço de aquisição (inclui IVA)":"AOA 19,979.64","Preço de venda indicativo (+25%)":"AOA 24,974.55","Embalagem do catálogo":"10","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1388","nome":"CONJUNTO DE COZINHA CONJUNTO","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1388","precoBase":2143.2,"precoCusto":1714.56,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1388","Preço de aquisição (inclui IVA)":"AOA 1,714.56","Preço de venda indicativo (+25%)":"AOA 2,143.20","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-501","nome":"MESA QUADRADA 90x90","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-501","precoBase":22237.13,"precoCusto":17789.7,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"501","Preço de aquisição (inclui IVA)":"AOA 17,789.70","Preço de venda indicativo (+25%)":"AOA 22,237.13","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-508","nome":"Produto Sogeplast código 508","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-508","precoBase":24749.4,"precoCusto":19799.52,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"508","Preço de aquisição (inclui IVA)":"AOA 19,799.52","Preço de venda indicativo (+25%)":"AOA 24,749.40","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-504","nome":"MESA GRANDE 130X80","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-504","precoBase":33974.85,"precoCusto":27179.88,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"504","Preço de aquisição (inclui IVA)":"AOA 27,179.88","Preço de venda indicativo (+25%)":"AOA 33,974.85","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-509","nome":"Produto Sogeplast código 509","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-509","precoBase":24688.13,"precoCusto":19750.5,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"509","Preço de aquisição (inclui IVA)":"AOA 19,750.50","Preço de venda indicativo (+25%)":"AOA 24,688.13","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-503","nome":"MESA REDONDA","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-503","precoBase":19169.1,"precoCusto":15335.28,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"503","Preço de aquisição (inclui IVA)":"AOA 15,335.28","Preço de venda indicativo (+25%)":"AOA 19,169.10","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-510","nome":"MESA DE CENTRO PEQUENO","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-510","precoBase":19729.13,"precoCusto":15783.3,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"510","Preço de aquisição (inclui IVA)":"AOA 15,783.30","Preço de venda indicativo (+25%)":"AOA 19,729.13","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-506","nome":"MESA BAMBO REDONDO","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-506","precoBase":24651.08,"precoCusto":19720.86,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"506","Preço de aquisição (inclui IVA)":"AOA 19,720.86","Preço de venda indicativo (+25%)":"AOA 24,651.08","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-511","nome":"MESA DE CENTRO GRANDE","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-511","precoBase":24658.2,"precoCusto":19726.56,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"511","Preço de aquisição (inclui IVA)":"AOA 19,726.56","Preço de venda indicativo (+25%)":"AOA 24,658.20","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-502","nome":"MESA PEQUENO","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-502","precoBase":9845.33,"precoCusto":7876.26,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"502","Preço de aquisição (inclui IVA)":"AOA 7,876.26","Preço de venda indicativo (+25%)":"AOA 9,845.33","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-507","nome":"MESA BAMBO QUADRADA","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-507","precoBase":23549.55,"precoCusto":18839.64,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"507","Preço de aquisição (inclui IVA)":"AOA 18,839.64","Preço de venda indicativo (+25%)":"AOA 23,549.55","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-505","nome":"MESA PEQUENO@ 2C","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-505","precoBase":8109.67,"precoCusto":6487.74,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"505","Preço de aquisição (inclui IVA)":"AOA 6,487.74","Preço de venda indicativo (+25%)":"AOA 8,109.67","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-636","nome":"CONJUNTO DE MESA DE PRAIA","categoria":"Mobiliário & Utilidades","subcategoria":"Catálogo Sogeplast","sku":"SOG-636","precoBase":32937.45,"precoCusto":26349.96,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"636","Preço de aquisição (inclui IVA)":"AOA 26,349.96","Preço de venda indicativo (+25%)":"AOA 32,937.45","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1501","nome":"SECA LOIÇA EMBALAGEM","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1501","precoBase":76599.45,"precoCusto":61279.56,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1501","Preço de aquisição (inclui IVA)":"AOA 61,279.56","Preço de venda indicativo (+25%)":"AOA 76,599.45","Embalagem do catálogo":"1x25","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1505","nome":"SECA LOIÇA EMBALAGEM@ 2C","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1505","precoBase":64598.1,"precoCusto":51678.48,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1505","Preço de aquisição (inclui IVA)":"AOA 51,678.48","Preço de venda indicativo (+25%)":"AOA 64,598.10","Embalagem do catálogo":"1x25","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1202","nome":"PA DE LIXO EMBALAGEM","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1202","precoBase":23999.85,"precoCusto":19199.88,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1202","Preço de aquisição (inclui IVA)":"AOA 19,199.88","Preço de venda indicativo (+25%)":"AOA 23,999.85","Embalagem do catálogo":"1X50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1204","nome":"PA DE LIXO EMBALAGEM@ 2C","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1204","precoBase":20229.3,"precoCusto":16183.44,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1204","Preço de aquisição (inclui IVA)":"AOA 16,183.44","Preço de venda indicativo (+25%)":"AOA 20,229.30","Embalagem do catálogo":"1X50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1401","nome":"GAVITERO","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1401","precoBase":33387.75,"precoCusto":26710.2,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1401","Preço de aquisição (inclui IVA)":"AOA 26,710.20","Preço de venda indicativo (+25%)":"AOA 33,387.75","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1409","nome":"GAVITERO @ 2C","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1409","precoBase":28500,"precoCusto":22800,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1409","Preço de aquisição (inclui IVA)":"AOA 22,800.00","Preço de venda indicativo (+25%)":"AOA 28,500.00","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-564","nome":"BIDON 0.5 LTR","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-564","precoBase":240.83,"precoCusto":192.66,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"564","Preço de aquisição (inclui IVA)":"AOA 192.66","Preço de venda indicativo (+25%)":"AOA 240.83","Embalagem do catálogo":"1x200","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-562","nome":"BIDON 10 LTR","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-562","precoBase":1868.18,"precoCusto":1494.54,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"562","Preço de aquisição (inclui IVA)":"AOA 1,494.54","Preço de venda indicativo (+25%)":"AOA 1,868.18","Embalagem do catálogo":"1x12","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-560","nome":"BIDON 1 LTR","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-560","precoBase":299.25,"precoCusto":239.4,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"560","Preço de aquisição (inclui IVA)":"AOA 239.40","Preço de venda indicativo (+25%)":"AOA 299.25","Embalagem do catálogo":"1x200","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-561","nome":"BIDON 20 LTR","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-561","precoBase":3919.13,"precoCusto":3135.3,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"561","Preço de aquisição (inclui IVA)":"AOA 3,135.30","Preço de venda indicativo (+25%)":"AOA 3,919.13","Embalagem do catálogo":"1x9","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-481","nome":"BIDON 2 LTR LIXIVIA","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-481","precoBase":585.68,"precoCusto":468.54,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"481","Preço de aquisição (inclui IVA)":"AOA 468.54","Preço de venda indicativo (+25%)":"AOA 585.68","Embalagem do catálogo":"1x20","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-404","nome":"BIDON 25 LTR","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-404","precoBase":4773.56,"precoCusto":3818.85,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"404","Preço de aquisição (inclui IVA)":"AOA 3,818.85","Preço de venda indicativo (+25%)":"AOA 4,773.56","Embalagem do catálogo":"1x9","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-559","nome":"BIDON 5 LTR","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-559","precoBase":1020.3,"precoCusto":816.24,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"559","Preço de aquisição (inclui IVA)":"AOA 816.24","Preço de venda indicativo (+25%)":"AOA 1,020.30","Embalagem do catálogo":"1x20","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-420","nome":"BIDON 30 LTR","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-420","precoBase":4714.5,"precoCusto":3771.6,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"420","Preço de aquisição (inclui IVA)":"AOA 3,771.60","Preço de venda indicativo (+25%)":"AOA 4,714.50","Embalagem do catálogo":"1x9","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1001","nome":"SACO PLASTICO 1KG","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1001","precoBase":4428.9,"precoCusto":3543.12,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1001","Preço de aquisição (inclui IVA)":"AOA 3,543.12","Preço de venda indicativo (+25%)":"AOA 4,428.90","Embalagem do catálogo":"25","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1003","nome":"SACO PRETO BRANCO","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1003","precoBase":68395.73,"precoCusto":54716.58,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1003","Preço de aquisição (inclui IVA)":"AOA 54,716.58","Preço de venda indicativo (+25%)":"AOA 68,395.73","Embalagem do catálogo":"80x100","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1226","nome":"SACO PLASTICO EMBALAGEM 1KG )","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1226","precoBase":4112.06,"precoCusto":3289.65,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1226","Preço de aquisição (inclui IVA)":"AOA 3,289.65","Preço de venda indicativo (+25%)":"AOA 4,112.06","Embalagem do catálogo":"25","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1035","nome":"SACO CALENDARIO EMBALAGEM (50X26)","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1035","precoBase":102166.8,"precoCusto":81733.44,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1035","Preço de aquisição (inclui IVA)":"AOA 81,733.44","Preço de venda indicativo (+25%)":"AOA 102,166.80","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1002","nome":"SACO PRETO 1 KG","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1002","precoBase":4025.63,"precoCusto":3220.5,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1002","Preço de aquisição (inclui IVA)":"AOA 3,220.50","Preço de venda indicativo (+25%)":"AOA 4,025.63","Embalagem do catálogo":"25","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1038","nome":"SACO CORE CORE","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1038","precoBase":61698.23,"precoCusto":49358.58,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1038","Preço de aquisição (inclui IVA)":"AOA 49,358.58","Preço de venda indicativo (+25%)":"AOA 61,698.23","Embalagem do catálogo":"80x100","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1029","nome":"SACO TRANSPARENT ROLADO 1KG","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1029","precoBase":4642.65,"precoCusto":3714.12,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1029","Preço de aquisição (inclui IVA)":"AOA 3,714.12","Preço de venda indicativo (+25%)":"AOA 4,642.65","Embalagem do catálogo":"18","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1046","nome":"SACO DE PHARMACIA EMBALAGEM","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1046","precoBase":104047.8,"precoCusto":83238.24,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1046","Preço de aquisição (inclui IVA)":"AOA 83,238.24","Preço de venda indicativo (+25%)":"AOA 104,047.80","Embalagem do catálogo":"100X100","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1014","nome":"SACO PLASTICO COR 1KG","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1014","precoBase":4419.19,"precoCusto":3535.35,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1014","Preço de aquisição (inclui IVA)":"AOA 3,535.35","Preço de venda indicativo (+25%)":"AOA 4,419.19","Embalagem do catálogo":"25","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1008","nome":"Produto Sogeplast código 1008","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1008","precoBase":69719.55,"precoCusto":55775.64,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1008","Preço de aquisição (inclui IVA)":"AOA 55,775.64","Preço de venda indicativo (+25%)":"AOA 69,719.55","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1093","nome":"SACO LIXO ROLADO CUSTOMIZADO / KG","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1093","precoBase":5115.75,"precoCusto":4092.6,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1093","Preço de aquisição (inclui IVA)":"AOA 4,092.60","Preço de venda indicativo (+25%)":"AOA 5,115.75","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1016","nome":"SACO NORMAL","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1016","precoBase":71373.98,"precoCusto":57099.18,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1016","Preço de aquisição (inclui IVA)":"AOA 57,099.18","Preço de venda indicativo (+25%)":"AOA 71,373.98","Embalagem do catálogo":"50x100","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1034","nome":"SACO LIXO ROLADO 130L","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1034","precoBase":32011.2,"precoCusto":25608.96,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1034","Preço de aquisição (inclui IVA)":"AOA 25,608.96","Preço de venda indicativo (+25%)":"AOA 32,011.20","Embalagem do catálogo":"20X10","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1015","nome":"SACO AZUL BRANCO (P)","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1015","precoBase":73213.65,"precoCusto":58570.92,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1015","Preço de aquisição (inclui IVA)":"AOA 58,570.92","Preço de venda indicativo (+25%)":"AOA 73,213.65","Embalagem do catálogo":"50X100","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1031","nome":"SACO LIXO ROLADO 100l","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1031","precoBase":28452.98,"precoCusto":22762.38,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1031","Preço de aquisição (inclui IVA)":"AOA 22,762.38","Preço de venda indicativo (+25%)":"AOA 28,452.98","Embalagem do catálogo":"20X10","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1032","nome":"SACO LIXO ROLADO 50L","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1032","precoBase":17273.85,"precoCusto":13819.08,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1032","Preço de aquisição (inclui IVA)":"AOA 13,819.08","Preço de venda indicativo (+25%)":"AOA 17,273.85","Embalagem do catálogo":"20X10","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1005","nome":"SACO NORMAL (P) EMBALAGEM","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1005","precoBase":74429.17,"precoCusto":59543.34,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1005","Preço de aquisição (inclui IVA)":"AOA 59,543.34","Preço de venda indicativo (+25%)":"AOA 74,429.17","Embalagem do catálogo":"50x100","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1033","nome":"SACO LIXO ROLADO 30L","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1033","precoBase":22906.88,"precoCusto":18325.5,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1033","Preço de aquisição (inclui IVA)":"AOA 18,325.50","Preço de venda indicativo (+25%)":"AOA 22,906.88","Embalagem do catálogo":"20X20","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1098","nome":"SACO CHANNEL","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1098","precoBase":63988.2,"precoCusto":51190.56,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1098","Preço de aquisição (inclui IVA)":"AOA 51,190.56","Preço de venda indicativo (+25%)":"AOA 63,988.20","Embalagem do catálogo":"30x40","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1007","nome":"Produto Sogeplast código 1007","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1007","precoBase":47250,"precoCusto":37800,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1007","Preço de aquisição (inclui IVA)":"AOA 37,800.00","Preço de venda indicativo (+25%)":"AOA 47,250.00","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1100","nome":"SACO CHANNEL","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1100","precoBase":78172.65,"precoCusto":62538.12,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1100","Preço de aquisição (inclui IVA)":"AOA 62,538.12","Preço de venda indicativo (+25%)":"AOA 78,172.65","Embalagem do catálogo":"40x50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1044","nome":"SACO DE CARVAO (100X80)","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1044","precoBase":39000,"precoCusto":31200,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1044","Preço de aquisição (inclui IVA)":"AOA 31,200.00","Preço de venda indicativo (+25%)":"AOA 39,000.00","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1006","nome":"SACO PAPA NGULO","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1006","precoBase":62889.53,"precoCusto":50311.62,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1006","Preço de aquisição (inclui IVA)":"AOA 50,311.62","Preço de venda indicativo (+25%)":"AOA 62,889.53","Embalagem do catálogo":"30x25","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1039","nome":"SACO PAPA NGULO NOVO","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1039","precoBase":33450,"precoCusto":26760,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1039","Preço de aquisição (inclui IVA)":"AOA 26,760.00","Preço de venda indicativo (+25%)":"AOA 33,450.00","Embalagem do catálogo":"25X20","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1050","nome":"SACO DE CORACAO L","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1050","precoBase":90745.42,"precoCusto":72596.34,"moedaCusto":"AOA","unidade":"EMB","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1050","Preço de aquisição (inclui IVA)":"AOA 72,596.34","Preço de venda indicativo (+25%)":"AOA 90,745.42","Embalagem do catálogo":"30X50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1055","nome":"SACO DE NATAL L40 (30X25)","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1055","precoBase":82583.02,"precoCusto":66066.42,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1055","Preço de aquisição (inclui IVA)":"AOA 66,066.42","Preço de venda indicativo (+25%)":"AOA 82,583.02","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1056","nome":"SACO DE NATAL L30 (30X25)","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1056","precoBase":49550.1,"precoCusto":39640.08,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1056","Preço de aquisição (inclui IVA)":"AOA 39,640.08","Preço de venda indicativo (+25%)":"AOA 49,550.10","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1054","nome":"SACO DE NATAL H (50X100)","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1054","precoBase":84107.78,"precoCusto":67286.22,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1054","Preço de aquisição (inclui IVA)":"AOA 67,286.22","Preço de venda indicativo (+25%)":"AOA 84,107.78","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1057","nome":"SACO CORASSAO L (40x40cm) (30X25)","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1057","precoBase":53996.1,"precoCusto":43196.88,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1057","Preço de aquisição (inclui IVA)":"AOA 43,196.88","Preço de venda indicativo (+25%)":"AOA 53,996.10","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1051","nome":"SACO DE PADARIA (50X100)","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1051","precoBase":67500.83,"precoCusto":54000.66,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1051","Preço de aquisição (inclui IVA)":"AOA 54,000.66","Preço de venda indicativo (+25%)":"AOA 67,500.83","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1048","nome":"SACO VASO DE FLORES EMBALAGEM (50X100)","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1048","precoBase":106064.17,"precoCusto":84851.34,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1048","Preço de aquisição (inclui IVA)":"AOA 84,851.34","Preço de venda indicativo (+25%)":"AOA 106,064.17","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1040","nome":"SACO LONA AGRI - ROLO PRETO - 17KG","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1040","precoBase":39147.94,"precoCusto":31318.35,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1040","Preço de aquisição (inclui IVA)":"AOA 31,318.35","Preço de venda indicativo (+25%)":"AOA 39,147.94","Embalagem do catálogo":"1","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1067","nome":"SACO PLANTA CUSTOMIZADO / Kg 1KG","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1067","precoBase":3336.38,"precoCusto":2669.1,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1067","Preço de aquisição (inclui IVA)":"AOA 2,669.10","Preço de venda indicativo (+25%)":"AOA 3,336.38","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1025","nome":"SACO PLANTA-19","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1025","precoBase":76403.25,"precoCusto":61122.6,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1025","Preço de aquisição (inclui IVA)":"AOA 61,122.60","Preço de venda indicativo (+25%)":"AOA 76,403.25","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1017","nome":"Produto Sogeplast código 1017","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1017","precoBase":46055.63,"precoCusto":36844.5,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1017","Preço de aquisição (inclui IVA)":"AOA 36,844.50","Preço de venda indicativo (+25%)":"AOA 46,055.63","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1026","nome":"SACO PLANTA-22","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1026","precoBase":61461.75,"precoCusto":49169.4,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1026","Preço de aquisição (inclui IVA)":"AOA 49,169.40","Preço de venda indicativo (+25%)":"AOA 61,461.75","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1024","nome":"SACO PLANTA-25","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1024","precoBase":58046.63,"precoCusto":46437.3,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1024","Preço de aquisição (inclui IVA)":"AOA 46,437.30","Preço de venda indicativo (+25%)":"AOA 58,046.63","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1009","nome":"Produto Sogeplast código 1009","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1009","precoBase":57570.19,"precoCusto":46056.15,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1009","Preço de aquisição (inclui IVA)":"AOA 46,056.15","Preço de venda indicativo (+25%)":"AOA 57,570.19","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1020","nome":"SACO PLANTA-30","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1020","precoBase":51217.69,"precoCusto":40974.15,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1020","Preço de aquisição (inclui IVA)":"AOA 40,974.15","Preço de venda indicativo (+25%)":"AOA 51,217.69","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1022","nome":"SACO PLANTA-40","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1022","precoBase":54631.5,"precoCusto":43705.2,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1022","Preço de aquisição (inclui IVA)":"AOA 43,705.20","Preço de venda indicativo (+25%)":"AOA 54,631.50","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1010","nome":"Produto Sogeplast código 1010","categoria":"Utilidades Domésticas","subcategoria":"Catálogo Sogeplast","sku":"SOG-1010","precoBase":69083.44,"precoCusto":55266.75,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1010","Preço de aquisição (inclui IVA)":"AOA 55,266.75","Preço de venda indicativo (+25%)":"AOA 69,083.44","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"SOG-1012","nome":"SACO PLANTA-50","categoria":"Plásticos & Embalagens","subcategoria":"Catálogo Sogeplast","sku":"SOG-1012","precoBase":51217.69,"precoCusto":40974.15,"moedaCusto":"AOA","unidade":"UN","stock":0,"stockMin":0,"status":"Preço de catálogo • stock a confirmar","fornecedor":"Sogeplast Angola","garantia":"Condições a confirmar com fornecedor","imagem":"","descricaoCurta":"Produto do catálogo Sogeplast de 01/10/2026. Preço do fornecedor inclui IVA; preço de venda calculado com margem de 25%. Confirmar disponibilidade antes da encomenda.","especificacoes":{"Código do fornecedor":"1012","Preço de aquisição (inclui IVA)":"AOA 40,974.15","Preço de venda indicativo (+25%)":"AOA 51,217.69","Compra mínima informada":"AOA 150.000"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"CATALOGUE SOGEPLAST 01-10-2026"},{"id":"XCH-ST-589-10M-AOV","nome":"Câmara solar de videovigilância XCH — ST-589-10M-AOV","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-589-10M-AOV","precoBase":0,"precoCusto":86.17,"moedaCusto":"USD","precoMinVenda":107.71,"precoMaxVenda":107.71,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-589-10M-AOV com resolução indicada de 10MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-589-10M-AOV","Resolução indicada":"10MP","Preço de aquisição (exclui impostos)":"USD 86.17","Preço de venda indicativo (+25%)":"USD 107.71","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-589-10M-AOV-4G-EU-AU","nome":"Câmara solar de videovigilância XCH — ST-589-10M-AOV-4G-EU(AU)","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-589-10M-AOV-4G-EU(AU)","precoBase":0,"precoCusto":93.07,"moedaCusto":"USD","precoMinVenda":116.34,"precoMaxVenda":116.34,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-589-10M-AOV-4G-EU(AU) com resolução indicada de 10MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-589-10M-AOV-4G-EU(AU)","Resolução indicada":"10MP","Preço de aquisição (exclui impostos)":"USD 93.07","Preço de venda indicativo (+25%)":"USD 116.34","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-637-10M-AOV","nome":"Câmara solar de videovigilância XCH — ST-637-10M-AOV","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-637-10M-AOV","precoBase":0,"precoCusto":75.08,"moedaCusto":"USD","precoMinVenda":93.85,"precoMaxVenda":93.85,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-637-10M-AOV com resolução indicada de 10MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-637-10M-AOV","Resolução indicada":"10MP","Preço de aquisição (exclui impostos)":"USD 75.08","Preço de venda indicativo (+25%)":"USD 93.85","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-637-10M-AOV-4G-EU-AU","nome":"Câmara solar de videovigilância XCH — ST-637-10M-AOV-4G-EU(AU)","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-637-10M-AOV-4G-EU(AU)","precoBase":0,"precoCusto":81.08,"moedaCusto":"USD","precoMinVenda":101.35,"precoMaxVenda":101.35,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-637-10M-AOV-4G-EU(AU) com resolução indicada de 10MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-637-10M-AOV-4G-EU(AU)","Resolução indicada":"10MP","Preço de aquisição (exclui impostos)":"USD 81.08","Preço de venda indicativo (+25%)":"USD 101.35","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-637-10M-AOV-G","nome":"Câmara solar de videovigilância XCH — ST-637-10M-AOV-G","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-637-10M-AOV-G","precoBase":0,"precoCusto":78.53,"moedaCusto":"USD","precoMinVenda":98.16,"precoMaxVenda":98.16,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-637-10M-AOV-G com resolução indicada de 10MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-637-10M-AOV-G","Resolução indicada":"10MP","Preço de aquisição (exclui impostos)":"USD 78.53","Preço de venda indicativo (+25%)":"USD 98.16","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-637-10M-AOV-4G-EU","nome":"Câmara solar de videovigilância XCH — ST-637-10M-AOV-4G-EU","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-637-10M-AOV-4G-EU","precoBase":0,"precoCusto":85.42,"moedaCusto":"USD","precoMinVenda":106.78,"precoMaxVenda":106.78,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-637-10M-AOV-4G-EU com resolução indicada de 10MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-637-10M-AOV-4G-EU","Resolução indicada":"10MP","Preço de aquisição (exclui impostos)":"USD 85.42","Preço de venda indicativo (+25%)":"USD 106.78","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-563-9M-AOV","nome":"Câmara solar de videovigilância XCH — ST-563-9M-AOV","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-563-9M-AOV","precoBase":0,"precoCusto":56.95,"moedaCusto":"USD","precoMinVenda":71.19,"precoMaxVenda":71.19,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-563-9M-AOV com resolução indicada de 9MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-563-9M-AOV","Resolução indicada":"9MP","Preço de aquisição (exclui impostos)":"USD 56.95","Preço de venda indicativo (+25%)":"USD 71.19","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-563-9M-AOV-4G-EU-AU","nome":"Câmara solar de videovigilância XCH — ST-563-9M-AOV-4G-EU(AU)","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-563-9M-AOV-4G-EU(AU)","precoBase":0,"precoCusto":64.74,"moedaCusto":"USD","precoMinVenda":80.93,"precoMaxVenda":80.93,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-563-9M-AOV-4G-EU(AU) com resolução indicada de 9MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-563-9M-AOV-4G-EU(AU)","Resolução indicada":"9MP","Preço de aquisição (exclui impostos)":"USD 64.74","Preço de venda indicativo (+25%)":"USD 80.93","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-537-6M-AOV-G","nome":"Câmara solar de videovigilância XCH — ST-537-6M-AOV-G","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-537-6M-AOV-G","precoBase":0,"precoCusto":50.06,"moedaCusto":"USD","precoMinVenda":62.58,"precoMaxVenda":62.58,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-537-6M-AOV-G com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-537-6M-AOV-G","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 50.06","Preço de venda indicativo (+25%)":"USD 62.58","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-537-6M-AOV-4G-EU-G-AU","nome":"Câmara solar de videovigilância XCH — ST-537-6M-AOV-4G-EU-G(AU)","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-537-6M-AOV-4G-EU-G(AU)","precoBase":0,"precoCusto":56.65,"moedaCusto":"USD","precoMinVenda":70.81,"precoMaxVenda":70.81,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-537-6M-AOV-4G-EU-G(AU) com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-537-6M-AOV-4G-EU-G(AU)","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 56.65","Preço de venda indicativo (+25%)":"USD 70.81","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-537-6M-AOV","nome":"Câmara solar de videovigilância XCH — ST-537-6M-AOV","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-537-6M-AOV","precoBase":0,"precoCusto":46.61,"moedaCusto":"USD","precoMinVenda":58.26,"precoMaxVenda":58.26,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-537-6M-AOV com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-537-6M-AOV","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 46.61","Preço de venda indicativo (+25%)":"USD 58.26","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-537-6M-AOV-4G-EU-AU","nome":"Câmara solar de videovigilância XCH — ST-537-6M-AOV-4G-EU(AU)","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-537-6M-AOV-4G-EU(AU)","precoBase":0,"precoCusto":53.5,"moedaCusto":"USD","precoMinVenda":66.88,"precoMaxVenda":66.88,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-537-6M-AOV-4G-EU(AU) com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-537-6M-AOV-4G-EU(AU)","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 53.50","Preço de venda indicativo (+25%)":"USD 66.88","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-637-6M-AOV","nome":"Câmara solar de videovigilância XCH — ST-637-6M-AOV","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-637-6M-AOV","precoBase":0,"precoCusto":47.51,"moedaCusto":"USD","precoMinVenda":59.39,"precoMaxVenda":59.39,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-637-6M-AOV com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-637-6M-AOV","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 47.51","Preço de venda indicativo (+25%)":"USD 59.39","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-637-6M-AOV-4G-EU-AU","nome":"Câmara solar de videovigilância XCH — ST-637-6M-AOV-4G-EU(AU)","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-637-6M-AOV-4G-EU(AU)","precoBase":0,"precoCusto":null,"moedaCusto":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta • modelo identificado","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-637-6M-AOV-4G-EU(AU) com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-637-6M-AOV-4G-EU(AU)","Resolução indicada":"6MP","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-538-6M-AOV","nome":"Câmara solar de videovigilância XCH — ST-538-6M-AOV","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-538-6M-AOV","precoBase":0,"precoCusto":54.4,"moedaCusto":"USD","precoMinVenda":68,"precoMaxVenda":68,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-538-6M-AOV com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-538-6M-AOV","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 54.40","Preço de venda indicativo (+25%)":"USD 68.00","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-538-6M-AOV-4G-EU-AU","nome":"Câmara solar de videovigilância XCH — ST-538-6M-AOV-4G-EU(AU)","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-538-6M-AOV-4G-EU(AU)","precoBase":0,"precoCusto":62.04,"moedaCusto":"USD","precoMinVenda":77.55,"precoMaxVenda":77.55,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-538-6M-AOV-4G-EU(AU) com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-538-6M-AOV-4G-EU(AU)","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 62.04","Preço de venda indicativo (+25%)":"USD 77.55","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-536-6M-AOV","nome":"Câmara solar de videovigilância XCH — ST-536-6M-AOV","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-536-6M-AOV","precoBase":0,"precoCusto":62.94,"moedaCusto":"USD","precoMinVenda":78.68,"precoMaxVenda":78.68,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-536-6M-AOV com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-536-6M-AOV","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 62.94","Preço de venda indicativo (+25%)":"USD 78.68","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-536-6M-AOV-4G-EU-AU","nome":"Câmara solar de videovigilância XCH — ST-536-6M-AOV-4G-EU(AU)","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-536-6M-AOV-4G-EU(AU)","precoBase":0,"precoCusto":68.19,"moedaCusto":"USD","precoMinVenda":85.24,"precoMaxVenda":85.24,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-536-6M-AOV-4G-EU(AU) com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-536-6M-AOV-4G-EU(AU)","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 68.19","Preço de venda indicativo (+25%)":"USD 85.24","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-598-6M-20X","nome":"Câmara solar de videovigilância XCH — ST-598-6M-20X","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-598-6M-20X","precoBase":0,"precoCusto":77.63,"moedaCusto":"USD","precoMinVenda":97.04,"precoMaxVenda":97.04,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-598-6M-20X com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-598-6M-20X","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 77.63","Preço de venda indicativo (+25%)":"USD 97.04","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-598-6M-20X-4G-EU-AU","nome":"Câmara solar de videovigilância XCH — ST-598-6M-20X-4G-EU(AU)","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-598-6M-20X-4G-EU(AU)","precoBase":0,"precoCusto":84.53,"moedaCusto":"USD","precoMinVenda":105.66,"precoMaxVenda":105.66,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-598-6M-20X-4G-EU(AU) com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-598-6M-20X-4G-EU(AU)","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 84.53","Preço de venda indicativo (+25%)":"USD 105.66","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-599-6M-20X-10W","nome":"Câmara solar de videovigilância XCH — ST-599-6M-20X-10W","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-599-6M-20X-10W","precoBase":0,"precoCusto":91.42,"moedaCusto":"USD","precoMinVenda":114.28,"precoMaxVenda":114.28,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-599-6M-20X-10W com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-599-6M-20X-10W","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 91.42","Preço de venda indicativo (+25%)":"USD 114.28","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-698-6M-36X","nome":"Câmara solar de videovigilância XCH — ST-698-6M-36X","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-698-6M-36X","precoBase":0,"precoCusto":77.63,"moedaCusto":"USD","precoMinVenda":97.04,"precoMaxVenda":97.04,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-698-6M-36X com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-698-6M-36X","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 77.63","Preço de venda indicativo (+25%)":"USD 97.04","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-698-6M-36X-4G-EU-AU","nome":"Câmara solar de videovigilância XCH — ST-698-6M-36X-4G-EU(AU)","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-698-6M-36X-4G-EU(AU)","precoBase":0,"precoCusto":84.53,"moedaCusto":"USD","precoMinVenda":105.66,"precoMaxVenda":105.66,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-698-6M-36X-4G-EU(AU) com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-698-6M-36X-4G-EU(AU)","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 84.53","Preço de venda indicativo (+25%)":"USD 105.66","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-699-6M-36X-10W","nome":"Câmara solar de videovigilância XCH — ST-699-6M-36X-10W","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-699-6M-36X-10W","precoBase":0,"precoCusto":91.42,"moedaCusto":"USD","precoMinVenda":114.28,"precoMaxVenda":114.28,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-699-6M-36X-10W com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-699-6M-36X-10W","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 91.42","Preço de venda indicativo (+25%)":"USD 114.28","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-637-6M-20X","nome":"Câmara solar de videovigilância XCH — ST-637-6M-20X","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-637-6M-20X","precoBase":0,"precoCusto":70.74,"moedaCusto":"USD","precoMinVenda":88.43,"precoMaxVenda":88.43,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-637-6M-20X com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-637-6M-20X","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 70.74","Preço de venda indicativo (+25%)":"USD 88.43","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-637-6M-20X-4G-EU-AU","nome":"Câmara solar de videovigilância XCH — ST-637-6M-20X-4G-EU(AU)","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-637-6M-20X-4G-EU(AU)","precoBase":0,"precoCusto":75.83,"moedaCusto":"USD","precoMinVenda":94.79,"precoMaxVenda":94.79,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-637-6M-20X-4G-EU(AU) com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-637-6M-20X-4G-EU(AU)","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 75.83","Preço de venda indicativo (+25%)":"USD 94.79","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-537-6M-3L","nome":"Câmara solar de videovigilância XCH — ST-537-6M-3L","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-537-6M-3L","precoBase":0,"precoCusto":45.71,"moedaCusto":"USD","precoMinVenda":57.14,"precoMaxVenda":57.14,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-537-6M-3L com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-537-6M-3L","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 45.71","Preço de venda indicativo (+25%)":"USD 57.14","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-537-6M-3L-4G-EU-AU","nome":"Câmara solar de videovigilância XCH — ST-537-6M-3L-4G-EU(AU)","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-537-6M-3L-4G-EU(AU)","precoBase":0,"precoCusto":52.6,"moedaCusto":"USD","precoMinVenda":65.75,"precoMaxVenda":65.75,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-537-6M-3L-4G-EU(AU) com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-537-6M-3L-4G-EU(AU)","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 52.60","Preço de venda indicativo (+25%)":"USD 65.75","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-637-6M-3L","nome":"Câmara solar de videovigilância XCH — ST-637-6M-3L","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-637-6M-3L","precoBase":0,"precoCusto":45.71,"moedaCusto":"USD","precoMinVenda":57.14,"precoMaxVenda":57.14,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-637-6M-3L com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-637-6M-3L","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 45.71","Preço de venda indicativo (+25%)":"USD 57.14","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-637-6M-3L-4G-EU-AU","nome":"Câmara solar de videovigilância XCH — ST-637-6M-3L-4G-EU(AU)","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-637-6M-3L-4G-EU(AU)","precoBase":0,"precoCusto":52.6,"moedaCusto":"USD","precoMinVenda":65.75,"precoMaxVenda":65.75,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-637-6M-3L-4G-EU(AU) com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-637-6M-3L-4G-EU(AU)","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 52.60","Preço de venda indicativo (+25%)":"USD 65.75","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-536-6M-3L","nome":"Câmara solar de videovigilância XCH — ST-536-6M-3L","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-536-6M-3L","precoBase":0,"precoCusto":53.5,"moedaCusto":"USD","precoMinVenda":66.88,"precoMaxVenda":66.88,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-536-6M-3L com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-536-6M-3L","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 53.50","Preço de venda indicativo (+25%)":"USD 66.88","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-536-6M-3L-4G-EU-AU","nome":"Câmara solar de videovigilância XCH — ST-536-6M-3L-4G-EU(AU)","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-536-6M-3L-4G-EU(AU)","precoBase":0,"precoCusto":60.4,"moedaCusto":"USD","precoMinVenda":75.5,"precoMaxVenda":75.5,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-536-6M-3L-4G-EU(AU) com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-536-6M-3L-4G-EU(AU)","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 60.40","Preço de venda indicativo (+25%)":"USD 75.50","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-527-6M-12X","nome":"Câmara solar de videovigilância XCH — ST-527-6M-12X","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-527-6M-12X","precoBase":0,"precoCusto":39.71,"moedaCusto":"USD","precoMinVenda":49.64,"precoMaxVenda":49.64,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-527-6M-12X com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-527-6M-12X","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 39.71","Preço de venda indicativo (+25%)":"USD 49.64","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-527-6M-12X-4G-EU-AU","nome":"Câmara solar de videovigilância XCH — ST-527-6M-12X-4G-EU(AU)","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-527-6M-12X-4G-EU(AU)","precoBase":0,"precoCusto":47.51,"moedaCusto":"USD","precoMinVenda":59.39,"precoMaxVenda":59.39,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-527-6M-12X-4G-EU(AU) com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-527-6M-12X-4G-EU(AU)","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 47.51","Preço de venda indicativo (+25%)":"USD 59.39","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-627-6M-12X","nome":"Câmara solar de videovigilância XCH — ST-627-6M-12X","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-627-6M-12X","precoBase":0,"precoCusto":37.17,"moedaCusto":"USD","precoMinVenda":46.46,"precoMaxVenda":46.46,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-627-6M-12X com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-627-6M-12X","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 37.17","Preço de venda indicativo (+25%)":"USD 46.46","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-627-6M-12X-4G-EU-AU","nome":"Câmara solar de videovigilância XCH — ST-627-6M-12X-4G-EU(AU)","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-627-6M-12X-4G-EU(AU)","precoBase":0,"precoCusto":44.06,"moedaCusto":"USD","precoMinVenda":55.08,"precoMaxVenda":55.08,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-627-6M-12X-4G-EU(AU) com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-627-6M-12X-4G-EU(AU)","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 44.06","Preço de venda indicativo (+25%)":"USD 55.08","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-537-6M","nome":"Câmara solar de videovigilância XCH — ST-537-6M","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-537-6M","precoBase":0,"precoCusto":36.27,"moedaCusto":"USD","precoMinVenda":45.34,"precoMaxVenda":45.34,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-537-6M com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-537-6M","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 36.27","Preço de venda indicativo (+25%)":"USD 45.34","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-537-6M-4G-EU-AU","nome":"Câmara solar de videovigilância XCH — ST-537-6M-4G-EU(AU)","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-537-6M-4G-EU(AU)","precoBase":0,"precoCusto":null,"moedaCusto":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta • modelo identificado","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-537-6M-4G-EU(AU) com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-537-6M-4G-EU(AU)","Resolução indicada":"6MP","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-637-6M","nome":"Câmara solar de videovigilância XCH — ST-637-6M","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-637-6M","precoBase":0,"precoCusto":37.92,"moedaCusto":"USD","precoMinVenda":47.4,"precoMaxVenda":47.4,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-637-6M com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-637-6M","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 37.92","Preço de venda indicativo (+25%)":"USD 47.40","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-637-6M-4G-EU-AU","nome":"Câmara solar de videovigilância XCH — ST-637-6M-4G-EU(AU)","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-637-6M-4G-EU(AU)","precoBase":0,"precoCusto":44.81,"moedaCusto":"USD","precoMinVenda":56.01,"precoMaxVenda":56.01,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-637-6M-4G-EU(AU) com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-637-6M-4G-EU(AU)","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 44.81","Preço de venda indicativo (+25%)":"USD 56.01","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-535-6M","nome":"Câmara solar de videovigilância XCH — ST-535-6M","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-535-6M","precoBase":0,"precoCusto":37.17,"moedaCusto":"USD","precoMinVenda":46.46,"precoMaxVenda":46.46,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-535-6M com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-535-6M","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 37.17","Preço de venda indicativo (+25%)":"USD 46.46","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-535-6M-4G-EU-AU","nome":"Câmara solar de videovigilância XCH — ST-535-6M-4G-EU(AU)","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-535-6M-4G-EU(AU)","precoBase":0,"precoCusto":44.06,"moedaCusto":"USD","precoMinVenda":55.08,"precoMaxVenda":55.08,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-535-6M-4G-EU(AU) com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-535-6M-4G-EU(AU)","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 44.06","Preço de venda indicativo (+25%)":"USD 55.08","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-538-6M","nome":"Câmara solar de videovigilância XCH — ST-538-6M","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-538-6M","precoBase":0,"precoCusto":50.05,"moedaCusto":"USD","precoMinVenda":62.56,"precoMaxVenda":62.56,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-538-6M com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-538-6M","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 50.05","Preço de venda indicativo (+25%)":"USD 62.56","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-538-6M-4G-EU-AU","nome":"Câmara solar de videovigilância XCH — ST-538-6M-4G-EU(AU)","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-538-6M-4G-EU(AU)","precoBase":0,"precoCusto":56.95,"moedaCusto":"USD","precoMinVenda":71.19,"precoMaxVenda":71.19,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-538-6M-4G-EU(AU) com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-538-6M-4G-EU(AU)","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 56.95","Preço de venda indicativo (+25%)":"USD 71.19","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-527-3M","nome":"Câmara solar de videovigilância XCH — ST-527-3M","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-527-3M","precoBase":0,"precoCusto":null,"moedaCusto":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta • modelo identificado","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-527-3M. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-527-3M","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-527-3M-4G-EU-AU","nome":"Câmara solar de videovigilância XCH — ST-527-3M-4G-EU(AU)","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-527-3M-4G-EU(AU)","precoBase":0,"precoCusto":36.27,"moedaCusto":"USD","precoMinVenda":45.34,"precoMaxVenda":45.34,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-527-3M-4G-EU(AU). Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-527-3M-4G-EU(AU)","Preço de aquisição (exclui impostos)":"USD 36.27","Preço de venda indicativo (+25%)":"USD 45.34","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-627-3M","nome":"Câmara solar de videovigilância XCH — ST-627-3M","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-627-3M","precoBase":0,"precoCusto":null,"moedaCusto":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta • modelo identificado","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-627-3M. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-627-3M","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-627-3M-4G-EU-AU","nome":"Câmara solar de videovigilância XCH — ST-627-3M-4G-EU(AU)","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-627-3M-4G-EU(AU)","precoBase":0,"precoCusto":37.92,"moedaCusto":"USD","precoMinVenda":47.4,"precoMaxVenda":47.4,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-627-3M-4G-EU(AU). Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-627-3M-4G-EU(AU)","Preço de aquisição (exclui impostos)":"USD 37.92","Preço de venda indicativo (+25%)":"USD 47.40","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-518-3M","nome":"Câmara solar de videovigilância XCH — ST-518-3M","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-518-3M","precoBase":0,"precoCusto":37.92,"moedaCusto":"USD","precoMinVenda":47.4,"precoMaxVenda":47.4,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-518-3M. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-518-3M","Preço de aquisição (exclui impostos)":"USD 37.92","Preço de venda indicativo (+25%)":"USD 47.40","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-518-3M-4G-EU-AU","nome":"Câmara solar de videovigilância XCH — ST-518-3M-4G-EU(AU)","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-518-3M-4G-EU(AU)","precoBase":0,"precoCusto":44.81,"moedaCusto":"USD","precoMinVenda":56.01,"precoMaxVenda":56.01,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-518-3M-4G-EU(AU). Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-518-3M-4G-EU(AU)","Preço de aquisição (exclui impostos)":"USD 44.81","Preço de venda indicativo (+25%)":"USD 56.01","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-S517C-3M","nome":"Câmara solar de videovigilância XCH — ST-S517C-3M","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-S517C-3M","precoBase":0,"precoCusto":34.47,"moedaCusto":"USD","precoMinVenda":43.09,"precoMaxVenda":43.09,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-S517C-3M com resolução indicada de 3MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-S517C-3M","Resolução indicada":"3MP","Preço de aquisição (exclui impostos)":"USD 34.47","Preço de venda indicativo (+25%)":"USD 43.09","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-S517C-4M","nome":"Câmara solar de videovigilância XCH — ST-S517C-4M","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-S517C-4M","precoBase":0,"precoCusto":36.27,"moedaCusto":"USD","precoMinVenda":45.34,"precoMaxVenda":45.34,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-S517C-4M com resolução indicada de 4MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-S517C-4M","Resolução indicada":"4MP","Preço de aquisição (exclui impostos)":"USD 36.27","Preço de venda indicativo (+25%)":"USD 45.34","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-517C-3M-4G-EU-AU","nome":"Câmara solar de videovigilância XCH — ST-517C-3M-4G-EU(AU)","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-517C-3M-4G-EU(AU)","precoBase":0,"precoCusto":42.26,"moedaCusto":"USD","precoMinVenda":52.83,"precoMaxVenda":52.83,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-517C-3M-4G-EU(AU) com resolução indicada de 3MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-517C-3M-4G-EU(AU)","Resolução indicada":"3MP","Preço de aquisição (exclui impostos)":"USD 42.26","Preço de venda indicativo (+25%)":"USD 52.83","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-517C-4M-4G-EU-AU","nome":"Câmara solar de videovigilância XCH — ST-517C-4M-4G-EU(AU)","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-517C-4M-4G-EU(AU)","precoBase":0,"precoCusto":45.71,"moedaCusto":"USD","precoMinVenda":57.14,"precoMaxVenda":57.14,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-517C-4M-4G-EU(AU) com resolução indicada de 4MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-517C-4M-4G-EU(AU)","Resolução indicada":"4MP","Preço de aquisição (exclui impostos)":"USD 45.71","Preço de venda indicativo (+25%)":"USD 57.14","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-LC558","nome":"Câmara solar de videovigilância XCH — ST-LC558","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-LC558","precoBase":0,"precoCusto":null,"moedaCusto":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta • modelo identificado","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-LC558 com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-LC558","Resolução indicada":"6MP","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-LC558-EU","nome":"Câmara solar de videovigilância XCH — ST-LC558-EU","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-LC558-EU","precoBase":0,"precoCusto":68.93,"moedaCusto":"USD","precoMinVenda":86.16,"precoMaxVenda":86.16,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-LC558-EU com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-LC558-EU","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 68.93","Preço de venda indicativo (+25%)":"USD 86.16","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-LC538","nome":"Câmara solar de videovigilância XCH — ST-LC538","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-LC538","precoBase":0,"precoCusto":62.04,"moedaCusto":"USD","precoMinVenda":77.55,"precoMaxVenda":77.55,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-LC538 com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-LC538","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 62.04","Preço de venda indicativo (+25%)":"USD 77.55","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-LC538-EU","nome":"Câmara solar de videovigilância XCH — ST-LC538-EU","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-LC538-EU","precoBase":0,"precoCusto":null,"moedaCusto":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta • modelo identificado","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-LC538-EU com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-LC538-EU","Resolução indicada":"6MP","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-LC518","nome":"Câmara solar de videovigilância XCH — ST-LC518","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-LC518","precoBase":0,"precoCusto":null,"moedaCusto":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta • modelo identificado","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-LC518 com resolução indicada de 3MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-LC518","Resolução indicada":"3MP","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-LC518-EU","nome":"Câmara solar de videovigilância XCH — ST-LC518-EU","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-LC518-EU","precoBase":0,"precoCusto":60.39,"moedaCusto":"USD","precoMinVenda":75.49,"precoMaxVenda":75.49,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-LC518-EU com resolução indicada de 3MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-LC518-EU","Resolução indicada":"3MP","Preço de aquisição (exclui impostos)":"USD 60.39","Preço de venda indicativo (+25%)":"USD 75.49","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-LC598","nome":"Câmara solar de videovigilância XCH — ST-LC598","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-LC598","precoBase":0,"precoCusto":105.21,"moedaCusto":"USD","precoMinVenda":131.51,"precoMaxVenda":131.51,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-LC598 com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-LC598","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 105.21","Preço de venda indicativo (+25%)":"USD 131.51","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-LC598-EU","nome":"Câmara solar de videovigilância XCH — ST-LC598-EU","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-LC598-EU","precoBase":0,"precoCusto":112.1,"moedaCusto":"USD","precoMinVenda":140.13,"precoMaxVenda":140.13,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-LC598-EU com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-LC598-EU","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 112.10","Preço de venda indicativo (+25%)":"USD 140.13","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-LC698","nome":"Câmara solar de videovigilância XCH — ST-LC698","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-LC698","precoBase":0,"precoCusto":105.21,"moedaCusto":"USD","precoMinVenda":131.51,"precoMaxVenda":131.51,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-LC698 com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-LC698","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 105.21","Preço de venda indicativo (+25%)":"USD 131.51","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-ST-LC698-EU","nome":"Câmara solar de videovigilância XCH — ST-LC698-EU","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"ST-LC698-EU","precoBase":0,"precoCusto":112.1,"moedaCusto":"USD","precoMinVenda":140.13,"precoMaxVenda":140.13,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo ST-LC698-EU com resolução indicada de 6MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"ST-LC698-EU","Resolução indicada":"6MP","Preço de aquisição (exclui impostos)":"USD 112.10","Preço de venda indicativo (+25%)":"USD 140.13","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-EC-WK02","nome":"Câmara solar de videovigilância XCH — EC-WK02","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"EC-WK02","precoBase":0,"precoCusto":98.29,"moedaCusto":"USD","precoMinVenda":122.86,"precoMaxVenda":122.86,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo EC-WK02 com resolução indicada de 4MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"EC-WK02","Resolução indicada":"4MP","Preço de aquisição (exclui impostos)":"USD 98.29","Preço de venda indicativo (+25%)":"USD 122.86","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-EC-WK04","nome":"Câmara solar de videovigilância XCH — EC-WK04","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"EC-WK04","precoBase":0,"precoCusto":175.03,"moedaCusto":"USD","precoMinVenda":218.79,"precoMaxVenda":218.79,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo EC-WK04 com resolução indicada de 4MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"EC-WK04","Resolução indicada":"4MP","Preço de aquisição (exclui impostos)":"USD 175.03","Preço de venda indicativo (+25%)":"USD 218.79","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-K-326-20M-AOV-6D-4G","nome":"Câmara solar de videovigilância XCH — K-326-20M-AOV-6D-4G","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"K-326-20M-AOV-6D-4G","precoBase":0,"precoCusto":50.06,"moedaCusto":"USD","precoMinVenda":62.58,"precoMaxVenda":62.58,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo K-326-20M-AOV-6D-4G com resolução indicada de 20MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"K-326-20M-AOV-6D-4G","Resolução indicada":"20MP","Preço de aquisição (exclui impostos)":"USD 50.06","Preço de venda indicativo (+25%)":"USD 62.58","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-K-323-20M-AOV-4L","nome":"Câmara solar de videovigilância XCH — K-323-20M-AOV-4L","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"K-323-20M-AOV-4L","precoBase":0,"precoCusto":47.51,"moedaCusto":"USD","precoMinVenda":59.39,"precoMaxVenda":59.39,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo K-323-20M-AOV-4L com resolução indicada de 20MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"K-323-20M-AOV-4L","Resolução indicada":"20MP","Preço de aquisição (exclui impostos)":"USD 47.51","Preço de venda indicativo (+25%)":"USD 59.39","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-K-323-20M-AOV-4L-4G","nome":"Câmara solar de videovigilância XCH — K-323-20M-AOV-4L-4G","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"K-323-20M-AOV-4L-4G","precoBase":0,"precoCusto":47.51,"moedaCusto":"USD","precoMinVenda":59.39,"precoMaxVenda":59.39,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo K-323-20M-AOV-4L-4G com resolução indicada de 20MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"K-323-20M-AOV-4L-4G","Resolução indicada":"20MP","Preço de aquisição (exclui impostos)":"USD 47.51","Preço de venda indicativo (+25%)":"USD 59.39","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-K-325-20M-AOV-5L-10X","nome":"Câmara solar de videovigilância XCH — K-325-20M-AOV-5L-10X","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"K-325-20M-AOV-5L-10X","precoBase":0,"precoCusto":null,"moedaCusto":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta • modelo identificado","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo K-325-20M-AOV-5L-10X com resolução indicada de 20MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"K-325-20M-AOV-5L-10X","Resolução indicada":"20MP","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-H-326-20M-AOV-6D-4G-G","nome":"Câmara solar de videovigilância XCH — H-326-20M-AOV-6D-4G-G","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"H-326-20M-AOV-6D-4G-G","precoBase":0,"precoCusto":51.73,"moedaCusto":"USD","precoMinVenda":64.66,"precoMaxVenda":64.66,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo H-326-20M-AOV-6D-4G-G com resolução indicada de 20MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"H-326-20M-AOV-6D-4G-G","Resolução indicada":"20MP","Preço de aquisição (exclui impostos)":"USD 51.73","Preço de venda indicativo (+25%)":"USD 64.66","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-H-326-20M-AOV-6D-4G","nome":"Câmara solar de videovigilância XCH — H-326-20M-AOV-6D-4G","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"H-326-20M-AOV-6D-4G","precoBase":0,"precoCusto":49.15,"moedaCusto":"USD","precoMinVenda":61.44,"precoMaxVenda":61.44,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo H-326-20M-AOV-6D-4G com resolução indicada de 20MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"H-326-20M-AOV-6D-4G","Resolução indicada":"20MP","Preço de aquisição (exclui impostos)":"USD 49.15","Preço de venda indicativo (+25%)":"USD 61.44","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-H-326-20M-AOV-5L-4G","nome":"Câmara solar de videovigilância XCH — H-326-20M-AOV-5L-4G","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"H-326-20M-AOV-5L-4G","precoBase":0,"precoCusto":null,"moedaCusto":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta • modelo identificado","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo H-326-20M-AOV-5L-4G com resolução indicada de 20MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"H-326-20M-AOV-5L-4G","Resolução indicada":"20MP","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"XCH-H-327-20M-AOV-6D-4G","nome":"Câmara solar de videovigilância XCH — H-327-20M-AOV-6D-4G","categoria":"Segurança Eletrónica","subcategoria":"Câmaras solares Wi-Fi / 4G","sku":"H-327-20M-AOV-6D-4G","precoBase":0,"precoCusto":53.46,"moedaCusto":"USD","precoMinVenda":66.83,"precoMaxVenda":66.83,"moedaPreco":"USD","unidade":"UN","stock":0,"stockMin":0,"status":"Preço fornecedor recebido • stock a confirmar","fornecedor":"Xinchuangheng (XCH CCTV)","garantia":"Garantia indicada: 1 ano","imagem":"","descricaoCurta":"Modelo H-327-20M-AOV-6D-4G com resolução indicada de 20MP. Confirmar versão Wi-Fi/4G, configuração, acessórios, disponibilidade e transporte antes da encomenda.","especificacoes":{"Modelo do fabricante":"H-327-20M-AOV-6D-4G","Resolução indicada":"20MP","Preço de aquisição (exclui impostos)":"USD 53.46","Preço de venda indicativo (+25%)":"USD 66.83","Amostra":"Fornecedor indicou amostras desde 1 unidade","Exclusividade":"Fornecedor informou que não oferece exclusividade territorial"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"XCH--Catalog--EU--USH20261021.pdf"},{"id":"SIL-PORC-600X600-01","nome":"Porcelanato 600X600 mm — Glossy / Matt","categoria":"Construção & Acabamentos","subcategoria":"Porcelanato esmaltado","sku":"SIL-PORC-600X600-01","precoBase":0,"precoCusto":3.85,"moedaCusto":"USD","precoMinVenda":4.8125,"precoMaxVenda":4.8125,"moedaPreco":"USD","unidade":"m²","stock":0,"stockMin":0,"status":"Cotação FOB recebida • stock a confirmar","fornecedor":"Silverado Ceramics","garantia":"Especificações e garantia a confirmar","imagem":"","descricaoCurta":"Porcelanato esmaltado 600X600 mm, acabamento Glossy / Matt. Preço FOB Mundra, Índia; venda indicativa com margem de 25%.","especificacoes":{"Tipo":"Porcelanato esmaltado (absorção de água ≤0,5%)","Acabamento":"Glossy / Matt","Dimensão":"600X600 mm","Espessura aproximada":"8.2 mm","Peças por caixa":"4","Peso aproximado por caixa":"26 kg","Cobertura por caixa":"1.44 m²","Caixas por contentor":"1050","Área por contentor":"1512 m²","Preço de aquisição FOB Mundra":"USD 3.85/m²","Preço de venda indicativo (+25%)":"USD 4.8125/m²","MOQ":"1 contentor (28 toneladas)","Pagamento":"30% adiantamento + 70% antes do carregamento","Prazo de produção indicado":"2–3 semanas após receção do depósito","Validade da cotação":"10 dias a partir de 14/12/2026"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"Cotação Silverado SI/26-27/12/03 de 14/12/2026"},{"id":"SIL-PORC-600X600-02","nome":"Porcelanato 600X600 mm — Matt + Structure","categoria":"Construção & Acabamentos","subcategoria":"Porcelanato esmaltado","sku":"SIL-PORC-600X600-02","precoBase":0,"precoCusto":3.95,"moedaCusto":"USD","precoMinVenda":4.9375,"precoMaxVenda":4.9375,"moedaPreco":"USD","unidade":"m²","stock":0,"stockMin":0,"status":"Cotação FOB recebida • stock a confirmar","fornecedor":"Silverado Ceramics","garantia":"Especificações e garantia a confirmar","imagem":"","descricaoCurta":"Porcelanato esmaltado 600X600 mm, acabamento Matt + Structure. Preço FOB Mundra, Índia; venda indicativa com margem de 25%.","especificacoes":{"Tipo":"Porcelanato esmaltado (absorção de água ≤0,5%)","Acabamento":"Matt + Structure","Dimensão":"600X600 mm","Espessura aproximada":"8.2 mm","Peças por caixa":"4","Peso aproximado por caixa":"26 kg","Cobertura por caixa":"1.44 m²","Caixas por contentor":"1050","Área por contentor":"1512 m²","Preço de aquisição FOB Mundra":"USD 3.95/m²","Preço de venda indicativo (+25%)":"USD 4.9375/m²","MOQ":"1 contentor (28 toneladas)","Pagamento":"30% adiantamento + 70% antes do carregamento","Prazo de produção indicado":"2–3 semanas após receção do depósito","Validade da cotação":"10 dias a partir de 14/12/2026"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"Cotação Silverado SI/26-27/12/03 de 14/12/2026"},{"id":"SIL-PORC-600X600-03","nome":"Porcelanato 600X600 mm — Carving / R10","categoria":"Construção & Acabamentos","subcategoria":"Porcelanato esmaltado","sku":"SIL-PORC-600X600-03","precoBase":0,"precoCusto":4.3,"moedaCusto":"USD","precoMinVenda":5.375,"precoMaxVenda":5.375,"moedaPreco":"USD","unidade":"m²","stock":0,"stockMin":0,"status":"Cotação FOB recebida • stock a confirmar","fornecedor":"Silverado Ceramics","garantia":"Especificações e garantia a confirmar","imagem":"","descricaoCurta":"Porcelanato esmaltado 600X600 mm, acabamento Carving / R10. Preço FOB Mundra, Índia; venda indicativa com margem de 25%.","especificacoes":{"Tipo":"Porcelanato esmaltado (absorção de água ≤0,5%)","Acabamento":"Carving / R10","Dimensão":"600X600 mm","Espessura aproximada":"8.2 mm","Peças por caixa":"4","Peso aproximado por caixa":"26 kg","Cobertura por caixa":"1.44 m²","Caixas por contentor":"1050","Área por contentor":"1512 m²","Preço de aquisição FOB Mundra":"USD 4.30/m²","Preço de venda indicativo (+25%)":"USD 5.3750/m²","MOQ":"1 contentor (28 toneladas)","Pagamento":"30% adiantamento + 70% antes do carregamento","Prazo de produção indicado":"2–3 semanas após receção do depósito","Validade da cotação":"10 dias a partir de 14/12/2026"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"Cotação Silverado SI/26-27/12/03 de 14/12/2026"},{"id":"SIL-PORC-600X600-04","nome":"Porcelanato 600X600 mm — Lapato + Punch","categoria":"Construção & Acabamentos","subcategoria":"Porcelanato esmaltado","sku":"SIL-PORC-600X600-04","precoBase":0,"precoCusto":4.45,"moedaCusto":"USD","precoMinVenda":5.5625,"precoMaxVenda":5.5625,"moedaPreco":"USD","unidade":"m²","stock":0,"stockMin":0,"status":"Cotação FOB recebida • stock a confirmar","fornecedor":"Silverado Ceramics","garantia":"Especificações e garantia a confirmar","imagem":"","descricaoCurta":"Porcelanato esmaltado 600X600 mm, acabamento Lapato + Punch. Preço FOB Mundra, Índia; venda indicativa com margem de 25%.","especificacoes":{"Tipo":"Porcelanato esmaltado (absorção de água ≤0,5%)","Acabamento":"Lapato + Punch","Dimensão":"600X600 mm","Espessura aproximada":"8.2 mm","Peças por caixa":"4","Peso aproximado por caixa":"26 kg","Cobertura por caixa":"1.44 m²","Caixas por contentor":"1050","Área por contentor":"1512 m²","Preço de aquisição FOB Mundra":"USD 4.45/m²","Preço de venda indicativo (+25%)":"USD 5.5625/m²","MOQ":"1 contentor (28 toneladas)","Pagamento":"30% adiantamento + 70% antes do carregamento","Prazo de produção indicado":"2–3 semanas após receção do depósito","Validade da cotação":"10 dias a partir de 14/12/2026"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"Cotação Silverado SI/26-27/12/03 de 14/12/2026"},{"id":"SIL-PORC-600X600-05","nome":"Porcelanato 600X600 mm — R11","categoria":"Construção & Acabamentos","subcategoria":"Porcelanato esmaltado","sku":"SIL-PORC-600X600-05","precoBase":0,"precoCusto":4.65,"moedaCusto":"USD","precoMinVenda":5.8125,"precoMaxVenda":5.8125,"moedaPreco":"USD","unidade":"m²","stock":0,"stockMin":0,"status":"Cotação FOB recebida • stock a confirmar","fornecedor":"Silverado Ceramics","garantia":"Especificações e garantia a confirmar","imagem":"","descricaoCurta":"Porcelanato esmaltado 600X600 mm, acabamento R11. Preço FOB Mundra, Índia; venda indicativa com margem de 25%.","especificacoes":{"Tipo":"Porcelanato esmaltado (absorção de água ≤0,5%)","Acabamento":"R11","Dimensão":"600X600 mm","Espessura aproximada":"8.2 mm","Peças por caixa":"4","Peso aproximado por caixa":"26 kg","Cobertura por caixa":"1.44 m²","Caixas por contentor":"1050","Área por contentor":"1512 m²","Preço de aquisição FOB Mundra":"USD 4.65/m²","Preço de venda indicativo (+25%)":"USD 5.8125/m²","MOQ":"1 contentor (28 toneladas)","Pagamento":"30% adiantamento + 70% antes do carregamento","Prazo de produção indicado":"2–3 semanas após receção do depósito","Validade da cotação":"10 dias a partir de 14/12/2026"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"Cotação Silverado SI/26-27/12/03 de 14/12/2026"},{"id":"SIL-PORC-600X600-06","nome":"Porcelanato 600X600 mm — Grippora + Structure","categoria":"Construção & Acabamentos","subcategoria":"Porcelanato esmaltado","sku":"SIL-PORC-600X600-06","precoBase":0,"precoCusto":4.75,"moedaCusto":"USD","precoMinVenda":5.9375,"precoMaxVenda":5.9375,"moedaPreco":"USD","unidade":"m²","stock":0,"stockMin":0,"status":"Cotação FOB recebida • stock a confirmar","fornecedor":"Silverado Ceramics","garantia":"Especificações e garantia a confirmar","imagem":"","descricaoCurta":"Porcelanato esmaltado 600X600 mm, acabamento Grippora + Structure. Preço FOB Mundra, Índia; venda indicativa com margem de 25%.","especificacoes":{"Tipo":"Porcelanato esmaltado (absorção de água ≤0,5%)","Acabamento":"Grippora + Structure","Dimensão":"600X600 mm","Espessura aproximada":"8.2 mm","Peças por caixa":"4","Peso aproximado por caixa":"26 kg","Cobertura por caixa":"1.44 m²","Caixas por contentor":"1050","Área por contentor":"1512 m²","Preço de aquisição FOB Mundra":"USD 4.75/m²","Preço de venda indicativo (+25%)":"USD 5.9375/m²","MOQ":"1 contentor (28 toneladas)","Pagamento":"30% adiantamento + 70% antes do carregamento","Prazo de produção indicado":"2–3 semanas após receção do depósito","Validade da cotação":"10 dias a partir de 14/12/2026"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"Cotação Silverado SI/26-27/12/03 de 14/12/2026"},{"id":"SIL-PORC-600X600-07","nome":"Porcelanato 600X600 mm — Sugar","categoria":"Construção & Acabamentos","subcategoria":"Porcelanato esmaltado","sku":"SIL-PORC-600X600-07","precoBase":0,"precoCusto":4.9,"moedaCusto":"USD","precoMinVenda":6.125,"precoMaxVenda":6.125,"moedaPreco":"USD","unidade":"m²","stock":0,"stockMin":0,"status":"Cotação FOB recebida • stock a confirmar","fornecedor":"Silverado Ceramics","garantia":"Especificações e garantia a confirmar","imagem":"","descricaoCurta":"Porcelanato esmaltado 600X600 mm, acabamento Sugar. Preço FOB Mundra, Índia; venda indicativa com margem de 25%.","especificacoes":{"Tipo":"Porcelanato esmaltado (absorção de água ≤0,5%)","Acabamento":"Sugar","Dimensão":"600X600 mm","Espessura aproximada":"8.2 mm","Peças por caixa":"4","Peso aproximado por caixa":"26 kg","Cobertura por caixa":"1.44 m²","Caixas por contentor":"1050","Área por contentor":"1512 m²","Preço de aquisição FOB Mundra":"USD 4.90/m²","Preço de venda indicativo (+25%)":"USD 6.1250/m²","MOQ":"1 contentor (28 toneladas)","Pagamento":"30% adiantamento + 70% antes do carregamento","Prazo de produção indicado":"2–3 semanas após receção do depósito","Validade da cotação":"10 dias a partir de 14/12/2026"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"Cotação Silverado SI/26-27/12/03 de 14/12/2026"},{"id":"SIL-PORC-600X1200-08","nome":"Porcelanato 600X1200 mm — Glossy / Matt","categoria":"Construção & Acabamentos","subcategoria":"Porcelanato esmaltado","sku":"SIL-PORC-600X1200-08","precoBase":0,"precoCusto":3.55,"moedaCusto":"USD","precoMinVenda":4.4375,"precoMaxVenda":4.4375,"moedaPreco":"USD","unidade":"m²","stock":0,"stockMin":0,"status":"Cotação FOB recebida • stock a confirmar","fornecedor":"Silverado Ceramics","garantia":"Especificações e garantia a confirmar","imagem":"","descricaoCurta":"Porcelanato esmaltado 600X1200 mm, acabamento Glossy / Matt. Preço FOB Mundra, Índia; venda indicativa com margem de 25%.","especificacoes":{"Tipo":"Porcelanato esmaltado (absorção de água ≤0,5%)","Acabamento":"Glossy / Matt","Dimensão":"600X1200 mm","Espessura aproximada":"8.5 mm","Peças por caixa":"2","Peso aproximado por caixa":"27 kg","Cobertura por caixa":"1.44 m²","Caixas por contentor":"1015","Área por contentor":"1461.6 m²","Preço de aquisição FOB Mundra":"USD 3.55/m²","Preço de venda indicativo (+25%)":"USD 4.4375/m²","MOQ":"1 contentor (28 toneladas)","Pagamento":"30% adiantamento + 70% antes do carregamento","Prazo de produção indicado":"2–3 semanas após receção do depósito","Validade da cotação":"10 dias a partir de 14/12/2026"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"Cotação Silverado SI/26-27/12/03 de 14/12/2026"},{"id":"SIL-PORC-600X1200-09","nome":"Porcelanato 600X1200 mm — Carving","categoria":"Construção & Acabamentos","subcategoria":"Porcelanato esmaltado","sku":"SIL-PORC-600X1200-09","precoBase":0,"precoCusto":4.05,"moedaCusto":"USD","precoMinVenda":5.0625,"precoMaxVenda":5.0625,"moedaPreco":"USD","unidade":"m²","stock":0,"stockMin":0,"status":"Cotação FOB recebida • stock a confirmar","fornecedor":"Silverado Ceramics","garantia":"Especificações e garantia a confirmar","imagem":"","descricaoCurta":"Porcelanato esmaltado 600X1200 mm, acabamento Carving. Preço FOB Mundra, Índia; venda indicativa com margem de 25%.","especificacoes":{"Tipo":"Porcelanato esmaltado (absorção de água ≤0,5%)","Acabamento":"Carving","Dimensão":"600X1200 mm","Espessura aproximada":"8.5 mm","Peças por caixa":"2","Peso aproximado por caixa":"27 kg","Cobertura por caixa":"1.44 m²","Caixas por contentor":"1015","Área por contentor":"1461.6 m²","Preço de aquisição FOB Mundra":"USD 4.05/m²","Preço de venda indicativo (+25%)":"USD 5.0625/m²","MOQ":"1 contentor (28 toneladas)","Pagamento":"30% adiantamento + 70% antes do carregamento","Prazo de produção indicado":"2–3 semanas após receção do depósito","Validade da cotação":"10 dias a partir de 14/12/2026"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"Cotação Silverado SI/26-27/12/03 de 14/12/2026"},{"id":"SIL-PORC-600X1200-10","nome":"Porcelanato 600X1200 mm — Iris / Inky","categoria":"Construção & Acabamentos","subcategoria":"Porcelanato esmaltado","sku":"SIL-PORC-600X1200-10","precoBase":0,"precoCusto":4.2,"moedaCusto":"USD","precoMinVenda":5.25,"precoMaxVenda":5.25,"moedaPreco":"USD","unidade":"m²","stock":0,"stockMin":0,"status":"Cotação FOB recebida • stock a confirmar","fornecedor":"Silverado Ceramics","garantia":"Especificações e garantia a confirmar","imagem":"","descricaoCurta":"Porcelanato esmaltado 600X1200 mm, acabamento Iris / Inky. Preço FOB Mundra, Índia; venda indicativa com margem de 25%.","especificacoes":{"Tipo":"Porcelanato esmaltado (absorção de água ≤0,5%)","Acabamento":"Iris / Inky","Dimensão":"600X1200 mm","Espessura aproximada":"8.5 mm","Peças por caixa":"2","Peso aproximado por caixa":"27 kg","Cobertura por caixa":"1.44 m²","Caixas por contentor":"1015","Área por contentor":"1461.6 m²","Preço de aquisição FOB Mundra":"USD 4.20/m²","Preço de venda indicativo (+25%)":"USD 5.2500/m²","MOQ":"1 contentor (28 toneladas)","Pagamento":"30% adiantamento + 70% antes do carregamento","Prazo de produção indicado":"2–3 semanas após receção do depósito","Validade da cotação":"10 dias a partir de 14/12/2026"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"Cotação Silverado SI/26-27/12/03 de 14/12/2026"},{"id":"SIL-PORC-600X1200-11","nome":"Porcelanato 600X1200 mm — High Glossy","categoria":"Construção & Acabamentos","subcategoria":"Porcelanato esmaltado","sku":"SIL-PORC-600X1200-11","precoBase":0,"precoCusto":4.9,"moedaCusto":"USD","precoMinVenda":6.125,"precoMaxVenda":6.125,"moedaPreco":"USD","unidade":"m²","stock":0,"stockMin":0,"status":"Cotação FOB recebida • stock a confirmar","fornecedor":"Silverado Ceramics","garantia":"Especificações e garantia a confirmar","imagem":"","descricaoCurta":"Porcelanato esmaltado 600X1200 mm, acabamento High Glossy. Preço FOB Mundra, Índia; venda indicativa com margem de 25%.","especificacoes":{"Tipo":"Porcelanato esmaltado (absorção de água ≤0,5%)","Acabamento":"High Glossy","Dimensão":"600X1200 mm","Espessura aproximada":"8.5 mm","Peças por caixa":"2","Peso aproximado por caixa":"27 kg","Cobertura por caixa":"1.44 m²","Caixas por contentor":"1015","Área por contentor":"1461.6 m²","Preço de aquisição FOB Mundra":"USD 4.90/m²","Preço de venda indicativo (+25%)":"USD 6.1250/m²","MOQ":"1 contentor (28 toneladas)","Pagamento":"30% adiantamento + 70% antes do carregamento","Prazo de produção indicado":"2–3 semanas após receção do depósito","Validade da cotação":"10 dias a partir de 14/12/2026"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"Cotação Silverado SI/26-27/12/03 de 14/12/2026"},{"id":"SIL-PORC-600X1200-12","nome":"Porcelanato 600X1200 mm — Super High Glossy","categoria":"Construção & Acabamentos","subcategoria":"Porcelanato esmaltado","sku":"SIL-PORC-600X1200-12","precoBase":0,"precoCusto":5,"moedaCusto":"USD","precoMinVenda":6.25,"precoMaxVenda":6.25,"moedaPreco":"USD","unidade":"m²","stock":0,"stockMin":0,"status":"Cotação FOB recebida • stock a confirmar","fornecedor":"Silverado Ceramics","garantia":"Especificações e garantia a confirmar","imagem":"","descricaoCurta":"Porcelanato esmaltado 600X1200 mm, acabamento Super High Glossy. Preço FOB Mundra, Índia; venda indicativa com margem de 25%.","especificacoes":{"Tipo":"Porcelanato esmaltado (absorção de água ≤0,5%)","Acabamento":"Super High Glossy","Dimensão":"600X1200 mm","Espessura aproximada":"8.5 mm","Peças por caixa":"2","Peso aproximado por caixa":"27 kg","Cobertura por caixa":"1.44 m²","Caixas por contentor":"1015","Área por contentor":"1461.6 m²","Preço de aquisição FOB Mundra":"USD 5.00/m²","Preço de venda indicativo (+25%)":"USD 6.2500/m²","MOQ":"1 contentor (28 toneladas)","Pagamento":"30% adiantamento + 70% antes do carregamento","Prazo de produção indicado":"2–3 semanas após receção do depósito","Validade da cotação":"10 dias a partir de 14/12/2026"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":false,"origemPreco":"Cotação Silverado SI/26-27/12/03 de 14/12/2026"},{"id":"SUM-SR-A08-PS","nome":"Tampa de proteção para acionador manual — SR-A08-PS","categoria":"Segurança & Incêndio","subcategoria":"Deteção e alarme de incêndio / gás","sku":"SR-A08-PS","precoBase":0,"precoCusto":null,"unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta","fornecedor":"SUMRING","garantia":"A confirmar com fornecedor","imagem":"","descricaoCurta":"Proteção contra salpicos e poeiras; componente de sistema de alarme.","especificacoes":{"Modelo do fabricante":"SR-A08-PS","Preço":"Sob consulta","Origem":"SUMRING 2026 Catalogue"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"Sumring 2026Catalogue"},{"id":"SUM-SR-A08-P","nome":"Tampa de proteção para acionador manual — SR-A08-P","categoria":"Segurança & Incêndio","subcategoria":"Deteção e alarme de incêndio / gás","sku":"SR-A08-P","precoBase":0,"precoCusto":null,"unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta","fornecedor":"SUMRING","garantia":"A confirmar com fornecedor","imagem":"","descricaoCurta":"Proteção contra salpicos e poeiras; componente de sistema de alarme.","especificacoes":{"Modelo do fabricante":"SR-A08-P","Preço":"Sob consulta","Origem":"SUMRING 2026 Catalogue"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"Sumring 2026Catalogue"},{"id":"SUM-SR-P02","nome":"Central de alarme de incêndio — SR-P02","categoria":"Segurança & Incêndio","subcategoria":"Deteção e alarme de incêndio / gás","sku":"SR-P02","precoBase":0,"precoCusto":null,"unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta","fornecedor":"SUMRING","garantia":"A confirmar com fornecedor","imagem":"","descricaoCurta":"Painel de controlo de alarme de incêndio; especificações e zonas a confirmar.","especificacoes":{"Modelo do fabricante":"SR-P02","Preço":"Sob consulta","Origem":"SUMRING 2026 Catalogue"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"Sumring 2026Catalogue"},{"id":"SUM-SR-P03","nome":"Central de alarme de incêndio — SR-P03","categoria":"Segurança & Incêndio","subcategoria":"Deteção e alarme de incêndio / gás","sku":"SR-P03","precoBase":0,"precoCusto":null,"unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta","fornecedor":"SUMRING","garantia":"A confirmar com fornecedor","imagem":"","descricaoCurta":"Painel de controlo de alarme de incêndio; configuração a confirmar.","especificacoes":{"Modelo do fabricante":"SR-P03","Preço":"Sob consulta","Origem":"SUMRING 2026 Catalogue"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"Sumring 2026Catalogue"},{"id":"SUM-SR-805-2-4","nome":"Detector fotoelétrico de fumo convencional — SR-805-2-4","categoria":"Segurança & Incêndio","subcategoria":"Deteção e alarme de incêndio / gás","sku":"SR-805-2-4","precoBase":0,"precoCusto":null,"unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta","fornecedor":"SUMRING","garantia":"A confirmar com fornecedor","imagem":"","descricaoCurta":"Versões de 2/4 fios indicadas no catálogo; alimentação DC 9–28 V.","especificacoes":{"Modelo do fabricante":"SR-805-2-4","Preço":"Sob consulta","Origem":"SUMRING 2026 Catalogue"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"Sumring 2026Catalogue"},{"id":"SUM-SR-505-2","nome":"Detector convencional de calor — 2 fios — SR-505-2","categoria":"Segurança & Incêndio","subcategoria":"Deteção e alarme de incêndio / gás","sku":"SR-505-2","precoBase":0,"precoCusto":null,"unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta","fornecedor":"SUMRING","garantia":"A confirmar com fornecedor","imagem":"","descricaoCurta":"Detector de calor convencional; temperatura fixa indicada de 57±6°C.","especificacoes":{"Modelo do fabricante":"SR-505-2","Preço":"Sob consulta","Origem":"SUMRING 2026 Catalogue"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"Sumring 2026Catalogue"},{"id":"SUM-SR-505-4","nome":"Detector convencional de calor — 4 fios — SR-505-4","categoria":"Segurança & Incêndio","subcategoria":"Deteção e alarme de incêndio / gás","sku":"SR-505-4","precoBase":0,"precoCusto":null,"unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta","fornecedor":"SUMRING","garantia":"A confirmar com fornecedor","imagem":"","descricaoCurta":"Detector de calor convencional; versões 2/4 fios indicadas no catálogo.","especificacoes":{"Modelo do fabricante":"SR-505-4","Preço":"Sob consulta","Origem":"SUMRING 2026 Catalogue"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"Sumring 2026Catalogue"},{"id":"SUM-SR-801","nome":"Detector convencional de fumo MCU — SR-801","categoria":"Segurança & Incêndio","subcategoria":"Deteção e alarme de incêndio / gás","sku":"SR-801","precoBase":0,"precoCusto":null,"unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta","fornecedor":"SUMRING","garantia":"A confirmar com fornecedor","imagem":"","descricaoCurta":"Processamento MCU e desenho anti-poeira/anti-insetos.","especificacoes":{"Modelo do fabricante":"SR-801","Preço":"Sob consulta","Origem":"SUMRING 2026 Catalogue"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"Sumring 2026Catalogue"},{"id":"SUM-SR-A8S","nome":"Sirene de alarme — SR-A8S","categoria":"Segurança & Incêndio","subcategoria":"Deteção e alarme de incêndio / gás","sku":"SR-A8S","precoBase":0,"precoCusto":null,"unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta","fornecedor":"SUMRING","garantia":"A confirmar com fornecedor","imagem":"","descricaoCurta":"Sirene com alimentação DC 10–30 V; características finais a confirmar.","especificacoes":{"Modelo do fabricante":"SR-A8S","Preço":"Sob consulta","Origem":"SUMRING 2026 Catalogue"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"Sumring 2026Catalogue"},{"id":"SUM-SR-AS3","nome":"Sirene de alarme — SR-AS3","categoria":"Segurança & Incêndio","subcategoria":"Deteção e alarme de incêndio / gás","sku":"SR-AS3","precoBase":0,"precoCusto":null,"unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta","fornecedor":"SUMRING","garantia":"A confirmar com fornecedor","imagem":"","descricaoCurta":"Sirene com tons selecionáveis; características finais a confirmar.","especificacoes":{"Modelo do fabricante":"SR-AS3","Preço":"Sob consulta","Origem":"SUMRING 2026 Catalogue"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"Sumring 2026Catalogue"},{"id":"SUM-SR-A09","nome":"Indicador remoto LED — SR-A09","categoria":"Segurança & Incêndio","subcategoria":"Deteção e alarme de incêndio / gás","sku":"SR-A09","precoBase":0,"precoCusto":null,"unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta","fornecedor":"SUMRING","garantia":"A confirmar com fornecedor","imagem":"","descricaoCurta":"Indicador LED de alarme; especificações a confirmar.","especificacoes":{"Modelo do fabricante":"SR-A09","Preço":"Sob consulta","Origem":"SUMRING 2026 Catalogue"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"Sumring 2026Catalogue"},{"id":"SUM-SR-803-3","nome":"Detector autónomo de fumo — SR-803-3","categoria":"Segurança & Incêndio","subcategoria":"Deteção e alarme de incêndio / gás","sku":"SR-803-3","precoBase":0,"precoCusto":null,"unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta","fornecedor":"SUMRING","garantia":"A confirmar com fornecedor","imagem":"","descricaoCurta":"Alimentação por 2 pilhas alcalinas de 1,5 V; alarme sonoro.","especificacoes":{"Modelo do fabricante":"SR-803-3","Preço":"Sob consulta","Origem":"SUMRING 2026 Catalogue"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"Sumring 2026Catalogue"},{"id":"SUM-SR-803-5","nome":"Detector fotoelétrico autónomo de fumo — SR-803-5","categoria":"Segurança & Incêndio","subcategoria":"Deteção e alarme de incêndio / gás","sku":"SR-803-5","precoBase":0,"precoCusto":null,"unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta","fornecedor":"SUMRING","garantia":"A confirmar com fornecedor","imagem":"","descricaoCurta":"Detector autónomo; opção RF indicada no catálogo.","especificacoes":{"Modelo do fabricante":"SR-803-5","Preço":"Sob consulta","Origem":"SUMRING 2026 Catalogue"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"Sumring 2026Catalogue"},{"id":"SUM-SR-820DHS","nome":"Detector de calor autónomo — SR-820DHS","categoria":"Segurança & Incêndio","subcategoria":"Deteção e alarme de incêndio / gás","sku":"SR-820DHS","precoBase":0,"precoCusto":null,"unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta","fornecedor":"SUMRING","garantia":"A confirmar com fornecedor","imagem":"","descricaoCurta":"Detector de temperatura fixa; características a confirmar.","especificacoes":{"Modelo do fabricante":"SR-820DHS","Preço":"Sob consulta","Origem":"SUMRING 2026 Catalogue"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"Sumring 2026Catalogue"},{"id":"SUM-SR-907-4D","nome":"Detector 4 em 1 de gás, CO, humidade e temperatura — SR-907-4D","categoria":"Segurança & Incêndio","subcategoria":"Deteção e alarme de incêndio / gás","sku":"SR-907-4D","precoBase":0,"precoCusto":null,"unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta","fornecedor":"SUMRING","garantia":"A confirmar com fornecedor","imagem":"","descricaoCurta":"Deteção de gás combustível, monóxido de carbono, humidade e temperatura.","especificacoes":{"Modelo do fabricante":"SR-907-4D","Preço":"Sob consulta","Origem":"SUMRING 2026 Catalogue"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"Sumring 2026Catalogue"},{"id":"SUM-SR-824THS","nome":"Detector combinado de fumo e CO — SR-824THS","categoria":"Segurança & Incêndio","subcategoria":"Deteção e alarme de incêndio / gás","sku":"SR-824THS","precoBase":0,"precoCusto":null,"unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta","fornecedor":"SUMRING","garantia":"A confirmar com fornecedor","imagem":"","descricaoCurta":"Sensor eletroquímico de CO e sensor fotoelétrico de fumo; visor LCD.","especificacoes":{"Modelo do fabricante":"SR-824THS","Preço":"Sob consulta","Origem":"SUMRING 2026 Catalogue"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"Sumring 2026Catalogue"},{"id":"SUM-SR-918DSY","nome":"Detector de gás / CO — SR-918DSY","categoria":"Segurança & Incêndio","subcategoria":"Deteção e alarme de incêndio / gás","sku":"SR-918DSY","precoBase":0,"precoCusto":null,"unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta","fornecedor":"SUMRING","garantia":"A confirmar com fornecedor","imagem":"","descricaoCurta":"Detector com visor e alarme; confirmar configuração.","especificacoes":{"Modelo do fabricante":"SR-918DSY","Preço":"Sob consulta","Origem":"SUMRING 2026 Catalogue"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"Sumring 2026Catalogue"},{"id":"SUM-SR-822THS","nome":"Detector de gás + CO — SR-822THS","categoria":"Segurança & Incêndio","subcategoria":"Deteção e alarme de incêndio / gás","sku":"SR-822THS","precoBase":0,"precoCusto":null,"unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta","fornecedor":"SUMRING","garantia":"A confirmar com fornecedor","imagem":"","descricaoCurta":"Modelo combinado; especificações a confirmar.","especificacoes":{"Modelo do fabricante":"SR-822THS","Preço":"Sob consulta","Origem":"SUMRING 2026 Catalogue"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"Sumring 2026Catalogue"},{"id":"SUM-SR-908NV","nome":"Detector de fuga de gás com controlo de válvula — SR-908NV","categoria":"Segurança & Incêndio","subcategoria":"Deteção e alarme de incêndio / gás","sku":"SR-908NV","precoBase":0,"precoCusto":null,"unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta","fornecedor":"SUMRING","garantia":"A confirmar com fornecedor","imagem":"","descricaoCurta":"Pode ligar a válvula eletromagnética de controlo de gás.","especificacoes":{"Modelo do fabricante":"SR-908NV","Preço":"Sob consulta","Origem":"SUMRING 2026 Catalogue"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"Sumring 2026Catalogue"},{"id":"SUM-SR-908NSZ","nome":"Detector de fuga de gás com alarme de voz — SR-908NSZ","categoria":"Segurança & Incêndio","subcategoria":"Deteção e alarme de incêndio / gás","sku":"SR-908NSZ","precoBase":0,"precoCusto":null,"unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta","fornecedor":"SUMRING","garantia":"A confirmar com fornecedor","imagem":"","descricaoCurta":"Alarme vocal e LCD; especificações a confirmar.","especificacoes":{"Modelo do fabricante":"SR-908NSZ","Preço":"Sob consulta","Origem":"SUMRING 2026 Catalogue"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"Sumring 2026Catalogue"},{"id":"SUM-SR-907","nome":"Detector autónomo de monóxido de carbono — SR-907","categoria":"Segurança & Incêndio","subcategoria":"Deteção e alarme de incêndio / gás","sku":"SR-907","precoBase":0,"precoCusto":null,"unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta","fornecedor":"SUMRING","garantia":"A confirmar com fornecedor","imagem":"","descricaoCurta":"Detector de CO alimentado por bateria; confirmar versão.","especificacoes":{"Modelo do fabricante":"SR-907","Preço":"Sob consulta","Origem":"SUMRING 2026 Catalogue"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"Sumring 2026Catalogue"},{"id":"SUM-SR-907-2","nome":"Detector autónomo de monóxido de carbono — SR-907-2","categoria":"Segurança & Incêndio","subcategoria":"Deteção e alarme de incêndio / gás","sku":"SR-907-2","precoBase":0,"precoCusto":null,"unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta","fornecedor":"SUMRING","garantia":"A confirmar com fornecedor","imagem":"","descricaoCurta":"Modelo com sensor composto; confirmar versão.","especificacoes":{"Modelo do fabricante":"SR-907-2","Preço":"Sob consulta","Origem":"SUMRING 2026 Catalogue"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"Sumring 2026Catalogue"},{"id":"SUM-SR-510","nome":"Válvula eletromagnética para gás — SR-510","categoria":"Segurança & Incêndio","subcategoria":"Deteção e alarme de incêndio / gás","sku":"SR-510","precoBase":0,"precoCusto":null,"unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta","fornecedor":"SUMRING","garantia":"A confirmar com fornecedor","imagem":"","descricaoCurta":"Válvula de controlo; diâmetros indicados de 1/2, 3/4 e 1 polegada.","especificacoes":{"Modelo do fabricante":"SR-510","Preço":"Sob consulta","Origem":"SUMRING 2026 Catalogue"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"Sumring 2026Catalogue"},{"id":"SUM-SR-GRTB","nome":"Carcaça / componente para detector — SR-GRTB","categoria":"Segurança & Incêndio","subcategoria":"Deteção e alarme de incêndio / gás","sku":"SR-GRTB","precoBase":0,"precoCusto":null,"unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta","fornecedor":"SUMRING","garantia":"A confirmar com fornecedor","imagem":"","descricaoCurta":"Referência apresentada na secção de moldes e componentes; confirmar designação.","especificacoes":{"Modelo do fabricante":"SR-GRTB","Preço":"Sob consulta","Origem":"SUMRING 2026 Catalogue"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"Sumring 2026Catalogue"},{"id":"SUM-SR-GJA-A","nome":"Carcaça / componente para detector — SR-GJA-A","categoria":"Segurança & Incêndio","subcategoria":"Deteção e alarme de incêndio / gás","sku":"SR-GJA-A","precoBase":0,"precoCusto":null,"unidade":"UN","stock":0,"stockMin":0,"status":"Preço sob consulta","fornecedor":"SUMRING","garantia":"A confirmar com fornecedor","imagem":"","descricaoCurta":"Referência apresentada na secção de moldes e componentes; confirmar designação.","especificacoes":{"Modelo do fabricante":"SR-GJA-A","Preço":"Sob consulta","Origem":"SUMRING 2026 Catalogue"},"tiers":[],"cotacaoObrigatoria":true,"precoSobConsulta":true,"origemPreco":"Sumring 2026Catalogue"}],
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
                      <button onclick="${product.cotacaoObrigatoria || product.precoSobConsulta || !Number(product.precoBase) ? `app.requestQuoteForProduct('${product.id}')` : `app.addToCart('${product.id}', 1)`}" class="flex-1 btn-orange text-xs py-2">${product.cotacaoObrigatoria || product.precoSobConsulta || !Number(product.precoBase) ? (product.precoSobConsulta || !Number(product.precoBase) ? 'Pedir preço' : 'Confirmar stock') : 'Adicionar'}</button>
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
