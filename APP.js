/**
 * ============================================================================
 * D.PEDRO SOLUÇÕES — PLATAFORMA DINÂMICA E-COMMERCE & ERP (ANGOLA)
 * Ficheiro único APP.js com todos os módulos de estado, dados e renderização
 * ============================================================================
 */

const app = {
  // --------------------------------------------------------------------------
  // 1. ESTADO GLOBAL DA APLICAÇÃO (REACTIVIDADE MANUAL)
  // --------------------------------------------------------------------------
  state: {
    currentRoute: 'home',
    searchQuery: '',
    catalogFilter: {
      categoria: 'Siderurgia & Metais',
      emStock: true,
      precoMin: 10000,
      precoMax: 5000000,
      sortBy: 'relevancia'
    },
    selectedProductId: 'SOL-PAN550-M',
    selectedProductQty: 10,
    cart: [
      { id: 'SOL-PAN550-M', qty: 10 },
      { id: 'MOB-SEC140-O', qty: 1 },
      { id: 'SID-HEB200-06', qty: 1 }
    ],
    quoteItems: [
      { id: 'SID-HEB200-06', qty: 12, note: 'Cortar à medida de 12m standard' },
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
    adminQuoteStatusFilter: 'Pendentes'
  },

  // --------------------------------------------------------------------------
  // 2. BASE DE DADOS COMPLETA (PRODUTOS, ENCOMENDAS, ERP, CRM)
  // --------------------------------------------------------------------------
  db: {
    empresa: {
      nome: 'D.PEDRO SOLUÇÕES — Comércio e Prestação de Serviços, Lda.',
      nif: '5417289310',
      endereco: 'Polo Industrial de Viana, Rua Principal, Lote 12, Luanda, Angola',
      email: 'comercial@dpedrosolucoes.pl',
      telefoneGeral: '+244 923 456 789 / +244 912 345 678',
      telefoneB2B: '+244 222 789 012',
      programaAGT: '412/AGT/2026'
    },

    produtos: [
      {
        id: 'SOL-PAN550-M',
        nome: 'Painel Solar Fotovoltaico Monocristalino 550W',
        categoria: 'Energia Solar & Kits',
        subcategoria: 'Painéis Solares',
        sku: 'SOL-PAN550-M',
        precoBase: 145000,
        unidade: 'un',
        stock: 142,
        stockMin: 20,
        status: 'Em Stock',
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
        unidade: 'un',
        stock: 64,
        stockMin: 10,
        status: 'Em Stock',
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
        id: 'SID-HEB200-06',
        nome: 'Viga de Aço Estrutural HEB 200 (12m)',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Vigas e Perfis',
        sku: 'SID-HEB200-06',
        precoBase: 420000,
        unidade: 'un',
        stock: 38,
        stockMin: 20,
        status: 'Em Stock',
        garantia: 'Norma EN 10025-2 • Aço S275JR',
        avaliacao: 5.0,
        numAvaliacoes: 19,
        badge: 'Stock Viana',
        imagem: 'https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Viga de aço estrutural HEB 200 laminada a quente. Comprimento 12m, peso 81.2 kg/m, acabamento decapado.',
        especificacoes: {
          'Norma': 'EN 10025-2',
          'Aço': 'S275JR',
          'Comprimento': '12 metros',
          'Peso': '81.2 kg/m',
          'Acabamento': 'Decapado / Jato',
          'Certificação': 'EN 10219 / ISO 9001'
        },
        tiers: [
          { min: 1, max: 9, preco: 420000 },
          { min: 10, max: 29, preco: 398000 },
          { min: 30, max: 9999, preco: 375000 }
        ]
      },
      {
        id: 'SOL-INV50K-T',
        nome: 'Inversor Solar Trifásico Industrial 50kW',
        categoria: 'Energia Solar & Kits',
        subcategoria: 'Inversores',
        sku: 'SOL-INV50K-T',
        precoBase: 605000,
        unidade: 'un',
        stock: 12,
        stockMin: 15,
        status: 'Em Stock',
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
      {
        id: 'MOB-CADPRO-M',
        nome: 'Cadeira Ergonómica Mesh Pro',
        categoria: 'Mobiliário Corporativo',
        subcategoria: 'Cadeiras',
        sku: 'MOB-CADPRO-M',
        precoBase: 165000,
        unidade: 'un',
        stock: 85,
        stockMin: 15,
        status: 'Em Stock',
        garantia: 'Garantia 5 Anos',
        avaliacao: 4.7,
        numAvaliacoes: 31,
        badge: 'Ergonómico',
        imagem: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Cadeira ergonómica com encosto em rede respirável, apoio lombar ajustável e base em alumínio.',
        especificacoes: {
          'Encosto': 'Mesh Respirável',
          'Apoio Lombar': 'Regulável 3 níveis',
          'Base': 'Alumínio Polido',
          'Peso Suportado': '135 kg',
          'Certificação': 'EN 1335'
        },
        tiers: [
          { min: 1, max: 9, preco: 165000 },
          { min: 10, max: 29, preco: 152000 },
          { min: 30, max: 9999, preco: 140000 }
        ]
      },
      {
        id: 'SID-TUB100-03',
        nome: 'Tubo de Aço Quadrado 100x100mm (6m)',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Tubos Estruturais',
        sku: 'SID-TUB100-03',
        precoBase: 68000,
        unidade: 'un',
        stock: 210,
        stockMin: 40,
        status: 'Em Stock',
        garantia: 'EN 10219 • Parede 4mm',
        avaliacao: 4.8,
        numAvaliacoes: 17,
        badge: 'Obra & Estrutura',
        imagem: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Tubo quadrado 100x100x4mm em aço Aço 355JR com 6 metros de comprimento e certificação EN 10219.',
        especificacoes: {
          'Secção': '100 x 100 mm',
          'Parede': '4 mm',
          'Comprimento': '6 metros',
          'Aço': 'S355JR',
          'Certificação': 'EN 10219'
        },
        tiers: [
          { min: 1, max: 19, preco: 68000 },
          { min: 20, max: 49, preco: 63000 },
          { min: 50, max: 9999, preco: 59000 }
        ]
      },
      {
        id: 'SID-CHP012-H',
        nome: 'Chapa de Aço Laminada a Quente 12mm',
        categoria: 'Siderurgia & Metais',
        subcategoria: 'Chapas',
        sku: 'SID-CHP012-H',
        precoBase: 390000,
        unidade: 'un',
        stock: 28,
        stockMin: 10,
        status: 'Em Stock',
        garantia: 'DIN/EN 10025-2 • Aço S275JR',
        avaliacao: 4.9,
        numAvaliacoes: 11,
        badge: 'Corte CNC',
        imagem: 'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=600&q=80',
        descricaoCurta: 'Chapa grossa laminada a quente 12mm, excelente resistência estrutural para bases de equipamentos e pontes.',
        especificacoes: {
          'Espessura': '12 mm',
          'Dimensão': '3000 x 1500 mm',
          'Aço': 'S275JR',
          'Certificação': 'EN 10025-2'
        },
        tiers: [
          { min: 1, max: 9, preco: 390000 },
          { min: 10, max: 9999, preco: 360000 }
        ]
      }
    ],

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
        etapaActual: 3, // 1 Confirmado, 2 Fatura AGT, 3 Transporte, 4 Entregue
        faturaNumero: 'FR AGT2026/0894',
        hashCertificacao: 'xKSp-Hash-AGT-2026-9941A',
        itens: [
          { sku: 'SOL-PAN550-M', descricao: '10x Painel Solar Monocristalino 550W', qty: 10, precoUnit: 138000, total: 1380000 },
          { sku: 'MOB-SEC140-O', descricao: '1x Secretária Executiva Ergonómica 140cm', qty: 1, precoUnit: 280000, total: 280000 },
          { sku: 'SID-HEB200-06', descricao: '1x Viga de Aço Estrutural HEB 200 (12m)', qty: 1, precoUnit: 420000, total: 420000 }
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
        itens: 'Viga HEB 200 (12 un), Painel Solar 550W (48 un), Secretária (15 un)',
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
        itens: 'Chapa de Aço 12mm (20 un), Tubo Quadrado 100x100 (50 un)',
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
      },
      {
        id: 'COT-2026-504',
        cliente: 'Mobiliário & Projetos Viana',
        nif: '5410023411',
        email: 'projetos@mobviana.ao',
        telefone: '+244 924 555 666',
        itens: 'Secretária Ergonómica Executiva (35 un)',
        valorEstimado: 'Kz 6.120.000',
        estado: 'Respondida',
        data: '2 dias'
      },
      {
        id: 'COT-2026-505',
        cliente: 'Consórcio Infraestruturas Luanda',
        nif: '5404561123',
        email: 'compras@consorcioil.ao',
        telefone: '+244 923 111 222',
        itens: 'Vigas de Aço HEB 200 (40 un), Cantoneiras',
        valorEstimado: 'Sob Consulta',
        estado: 'Pendente',
        data: '3 dias'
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
    ]
  },

  // --------------------------------------------------------------------------
  // 3. MOTOR DE PREÇOS, TIERS B2B, IVA E STOCK
  // --------------------------------------------------------------------------
  getProduct(id) {
    return this.db.produtos.find(p => p.id === id);
  },

  // Calcula o preço unitário com base nos escalões de quantidade (Tiers B2B)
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

  // Cálculo completo do carrinho com base tributável e IVA 14% Angola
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

    // IVA incluído de 14% sobre o valor total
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

  // --------------------------------------------------------------------------
  // 4. NAVEGAÇÃO E ROUTER SPA
  // --------------------------------------------------------------------------
  navigate(route) {
    this.state.currentRoute = route;
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Mostrar/ocultar cabeçalho e rodapé padrão no Admin
    const isAdmin = route === 'admin';
    document.getElementById('main-header').classList.toggle('hidden', isAdmin);
    document.getElementById('main-footer').classList.toggle('hidden', isAdmin);

    this.render();
  },

  handleSearch(val) {
    this.state.searchQuery = val;
    if (this.state.currentRoute !== 'catalog' && val.trim() !== '') {
      this.navigate('catalog');
    } else {
      this.render();
    }
  },

  // --------------------------------------------------------------------------
  // 5. AÇÕES DE CARRINHO, PRODUTO E COTAÇÃO
  // --------------------------------------------------------------------------
  updateCartItemQty(productId, delta) {
    const item = this.state.cart.find(i => i.id === productId);
    if (item) {
      item.qty = Math.max(1, item.qty + delta);
    }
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
    const existing = this.state.cart.find(i => i.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      this.state.cart.push({ id: productId, qty });
    }
    this.updateHeaderCartBadge();
    this.showToast(`Produto adicionado (${qty} un) ao carrinho.`, 'success');
    this.render();
  },

  updateHeaderCartBadge() {
    const totals = this.calculateCartTotals(this.state.cart);
    const count = this.state.cart.reduce((acc, i) => acc + i.qty, 0);
    const label = document.getElementById('header-cart-label');
    if (label) {
      label.textContent = `Carrinho (${count} itens) • Kz ${totals.totalGeral.toLocaleString('pt-AO')}`;
    }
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

  // --------------------------------------------------------------------------
  // 6. SIMULAÇÃO DE CHECKOUT, PAGAMENTO E EMISSÃO AGT
  // --------------------------------------------------------------------------
  confirmCheckoutOrder() {
    const totals = this.calculateCartTotals(this.state.cart);
    if (totals.totalGeral <= 0) {
      this.showToast('O carrinho está vazio.', 'error');
      return;
    }

    const newOrderId = 'DPS-2026-0894';
    this.state.lastOrderNumber = newOrderId;

    // Criar/atualizar encomenda no histórico e baixar stock em tempo real (ERP)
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

    if (existingOrderIndex >= 0) {
      this.db.encomendas[existingOrderIndex] = newOrder;
    } else {
      this.db.encomendas.unshift(newOrder);
    }

    this.showToast('Pagamento via Multicaixa Express validado! Fatura AGT emitida.', 'success');
    this.navigate('confirmation');
  },

  // --------------------------------------------------------------------------
  // 7. NOTIFICAÇÕES TOAST E MODAL DE FATURA
  // --------------------------------------------------------------------------
  showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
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
    lucide.createIcons();
  },

  closeInvoiceModal() {
    const modal = document.getElementById('invoice-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  },

  // --------------------------------------------------------------------------
  // 8. RENDERIZAÇÃO PRINCIPAL POR ROTA
  // --------------------------------------------------------------------------
  render() {
    const root = document.getElementById('app-root');
    const route = this.state.currentRoute;

    switch (route) {
      case 'home':
        root.innerHTML = this.renderHome();
        break;
      case 'catalog':
        root.innerHTML = this.renderCatalog();
        break;
      case 'product':
        root.innerHTML = this.renderProductDetail();
        break;
      case 'checkout':
        root.innerHTML = this.renderCheckout();
        break;
      case 'confirmation':
        root.innerHTML = this.renderConfirmation();
        break;
      case 'client':
        root.innerHTML = this.renderClientArea();
        break;
      case 'quote':
        root.innerHTML = this.renderQuoteB2B();
        break;
      case 'about':
        root.innerHTML = this.renderAbout();
        break;
      case 'contact':
        root.innerHTML = this.renderContact();
        break;
      case 'admin':
        root.innerHTML = this.renderAdminERP();
        break;
      default:
        root.innerHTML = this.renderHome();
    }

    lucide.createIcons();
  },

  // ==========================================================================
  // MÓDULO 1: HOME INSTITUCIONAL (Imagem 5 e 7)
  // ==========================================================================
  renderHome() {
    const destaques = this.db.produtos.slice(0, 4);
    return `
      <!-- HERO BANNER -->
      <section class="hero-navy py-14 px-4 sm:px-6">
        <div class="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 items-center relative z-10">
          <div class="lg:col-span-7 space-y-5">
            <span class="badge-orange">E-COMMERCE INDUSTRIAL & CORPORATIVO • ANGOLA</span>
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              Soluções Integradas em Siderurgia, Mobiliário e Energia Solar
            </h1>
            <p class="text-slate-300 text-sm sm:text-base max-w-xl">
              Compre online com preços transparentes, emissão de fatura certificada AGT e entrega rápida em Luanda e províncias.
            </p>
            <div class="flex flex-wrap gap-3 pt-2">
              <button onclick="app.navigate('catalog')" class="btn-orange">
                Explorar Loja Online <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </button>
              <button onclick="app.navigate('quote')" class="bg-white/10 hover:bg-white/20 text-white font-bold text-xs px-5 py-2.5 rounded-lg border border-white/20 transition">
                Solicitar Cotação B2B
              </button>
            </div>
          </div>
          <div class="lg:col-span-5 grid grid-cols-2 gap-3">
            <img src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=400&q=80" alt="Solar" class="rounded-xl h-44 w-full object-cover border border-white/10 shadow-lg" />
            <img src="https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=400&q=80" alt="Mobiliário" class="rounded-xl h-44 w-full object-cover border border-white/10 shadow-lg mt-4" />
          </div>
        </div>
      </section>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
        <!-- CATEGORIAS -->
        <section>
          <h2 class="text-xl font-extrabold text-slate-900">Compre por Categoria</h2>
          <p class="text-xs text-slate-500 mb-4">Explore os nossos segmentos principais com stock imediato</p>
          <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            ${[
              { nome: 'Siderurgia & Metais', desc: 'Vigas, chapas e tubos', cat: 'Siderurgia & Metais', img: 'https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=400&q=80' },
              { nome: 'Mobiliário Corporativo', desc: 'Secretárias, cadeiras e arquivos', cat: 'Mobiliário Corporativo', img: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=400&q=80' },
              { nome: 'Energia Solar & Kits', desc: 'Painéis, inversores e baterias', cat: 'Energia Solar & Kits', img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=400&q=80' },
              { nome: 'Ferramentas & Estruturas', desc: 'Equipamentos industriais', cat: 'Siderurgia & Metais', img: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=400&q=80' }
            ].map(c => `
              <div onclick="app.navigate('catalog')" class="card-erp p-4 flex items-center gap-3 cursor-pointer hover:border-orange-500 transition group">
                <img src="${c.img}" class="w-16 h-16 rounded-lg object-cover shrink-0" />
                <div>
                  <h3 class="font-bold text-sm text-slate-900 group-hover:text-orange-600">${c.nome}</h3>
                  <p class="text-[11px] text-slate-500 mb-1">${c.desc}</p>
                  <span class="text-[11px] font-bold text-orange-500">Ver Produtos →</span>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- MAIS VENDIDOS DA SEMANA -->
        <section>
          <div class="flex items-center justify-between mb-4">
            <div>
              <h2 class="text-xl font-extrabold text-slate-900">Mais Vendidos da Semana</h2>
              <p class="text-xs text-slate-500">Stock em tempo real sincronizado via ERP</p>
            </div>
            <button onclick="app.navigate('catalog')" class="text-xs font-bold text-orange-600 hover:underline">Ver Todos os Produtos →</button>
          </div>

          <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            ${destaques.map(p => `
              <div class="card-erp p-4 flex flex-col justify-between hover:shadow-md transition">
                <div>
                  <div class="relative mb-3">
                    <img src="${p.imagem}" class="w-full h-40 object-cover rounded-lg cursor-pointer" onclick="app.selectProduct('${p.id}')" />
                    <span class="badge-green absolute top-2 left-2">● ${p.status}</span>
                  </div>
                  <h3 onclick="app.selectProduct('${p.id}')" class="font-bold text-sm text-slate-900 hover:text-orange-600 cursor-pointer leading-snug">${p.nome}</h3>
                  <p class="text-[11px] text-slate-400 mt-0.5">SKU: ${p.sku}</p>
                </div>
                <div class="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span class="text-[10px] text-slate-400 block">Preço c/ IVA</span>
                    <span class="font-extrabold text-sm text-slate-900">Kz ${p.precoBase.toLocaleString('pt-AO')}</span>
                  </div>
                  <button onclick="app.addToCart('${p.id}', 1)" class="btn-orange text-xs py-2 px-3">
                    <i data-lucide="shopping-cart" class="w-3.5 h-3.5"></i> Adicionar
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </section>
      </div>
    `;
  },

  // ==========================================================================
  // MÓDULO 2: CATÁLOGO DINÂMICO (Imagem 6, 8 e 9)
  // ==========================================================================
  renderCatalog() {
    const q = (this.state.searchQuery || '').toLowerCase();
    const filtered = this.db.produtos.filter(p => {
      const matchSearch = !q || p.nome.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.categoria.toLowerCase().includes(q);
      const matchCat = !this.state.catalogFilter.categoria || p.categoria === this.state.catalogFilter.categoria || q !== '';
      return matchSearch && matchCat;
    });

    return `
      <!-- BANNER TOPO CATÁLOGO -->
      <section class="hero-navy py-8 px-4 sm:px-6">
        <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
          <div>
            <h1 class="text-2xl sm:text-3xl font-extrabold">Compre Online com Entrega Rápida em Toda Angola</h1>
            <p class="text-slate-300 text-xs mt-1">Siderurgia, Mobiliário Corporativo e Energia Solar com stock atualizado em tempo real via ERP.</p>
          </div>
          <button onclick="app.navigate('quote')" class="btn-orange text-xs">
            Ver Cotação B2B <i data-lucide="file-text" class="w-4 h-4"></i>
          </button>
        </div>
      </section>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid lg:grid-cols-12 gap-6">
        <!-- BARRA LATERAL FILTROS DINÂMICOS -->
        <aside class="lg:col-span-3 space-y-4">
          <div class="card-erp p-4 space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="font-bold text-sm text-slate-900">Filtros de Compra</h3>
              <span class="text-[11px] text-orange-600 cursor-pointer" onclick="app.state.searchQuery=''; app.render();">Limpar</span>
            </div>

            <div>
              <label class="text-xs font-semibold text-slate-700 block mb-1.5">Categorias</label>
              <div class="space-y-2 text-xs">
                ${['Siderurgia & Metais', 'Mobiliário Corporativo', 'Energia Solar & Kits'].map(cat => `
                  <label class="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="cat-filter" ${this.state.catalogFilter.categoria === cat ? 'checked' : ''} onchange="app.state.catalogFilter.categoria='${cat}'; app.render();" class="accent-orange-500" />
                    <span>${cat}</span>
                  </label>
                `).join('')}
              </div>
            </div>

            <div>
              <label class="text-xs font-semibold text-slate-700 block mb-1.5">Disponibilidade</label>
              <label class="flex items-center gap-2 text-xs cursor-pointer">
                <input type="checkbox" checked class="accent-orange-500" />
                <span>Em Stock (Entrega 24h–48h)</span>
              </label>
            </div>

            <div>
              <label class="text-xs font-semibold text-slate-700 block mb-1.5">Condição</label>
              <div class="space-y-1.5 text-xs">
                <label class="flex items-center gap-2"><input type="checkbox" class="accent-orange-500" /> Preço Direto Online</label>
                <label class="flex items-center gap-2"><input type="checkbox" checked class="accent-orange-500" /> Compra em Lote (Desconto B2B)</label>
              </div>
            </div>

            <button onclick="app.navigate('quote')" class="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-2.5 rounded-lg transition">
              Pedir Cotação Personalizada
            </button>
          </div>
        </aside>

        <!-- GRELHA DE PRODUTOS -->
        <div class="lg:col-span-9">
          <div class="flex flex-wrap items-center justify-between mb-4 gap-2">
            <div class="text-xs text-slate-500">
              A mostrar <strong>${filtered.length}</strong> de <strong>1.248</strong> produtos disponíveis • Atualizado via ERP
            </div>
            <div class="flex items-center gap-2 text-xs">
              <span class="text-slate-500">Ordenar por:</span>
              <select class="border rounded-lg px-2.5 py-1.5 bg-white text-xs">
                <option>Mais Vendidos</option>
                <option>Preço: Menor a Maior</option>
                <option>Stock Imediato</option>
              </select>
            </div>
          </div>

          <div class="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
            ${filtered.map(p => `
              <div class="card-erp p-4 flex flex-col justify-between hover:shadow-md transition">
                <div>
                  <div class="relative mb-3">
                    <img src="${p.imagem}" class="w-full h-40 object-cover rounded-lg cursor-pointer" onclick="app.selectProduct('${p.id}')" />
                    <span class="badge-green absolute top-2 left-2">● ${p.status}</span>
                  </div>
                  <h3 onclick="app.selectProduct('${p.id}')" class="font-bold text-sm text-slate-900 hover:text-orange-600 cursor-pointer">${p.nome}</h3>
                  <p class="text-[11px] text-slate-400">SKU: ${p.sku} • ${p.categoria}</p>
                </div>

                <div class="mt-3 pt-3 border-t border-slate-100">
                  <div class="flex items-center justify-between mb-2">
                    <div>
                      <span class="text-[10px] text-slate-400 block">A partir de</span>
                      <span class="font-extrabold text-sm text-slate-900">Kz ${p.precoBase.toLocaleString('pt-AO')}</span>
                    </div>
                    <span class="badge-orange">Lote B2B</span>
                  </div>
                  <div class="flex gap-2">
                    <button onclick="app.selectProduct('${p.id}')" class="flex-1 border border-slate-300 hover:border-orange-500 text-slate-700 text-xs font-bold py-2 rounded-lg transition">
                      Detalhes
                    </button>
                    <button onclick="app.addToCart('${p.id}', 10)" class="flex-1 btn-orange text-xs py-2 px-2">
                      <i data-lucide="shopping-cart" class="w-3.5 h-3.5"></i> Adicionar
                    </button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  },

  // ==========================================================================
  // MÓDULO 3: DETALHE DO PRODUTO & TIERS B2B (Imagem 4)
  // ==========================================================================
  renderProductDetail() {
    const prod = this.getProduct(this.state.selectedProductId) || this.db.produtos[0];
    const qty = this.state.selectedProductQty;
    const unitPrice = this.getTierPrice(prod, qty);
    const total = unitPrice * qty;

    return `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <!-- BREADCRUMB -->
        <div class="text-xs text-slate-500 mb-5">
          Início › Loja & Catálogo › ${prod.categoria} › <span class="text-slate-900 font-semibold">${prod.nome}</span>
        </div>

        <div class="grid lg:grid-cols-12 gap-8">
          <!-- IMAGEM & MINIATURAS -->
          <div class="lg:col-span-5">
            <div class="card-erp p-3 relative">
              <span class="absolute top-5 right-5 bg-slate-900/90 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full">
                ${prod.garantia}
              </span>
              <img src="${prod.imagem}" alt="${prod.nome}" class="w-full h-80 object-cover rounded-xl" />
            </div>
            <div class="grid grid-cols-4 gap-2 mt-3">
              ${[1, 2, 3, 4].map(i => `
                <img src="${prod.imagem}" class="h-16 w-full object-cover rounded-lg border-2 ${i === 1 ? 'border-orange-500' : 'border-slate-200'} cursor-pointer" />
              `).join('')}
            </div>
          </div>

          <!-- INFORMAÇÕES & COMPRA -->
          <div class="lg:col-span-7 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="badge-green">● Em Stock (${prod.stock} unidades disponíveis em Viana)</span>
              <span class="text-xs text-slate-400 font-semibold">SKU: ${prod.sku}</span>
            </div>

            <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900">${prod.nome}</h1>

            <div class="flex items-center gap-2 text-xs">
              <span class="font-bold text-amber-500">${prod.avaliacao} ★★★★★</span>
              <span class="text-slate-400">(${prod.numAvaliacoes} avaliações verificadas)</span>
            </div>

            <div class="py-2 border-y border-slate-200">
              <div class="text-3xl font-extrabold text-slate-900">Kz ${prod.precoBase.toLocaleString('pt-AO')}</div>
              <p class="text-xs text-slate-500">IVA incluído • Fatura Certificada AGT</p>
            </div>

            <!-- CAIXA DE DESCONTO POR QUANTIDADE (B2B) -->
            <div class="bg-orange-50/60 border border-orange-200 rounded-xl p-4 space-y-2">
              <div class="flex items-center justify-between">
                <span class="font-bold text-xs text-slate-900">Desconto por Quantidade (Compra em Lote):</span>
                <span class="badge-orange">B2B</span>
              </div>
              <div class="space-y-1.5 text-xs">
                ${prod.tiers.map((t, idx) => {
                  const active = qty >= t.min && qty <= t.max;
                  const rangeLabel = t.max >= 9999 ? `+${t.min} un` : `${t.min}–${t.max} un`;
                  return `
                    <div class="flex items-center justify-between py-1.5 px-2.5 rounded-lg ${active ? 'bg-orange-500 text-white font-bold shadow-sm' : 'text-slate-700'}">
                      <span>${rangeLabel}:</span>
                      <span>Kz ${t.preco.toLocaleString('pt-AO')}/un</span>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- SELETOR DE QUANTIDADE E AÇÕES -->
            <div class="flex flex-wrap items-center gap-3 pt-2">
              <div class="flex items-center border border-slate-300 rounded-lg bg-white overflow-hidden">
                <button onclick="app.setSelectedProductQty(${qty - 1})" class="px-3.5 py-2.5 text-slate-600 hover:bg-slate-100 font-bold">−</button>
                <span class="px-4 py-2.5 font-bold text-sm min-w-[48px] text-center">${qty}</span>
                <button onclick="app.setSelectedProductQty(${qty + 1})" class="px-3.5 py-2.5 text-slate-600 hover:bg-slate-100 font-bold">+</button>
              </div>

              <button onclick="app.addToCart('${prod.id}', ${qty})" class="btn-orange flex-1 py-3">
                <i data-lucide="shopping-cart" class="w-4 h-4"></i>
                Adicionar ao Carrinho • Kz ${total.toLocaleString('pt-AO')}
              </button>

              <button onclick="app.navigate('quote')" class="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-4 py-3 rounded-lg transition">
                Pedir Cotação B2B Personalizada
              </button>
            </div>

            <!-- CALCULADORA DE ENTREGA -->
            <div class="card-erp p-4">
              <p class="font-bold text-xs text-slate-900 mb-2">Calcular Entrega em Angola:</p>
              <div class="flex flex-wrap items-center gap-3 text-xs">
                <select class="input-erp w-auto">
                  <option>Luanda / Viana (Entrega 24h)</option>
                  <option>Benguela / Lobito (48h)</option>
                  <option>Huíla / Lubango (72h)</option>
                </select>
                <span class="text-emerald-600 font-semibold">→ Grátis para pedidos acima de Kz 500.000</span>
              </div>
            </div>
          </div>
        </div>

        <!-- TABELA DE ESPECIFICAÇÕES TÉCNICAS -->
        <div class="mt-10 card-erp p-6">
          <h3 class="font-extrabold text-base text-slate-900 mb-4">Especificações Técnicas</h3>
          <div class="grid sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
            ${Object.entries(prod.especificacoes).map(([k, v]) => `
              <div class="bg-slate-50 p-3 rounded-lg border border-slate-100">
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
  // MÓDULO 4: CHECKOUT AGT & MULTICAIXA EXPRESS (Imagem 3)
  // ==========================================================================
  renderCheckout() {
    const totals = this.calculateCartTotals(this.state.cart);
    const cd = this.state.checkoutData;

    return `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <!-- BARRA DE PROGRESSO DO CHECKOUT -->
        <div class="card-erp p-4 mb-6 flex flex-wrap items-center justify-between gap-4 text-xs font-bold">
          <span class="text-emerald-600 flex items-center gap-1">1. Carrinho ✓</span>
          <span class="text-slate-300">→</span>
          <span class="text-orange-500">2. Dados & Pagamento</span>
          <span class="text-slate-300">→</span>
          <span class="text-slate-400">3. Fatura AGT</span>
        </div>

        <div class="grid lg:grid-cols-12 gap-6">
          <!-- COLUNA ESQUERDA: FORMULÁRIOS -->
          <div class="lg:col-span-8 space-y-6">
            <!-- 1. DADOS DE FATURAÇÃO (CERTIFICAÇÃO AGT) -->
            <div class="card-erp p-5 space-y-4">
              <h2 class="font-extrabold text-base text-slate-900">1. Dados de Faturação (Certificação AGT)</h2>
              <div class="flex gap-2">
                <span class="bg-slate-900 text-white text-xs font-bold px-3 py-1 rounded-full">Empresa (B2B)</span>
                <span class="bg-slate-100 text-slate-600 text-xs font-bold px-3 py-1 rounded-full">Particular (B2C)</span>
              </div>

              <div class="grid sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label class="font-semibold text-slate-700 block mb-1">NIF / Contribuinte</label>
                  <input class="input-erp" value="${cd.nif}" oninput="app.state.checkoutData.nif=this.value" />
                </div>
                <div>
                  <label class="font-semibold text-slate-700 block mb-1">Razão Social / Nome</label>
                  <input class="input-erp" value="${cd.razaoSocial}" oninput="app.state.checkoutData.razaoSocial=this.value" />
                </div>
                <div>
                  <label class="font-semibold text-slate-700 block mb-1">Email para Fatura PDF</label>
                  <input class="input-erp" value="${cd.email}" oninput="app.state.checkoutData.email=this.value" />
                </div>
                <div>
                  <label class="font-semibold text-slate-700 block mb-1">Telefone / WhatsApp</label>
                  <input class="input-erp" value="${cd.telefone}" oninput="app.state.checkoutData.telefone=this.value" />
                </div>
              </div>
            </div>

            <!-- 2. MÉTODO DE ENTREGA -->
            <div class="card-erp p-5 space-y-3">
              <h2 class="font-extrabold text-base text-slate-900">2. Método de Entrega em Angola</h2>
              <label class="flex items-start gap-3 p-3 rounded-xl border-2 border-orange-500 bg-orange-50/40 cursor-pointer text-xs">
                <input type="radio" checked class="mt-1 accent-orange-500" />
                <div>
                  <div class="font-bold text-slate-900">Entrega Expressa em Luanda / Viana (24h–48h) — Grátis</div>
                  <div class="text-slate-500">Polo Industrial de Viana, Rua Principal, Lote 12</div>
                </div>
              </label>
              <label class="flex items-start gap-3 p-3 rounded-xl border border-slate-200 cursor-pointer text-xs">
                <input type="radio" class="mt-1 accent-orange-500" />
                <div class="font-bold text-slate-800">Levantamento no Armazém Central (Viana, Km 18)</div>
              </label>
              <label class="flex items-start gap-3 p-3 rounded-xl border border-slate-200 cursor-pointer text-xs">
                <input type="radio" class="mt-1 accent-orange-500" />
                <div class="font-bold text-slate-800">Envio Interprovincial (Benguela, Huíla, Cabinda, Huambo)</div>
              </label>
            </div>

            <!-- 3. MÉTODO DE PAGAMENTO -->
            <div class="card-erp p-5 space-y-3">
              <h2 class="font-extrabold text-base text-slate-900">3. Método de Pagamento</h2>

              <div class="p-4 rounded-xl border-2 border-orange-500 bg-orange-50/30 space-y-3">
                <div class="flex items-center justify-between">
                  <label class="flex items-center gap-2 text-xs font-bold text-slate-900">
                    <input type="radio" checked class="accent-orange-500" />
                    Multicaixa Express (Pagamento Imediato via Telemóvel)
                  </label>
                  <span class="text-[11px] font-extrabold text-orange-600 bg-white px-2 py-1 rounded border border-orange-200">MULTICAIXA EXPRESS</span>
                </div>
                <input class="input-erp" value="${cd.pagamentoTelefone}" oninput="app.state.checkoutData.pagamentoTelefone=this.value" placeholder="+244 9XX XXX XXX" />
                <p class="text-[11px] text-slate-500">Receberá a notificação de pagamento no seu telemóvel</p>
              </div>

              <label class="flex items-center gap-2 p-3 rounded-xl border border-slate-200 text-xs cursor-pointer">
                <input type="radio" class="accent-orange-500" />
                <span class="font-semibold text-slate-800">Referência Multicaixa (ATM / Internet Banking)</span>
              </label>
              <label class="flex items-center gap-2 p-3 rounded-xl border border-slate-200 text-xs cursor-pointer">
                <input type="radio" class="accent-orange-500" />
                <span class="font-semibold text-slate-800">Transferência Bancária (BAI / BFA / BIC)</span>
              </label>
            </div>
          </div>

          <!-- COLUNA DIREITA: RESUMO DA ENCOMENDA -->
          <div class="lg:col-span-4">
            <div class="card-erp p-5 sticky top-28 space-y-4">
              <h2 class="font-extrabold text-base text-slate-900 border-b pb-3">Resumo da Encomenda (${totals.itens.length} itens)</h2>

              <div class="space-y-3 max-h-72 overflow-y-auto pr-1">
                ${totals.itens.map(it => `
                  <div class="flex items-center gap-3 text-xs">
                    <img src="${it.imagem}" class="w-12 h-12 rounded-lg object-cover border" />
                    <div class="flex-1">
                      <p class="font-bold text-slate-900 leading-tight">${it.qty}x ${it.nome}</p>
                      <p class="text-[11px] text-emerald-600">Desc. Lote aplicado</p>
                    </div>
                    <span class="font-extrabold text-slate-900">Kz ${it.lineTotal.toLocaleString('pt-AO')}</span>
                  </div>
                `).join('')}
              </div>

              <div class="border-t pt-3 space-y-2 text-xs">
                <div class="flex justify-between">
                  <span class="text-slate-500">Subtotal:</span>
                  <span class="font-bold">Kz ${totals.totalGeral.toLocaleString('pt-AO')}</span>
                </div>
                <div class="flex justify-between text-emerald-600 font-semibold">
                  <span>Desconto B2B Lote:</span>
                  <span>- Kz ${totals.descontoB2B.toLocaleString('pt-AO')}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-slate-500">Entrega (Luanda/Viana):</span>
                  <span class="text-emerald-600 font-bold">Grátis</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-slate-500">IVA (14% incluído):</span>
                  <span class="font-bold">Kz ${totals.iva.toLocaleString('pt-AO')}</span>
                </div>
                <div class="flex justify-between text-lg font-extrabold text-slate-900 pt-2 border-t">
                  <span>Total a Pagar:</span>
                  <span>Kz ${totals.totalGeral.toLocaleString('pt-AO')}</span>
                </div>
              </div>

              <button onclick="app.confirmCheckoutOrder()" class="w-full btn-orange py-3.5 text-sm">
                <i data-lucide="lock" class="w-4 h-4"></i>
                Confirmar Pedido e Pagar • Kz ${totals.totalGeral.toLocaleString('pt-AO')}
              </button>

              <p class="text-[11px] text-center text-slate-400">
                Emissão automática de Fatura-Recibo certificada AGT e baixa imediata no ERP.
              </p>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  // ==========================================================================
  // MÓDULO 5: CONFIRMAÇÃO DE ENCOMENDA & FATURA AGT (Imagem 1)
  // ==========================================================================
  renderConfirmation() {
    const order = this.db.encomendas.find(o => o.id === this.state.lastOrderNumber) || this.db.encomendas[0];
    return `
      <div class="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <!-- BARRA DE ESTADO -->
        <div class="card-erp p-4 flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
          <span class="text-emerald-600">1. Carrinho ✓</span>
          <span class="text-slate-300">→</span>
          <span class="text-emerald-600">2. Dados & Pagamento ✓</span>
          <span class="text-slate-300">→</span>
          <span class="text-orange-500">3. Fatura AGT ✓</span>
          <span class="ml-auto flex items-center gap-3 text-slate-600">
            <span><i data-lucide="lock" class="w-3.5 h-3.5 inline"></i> Compra 100% Segura</span>
            <span>Suporte: +244 923 456 789</span>
          </span>
        </div>

        <!-- BANNER DE SUCESSO -->
        <div class="card-erp p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-l-4 border-emerald-500">
          <div class="flex items-start gap-4">
            <div class="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
              <i data-lucide="check-circle" class="w-7 h-7"></i>
            </div>
            <div>
              <h1 class="text-xl sm:text-2xl font-extrabold text-slate-900">Encomenda #${order.id} Confirmada e Paga!</h1>
              <p class="text-xs text-slate-600 mt-1">
                O pagamento via Multicaixa Express foi validado e a Fatura-Recibo certificada pela AGT já foi emitida e enviada para <strong>${order.email}</strong>.
              </p>
            </div>
          </div>
          <div class="flex flex-wrap gap-2">
            <button onclick="app.openInvoiceModal('${order.id}')" class="btn-orange text-xs">
              <i data-lucide="download" class="w-4 h-4"></i> Descarregar Fatura-Recibo AGT (PDF)
            </button>
            <button onclick="app.navigate('client')" class="border border-slate-300 hover:border-slate-500 text-slate-700 font-bold text-xs px-4 py-2.5 rounded-lg transition">
              Acompanhar na Área do Cliente →
            </button>
          </div>
        </div>

        <!-- GRELHA INFERIOR: FATURA + LOGÍSTICA/ERP -->
        <div class="grid lg:grid-cols-12 gap-6">
          <!-- FATURA DETALHADA -->
          <div class="lg:col-span-7 card-erp p-6 space-y-4">
            <div class="flex items-center justify-between border-b pb-3">
              <div>
                <h2 class="font-extrabold text-base text-slate-900">FATURA-RECIBO FR AGT2026/0894</h2>
                <p class="text-[11px] text-slate-400">Original • Processado por programa certificado n.º 412/AGT/2026</p>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-3 rounded-lg">
              <div>
                <p class="font-bold text-slate-900">${this.db.empresa.nome}</p>
                <p class="text-slate-500">NIF: ${this.db.empresa.nif}</p>
                <p class="text-slate-500">Polo Industrial de Viana, Luanda, Angola</p>
              </div>
              <div class="text-right">
                <p class="font-bold text-slate-900">${order.cliente}</p>
                <p class="text-slate-500">NIF: ${order.nif}</p>
                <p class="text-slate-500">Luanda, Angola</p>
              </div>
            </div>

            <table class="w-full text-xs">
              <thead>
                <tr class="border-b text-slate-400 text-left">
                  <th class="py-2">Descrição</th>
                  <th class="py-2 text-right">Valor Unitário</th>
                  <th class="py-2 text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                ${(order.itens || []).map(it => `
                  <tr class="border-b border-slate-100">
                    <td class="py-2.5 font-medium text-slate-900">${it.descricao}</td>
                    <td class="py-2.5 text-right">Kz ${it.precoUnit.toLocaleString('pt-AO')}</td>
                    <td class="py-2.5 text-right font-semibold">Kz ${it.total.toLocaleString('pt-AO')}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>

            <div class="flex flex-col sm:flex-row items-start sm:items-end justify-between pt-2 gap-4">
              <div class="text-xs space-y-1">
                <p>Base Tributável: <strong>Kz ${order.subtotal.toLocaleString('pt-AO')}</strong></p>
                <p>IVA (14%): <strong>Kz ${order.iva.toLocaleString('pt-AO')}</strong></p>
                <p class="text-base font-extrabold text-slate-900 pt-1">Total Pago: Kz ${order.total.toLocaleString('pt-AO')}</p>
              </div>
              <div class="text-right">
                <div class="w-20 h-20 bg-slate-900 text-white flex items-center justify-center rounded-lg ml-auto font-mono text-[10px]">
                  QR AGT
                </div>
                <p class="text-[10px] text-slate-400 mt-1">Processado por programa certificado AGT • ${order.hashCertificacao}</p>
              </div>
            </div>
          </div>

          <!-- PAINÉIS LATERAIS: LOGÍSTICA & SINCRONIZAÇÃO ERP -->
          <div class="lg:col-span-5 space-y-5">
            <div class="card-erp p-5 space-y-3">
              <h3 class="font-extrabold text-sm text-slate-900">Previsão de Entrega & Logística</h3>
              <span class="badge-orange">● Ordem de Separação Enviada ao Armazém (Viana)</span>
              <div class="text-xs space-y-2 pt-1">
                <div>
                  <span class="text-slate-400 block">Endereço de Entrega</span>
                  <p class="font-bold text-slate-900">${order.endereco}</p>
                </div>
                <div>
                  <span class="text-slate-400 block">Entrega Estimada</span>
                  <p class="font-bold text-slate-900 flex items-center gap-1">
                    <i data-lucide="truck" class="w-4 h-4 text-orange-500"></i> ${order.dataEntrega}
                  </p>
                </div>
              </div>
            </div>

            <div class="card-erp p-5 space-y-2.5">
              <h3 class="font-extrabold text-sm text-slate-900">Sincronização ERP Concluída</h3>
              <p class="text-xs font-bold text-emerald-600 flex items-center gap-1.5">
                <i data-lucide="check-circle-2" class="w-4 h-4"></i> Sistema ERP Integrado em Tempo Real
              </p>
              <ul class="text-xs text-slate-600 space-y-1.5 pt-1">
                <li>✓ Stock atualizado em tempo real (unidades reservadas)</li>
                <li>✓ Lançamento contabilístico registado no ERP</li>
                <li>✓ Notificação enviada por WhatsApp e Email</li>
              </ul>
              <div class="pt-2">
                <span class="bg-slate-100 text-slate-700 text-[11px] font-bold px-3 py-1.5 rounded-lg inline-block">
                  Sincronizado via ERP • D.PEDRO SOLUÇÕES
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  // ==========================================================================
  // MÓDULO 6: ÁREA DO CLIENTE — MINHAS ENCOMENDAS E FATURAS (Imagem 2)
  // ==========================================================================
  renderClientArea() {
    return `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid lg:grid-cols-12 gap-6">
        <!-- BARRA LATERAL DO CLIENTE -->
        <aside class="lg:col-span-3 space-y-4">
          <div class="card-erp p-4 space-y-3">
            <div>
              <h3 class="font-extrabold text-sm text-slate-900">Angola Construções & Energia, Lda.</h3>
              <span class="badge-green mt-1">Conta Corporativa B2B Verificada</span>
            </div>
            <nav class="space-y-1 text-xs font-semibold">
              <div class="bg-orange-50 text-orange-600 px-3 py-2.5 rounded-lg flex items-center gap-2">
                <i data-lucide="package" class="w-4 h-4"></i> Minhas Encomendas
              </div>
              <div class="text-slate-600 hover:bg-slate-50 px-3 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer" onclick="app.openInvoiceModal('DPS-2026-0894')">
                <i data-lucide="file-text" class="w-4 h-4"></i> Faturas & Recibos AGT
              </div>
              <div class="text-slate-600 hover:bg-slate-50 px-3 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer" onclick="app.navigate('quote')">
                <i data-lucide="quote" class="w-4 h-4"></i> Cotações B2B (2 ativas)
              </div>
              <div class="text-slate-600 hover:bg-slate-50 px-3 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer">
                <i data-lucide="map-pin" class="w-4 h-4"></i> Endereços de Entrega
              </div>
              <div class="text-slate-600 hover:bg-slate-50 px-3 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer">
                <i data-lucide="building" class="w-4 h-4"></i> Dados da Empresa & NIF
              </div>
            </nav>
          </div>
        </aside>

        <!-- CONTEÚDO PRINCIPAL -->
        <div class="lg:col-span-9 space-y-6">
          <div>
            <h1 class="text-2xl font-extrabold text-slate-900">Minhas Encomendas e Faturas</h1>
            <p class="text-xs text-slate-500">Acompanhe o estado das suas entregas e descarregue faturas certificadas AGT sincronizadas com o ERP.</p>
          </div>

          <!-- CARTOES DE KPI -->
          <div class="grid sm:grid-cols-3 gap-4">
            <div class="card-erp p-4 flex items-center justify-between">
              <div>
                <span class="text-xs text-slate-500">Encomendas em Curso</span>
                <div class="text-2xl font-extrabold text-slate-900">1</div>
                <span class="text-[11px] text-slate-400">Em Rota — Viana</span>
              </div>
              <i data-lucide="truck" class="w-8 h-8 text-slate-300"></i>
            </div>
            <div class="card-erp p-4 flex items-center justify-between">
              <div>
                <span class="text-xs text-slate-500">Total Comprado (2026)</span>
                <div class="text-2xl font-extrabold text-slate-900">Kz 8.450.000</div>
                <span class="text-[11px] text-slate-400">6 pedidos faturados</span>
              </div>
              <i data-lucide="wallet" class="w-8 h-8 text-slate-300"></i>
            </div>
            <div class="card-erp p-4 flex items-center justify-between">
              <div>
                <span class="text-xs text-slate-500">Faturas Disponíveis</span>
                <div class="text-2xl font-extrabold text-slate-900">6</div>
                <span class="text-[11px] text-slate-400">Documentos AGT</span>
              </div>
              <i data-lucide="file-check" class="w-8 h-8 text-slate-300"></i>
            </div>
          </div>

          <!-- ENCOMENDA EM DESTAQUE COM TIMELINE -->
          <div class="card-highlight p-5 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 class="font-extrabold text-base text-slate-900">Encomenda #DPS-2026-0894</h3>
                <p class="text-xs text-slate-500">17 Dez 2026 • Pago via Multicaixa Express</p>
              </div>
              <span class="text-lg font-extrabold text-slate-900">Kz 2.080.000</span>
            </div>

            <!-- BARRA DE PROGRESSO DA ENTREGA -->
            <div class="grid grid-cols-4 gap-2 text-center text-[11px] font-semibold pt-2">
              <div class="space-y-1">
                <div class="w-6 h-6 rounded-full bg-emerald-500 text-white mx-auto flex items-center justify-center">✓</div>
                <div class="text-emerald-600">Pedido Confirmado</div>
              </div>
              <div class="space-y-1">
                <div class="w-6 h-6 rounded-full bg-emerald-500 text-white mx-auto flex items-center justify-center">✓</div>
                <div class="text-emerald-600">Fatura AGT Emitida</div>
              </div>
              <div class="space-y-1">
                <div class="w-6 h-6 rounded-full bg-orange-500 text-white mx-auto flex items-center justify-center">●</div>
                <div class="text-orange-600">Em Transporte (Viana → Luanda)</div>
              </div>
              <div class="space-y-1">
                <div class="w-6 h-6 rounded-full bg-slate-200 text-slate-500 mx-auto flex items-center justify-center">4</div>
                <div class="text-slate-400">Entregue</div>
              </div>
            </div>

            <div class="border-t pt-3 flex flex-wrap items-center justify-between gap-3 text-xs">
              <span class="text-slate-600 font-medium">
                Artigos: 10x Painel Solar 550W, 1x Secretária Executiva 140cm, 1x Viga HEB 200 (12m)
              </span>
              <div class="flex gap-2">
                <button onclick="app.openInvoiceModal('DPS-2026-0894')" class="btn-orange text-xs py-2 px-3">
                  <i data-lucide="download" class="w-3.5 h-3.5"></i> Descarregar Fatura AGT (PDF)
                </button>
                <button onclick="app.navigate('confirmation')" class="border border-slate-300 px-3 py-2 rounded-lg font-bold text-slate-700 hover:bg-slate-50">
                  Ver Detalhes
                </button>
              </div>
            </div>
          </div>

          <!-- HISTÓRICO DE ENCOMENDAS -->
          <div class="card-erp p-5">
            <h3 class="font-extrabold text-base text-slate-900 mb-3">Histórico de Encomendas</h3>
            <div class="overflow-x-auto">
              <table class="w-full text-xs">
                <thead>
                  <tr class="border-b text-left text-slate-400">
                    <th class="py-2">Nº Pedido</th>
                    <th class="py-2">Data</th>
                    <th class="py-2">Artigos</th>
                    <th class="py-2 text-right">Total</th>
                    <th class="py-2">Estado</th>
                    <th class="py-2 text-right">Documentos / Ações</th>
                  </tr>
                </thead>
                <tbody>
                  ${this.db.encomendas.map(ord => `
                    <tr class="border-b border-slate-100">
                      <td class="py-3 font-bold text-slate-900">#${ord.id}</td>
                      <td class="py-3 text-slate-500">${ord.data}</td>
                      <td class="py-3 text-slate-600">${ord.itensResumo || '10x Painel Solar 550W, 1x Secretária, 1x Viga HEB 200'}</td>
                      <td class="py-3 text-right font-bold">Kz ${ord.total.toLocaleString('pt-AO')}</td>
                      <td class="py-3">
                        <span class="${ord.etapaActual === 4 ? 'badge-green' : 'badge-orange'}">● ${ord.estado}</span>
                      </td>
                      <td class="py-3 text-right space-x-1.5">
                        <button onclick="app.openInvoiceModal('${ord.id}')" class="border border-slate-300 px-2.5 py-1 rounded text-[11px] font-bold hover:bg-slate-50">
                          PDF Fatura AGT
                        </button>
                        <button onclick="app.navigate('catalog')" class="border border-slate-300 px-2.5 py-1 rounded text-[11px] font-bold hover:bg-slate-50">
                          Repetir Pedido
                        </button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  // ==========================================================================
  // MÓDULO 7: PEDIR COTAÇÃO B2B (Imagem 10)
  // ==========================================================================
  renderQuoteB2B() {
    return `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 class="text-2xl font-extrabold text-slate-900">Pedir Cotação B2B</h1>
            <p class="text-xs text-slate-500">Revise os produtos e preencha os dados da sua empresa para envio direto ao ERP</p>
          </div>
          <span class="badge-green">● Sincronização Direta ERP em Tempo Real</span>
        </div>

        <div class="grid lg:grid-cols-12 gap-6">
          <!-- LISTA DE ITENS SELECIONADOS -->
          <div class="lg:col-span-7 card-erp p-5 space-y-4">
            <h2 class="font-extrabold text-base text-slate-900">Itens Selecionados para Cotação (${this.state.quoteItems.length} produtos)</h2>

            <div class="space-y-4">
              ${this.state.quoteItems.map(qi => {
                const p = this.getProduct(qi.id);
                return `
                  <div class="p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                    <div class="flex items-center gap-3">
                      <img src="${p.imagem}" class="w-16 h-16 rounded-lg object-cover border shrink-0" />
                      <div>
                        <h3 class="font-bold text-sm text-slate-900">${p.nome}</h3>
                        <p class="text-[11px] text-slate-400">SKU: ${p.sku} • ${p.garantia}</p>
                        <span class="badge-green mt-1">● Disponível para Entrega</span>
                        <p class="text-xs text-slate-600 mt-2">Notas: ${qi.note}</p>
                      </div>
                    </div>
                    <div class="flex sm:flex-col items-end gap-2 shrink-0">
                      <div class="flex items-center border rounded-lg overflow-hidden">
                        <button onclick="app.updateQuoteQty('${p.id}', -1)" class="px-2.5 py-1 bg-slate-50 hover:bg-slate-200 font-bold">−</button>
                        <span class="px-3 py-1 font-bold text-xs">${qi.qty} un</span>
                        <button onclick="app.updateQuoteQty('${p.id}', 1)" class="px-2.5 py-1 bg-slate-50 hover:bg-slate-200 font-bold">+</button>
                      </div>
                      <span class="text-xs font-bold text-slate-900">Preço: Sob Consulta</span>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>

            <button onclick="app.navigate('catalog')" class="border border-slate-300 hover:border-orange-500 text-xs font-bold px-4 py-2.5 rounded-lg">
              + Adicionar mais produtos do Catálogo
            </button>
          </div>

          <!-- DADOS DA EMPRESA E RESUMO -->
          <div class="lg:col-span-5 space-y-5">
            <div class="card-erp p-5 space-y-3">
              <h3 class="font-extrabold text-sm text-slate-900">Dados da Empresa & Entrega</h3>
              <div class="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label class="text-slate-500 block mb-1">NIF / Contribuinte</label>
                  <input class="input-erp" value="5401123456" />
                </div>
                <div>
                  <label class="text-slate-500 block mb-1">Nome da Empresa</label>
                  <input class="input-erp" value="Angola Construções & Energia" />
                </div>
                <div>
                  <label class="text-slate-500 block mb-1">Contacto Responsável</label>
                  <input class="input-erp" value="Eng. Pedro Manuel • +244 923 456" />
                </div>
                <div>
                  <label class="text-slate-500 block mb-1">Email Corporativo</label>
                  <input class="input-erp" value="compras@angolaconstrucoes.ao" />
                </div>
              </div>
              <div class="text-xs">
                <label class="text-slate-500 block mb-1">Local de Entrega (Angola)</label>
                <select class="input-erp">
                  <option>Luanda, Viana - Parque Industrial Polo Industrial de Viana</option>
                  <option>Benguela / Lobito</option>
                  <option>Huíla / Lubango</option>
                </select>
              </div>
              <div class="text-xs">
                <label class="text-slate-500 block mb-1">Prazo Desejado</label>
                <select class="input-erp">
                  <option>Urgente (Até 7 dias)</option>
                  <option>15 dias</option>
                  <option>30 dias</option>
                </select>
              </div>
            </div>

            <div class="card-erp p-5 border-2 border-orange-500 space-y-3">
              <h3 class="font-extrabold text-sm text-slate-900">Resumo do Pedido</h3>
              <div class="text-xs space-y-1.5">
                <div class="flex justify-between"><span class="text-slate-500">Total de Itens:</span><span class="font-bold">${this.state.quoteItems.length} tipos de produtos</span></div>
                <div class="flex justify-between"><span class="text-slate-500">Volume Estimado:</span><span class="font-bold">~24.5 Toneladas / Carga Fracionada</span></div>
                <div class="flex justify-between"><span class="text-slate-500">Destino:</span><span class="font-bold">Luanda, Angola (Entrega B2B)</span></div>
              </div>
              <button onclick="app.showToast('Pedido de Cotação B2B enviado ao ERP com sucesso! Resposta em 24–48h.', 'success'); app.navigate('admin');" class="w-full btn-orange py-3 text-xs">
                <i data-lucide="send" class="w-4 h-4"></i> Enviar Pedido de Cotação para o ERP
              </button>
              <p class="text-[11px] text-slate-400 text-center">Envio instantâneo ao ERP. Resposta técnica e proposta comercial em 24–48h.</p>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  // ==========================================================================
  // MÓDULO 8: SOBRE NÓS (Imagem 11)
  // ==========================================================================
  renderAbout() {
    return `
      <div class="space-y-10 pb-10">
        <section class="hero-navy py-12 px-4 sm:px-6">
          <div class="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 items-center relative z-10">
            <div class="lg:col-span-7 space-y-4">
              <span class="badge-orange">SOBRE NÓS • D.PEDRO SOLUÇÕES</span>
              <h1 class="text-3xl sm:text-4xl font-extrabold">Excelência em Siderurgia, Mobiliário e Energia Solar</h1>
              <p class="text-slate-300 text-xs sm:text-sm leading-relaxed">
                A D.PEDRO SOLUÇÕES — Comércio e Prestação de Serviços, Lda. é uma referência no mercado angolano, oferecendo soluções integradas de engenharia, fornecimento de aço estrutural, mobiliário corporativo de alta performance e projetos de energia solar fotovoltaica. Linhas tecnológicas, logística robusta e compromisso com o desenvolvimento industrial de Angola.
              </p>
              <p class="text-[11px] text-slate-400">Sede em Luanda • Atendimento Nacional • Certificação B2B</p>
              <button onclick="app.navigate('catalog')" class="btn-orange text-xs">Conhecer as Nossas Soluções →</button>
            </div>
            <div class="lg:col-span-5">
              <img src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80" class="rounded-2xl h-60 w-full object-cover border border-white/10 shadow-xl" />
            </div>
          </div>
        </section>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <!-- ESTATÍSTICAS -->
          <div class="grid sm:grid-cols-4 gap-4 text-center">
            <div class="card-erp p-5">
              <div class="text-2xl font-extrabold text-orange-500">+500</div>
              <div class="font-bold text-xs text-slate-900 mt-1">Clientes Corporativos</div>
              <div class="text-[11px] text-slate-400">Grandes obras e empresas em Angola</div>
            </div>
            <div class="card-erp p-5">
              <div class="text-2xl font-extrabold text-orange-500">100%</div>
              <div class="font-bold text-xs text-slate-900 mt-1">Entrega em Toda Angola</div>
              <div class="text-[11px] text-slate-400">Logística própria a partir de Luanda</div>
            </div>
            <div class="card-erp p-5">
              <div class="text-2xl font-extrabold text-orange-500">Real-Time</div>
              <div class="font-bold text-xs text-slate-900 mt-1">Integração ERP Dinâmica</div>
              <div class="text-[11px] text-slate-400">Stock e cotações sincronizados</div>
            </div>
            <div class="card-erp p-5">
              <div class="text-2xl font-extrabold text-orange-500">ISO 9001</div>
              <div class="font-bold text-xs text-slate-900 mt-1">Certificação de Qualidade</div>
              <div class="text-[11px] text-slate-400">Normas internacionais de engenharia</div>
            </div>
          </div>

          <!-- FUNDAMENTOS -->
          <div>
            <h2 class="text-center text-xl font-extrabold text-slate-900 mb-5">Os Nossos Fundamentos</h2>
            <div class="grid md:grid-cols-3 gap-5">
              <div class="card-erp p-5 space-y-2">
                <div class="w-10 h-10 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center"><i data-lucide="target" class="w-5 h-5"></i></div>
                <h3 class="font-extrabold text-sm text-slate-900">Missão</h3>
                <p class="text-xs text-slate-500">Fornecer soluções industriais e corporativas de excelência em aço, mobiliário e energia renovável, impulsionando a produtividade e sustentabilidade.</p>
              </div>
              <div class="card-erp p-5 space-y-2">
                <div class="w-10 h-10 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center"><i data-lucide="eye" class="w-5 h-5"></i></div>
                <h3 class="font-extrabold text-sm text-slate-900">Visão</h3>
                <p class="text-xs text-slate-500">Ser a plataforma líder e mais confiável em fornecimento B2B e engenharia integrada no mercado nacional.</p>
              </div>
              <div class="card-erp p-5 space-y-2">
                <div class="w-10 h-10 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center"><i data-lucide="shield-check" class="w-5 h-5"></i></div>
                <h3 class="font-extrabold text-sm text-slate-900">Valores</h3>
                <p class="text-xs text-slate-500">Segurança e Rigor Técnico • Inovação e Sustentabilidade • Foco no Cliente • Compromisso com o Progresso Local.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  // ==========================================================================
  // MÓDULO 9: CONTACTO (Imagem 12)
  // ==========================================================================
  renderContact() {
    return `
      <div class="hero-navy py-10 px-4 text-center">
        <span class="badge-orange mb-2">CONTACTOS • D.PEDRO SOLUÇÕES</span>
        <h1 class="text-2xl sm:text-3xl font-extrabold mt-2">Entre em Contacto Connosco</h1>
        <p class="text-slate-300 text-xs mt-1">Suporte técnico, cotações B2B e atendimento especializado para projetos e indústrias em Angola.</p>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid lg:grid-cols-12 gap-6">
        <!-- FORMULÁRIO -->
        <div class="lg:col-span-6 card-erp p-6 space-y-4">
          <div>
            <h2 class="font-extrabold text-lg text-slate-900">Envie-nos uma Mensagem</h2>
            <p class="text-xs text-slate-500">Preencha o formulário e a nossa equipa técnica entrará em contacto.</p>
          </div>

          <div class="grid sm:grid-cols-2 gap-3 text-xs">
            <div class="sm:col-span-2">
              <label class="font-semibold text-slate-700 block mb-1">Nome Completo</label>
              <input class="input-erp" placeholder="Ex: Eng. Pedro Manuel" />
            </div>
            <div>
              <label class="font-semibold text-slate-700 block mb-1">Empresa / NIF</label>
              <input class="input-erp" placeholder="Ex: Angola Construções, Lda. / 5401123456" />
            </div>
            <div>
              <label class="font-semibold text-slate-700 block mb-1">Email Corporativo</label>
              <input class="input-erp" placeholder="Ex: compras@empresa.ao" />
            </div>
            <div>
              <label class="font-semibold text-slate-700 block mb-1">Telefone / WhatsApp (+244)</label>
              <input class="input-erp" value="+244 923 456 789" />
            </div>
            <div>
              <label class="font-semibold text-slate-700 block mb-1">Assunto</label>
              <select class="input-erp">
                <option>Pedido de Cotação / Proposta Comercial</option>
                <option>Suporte Técnico</option>
                <option>Siderurgia</option>
                <option>Mobiliário</option>
                <option>Energia Solar</option>
              </select>
            </div>
            <div class="sm:col-span-2">
              <label class="font-semibold text-slate-700 block mb-1">Mensagem / Detalhes do Projeto</label>
              <textarea rows="3" class="input-erp" placeholder="Descreva as necessidades do seu projeto, quantidades ou especificações técnicas..."></textarea>
            </div>
          </div>

          <button onclick="app.showToast('Mensagem enviada diretamente ao ERP/CRM com sucesso!', 'success');" class="w-full btn-orange py-3">
            <i data-lucide="send" class="w-4 h-4"></i> Enviar Mensagem
          </button>
        </div>

        <!-- DADOS DA SEDE E MAPA -->
        <div class="lg:col-span-6 space-y-4">
          <div class="card-erp p-5 space-y-1 text-xs">
            <span class="badge-orange mb-1">Armazém Central & Logística • Luanda</span>
            <h3 class="font-extrabold text-sm text-slate-900">Sede & Centro de Distribuição</h3>
            <p class="font-bold text-slate-700">Polo Industrial de Viana</p>
            <p class="text-slate-500">Estrada Nacional 230, Km 18, Luanda, Angola</p>
          </div>

          <div class="card-erp p-5 text-xs space-y-2">
            <h3 class="font-extrabold text-sm text-slate-900">Contactos Diretos</h3>
            <p><strong>Geral & Comercial:</strong> +244 923 456 789 / +244 912 345 678</p>
            <p><strong>Apoio Técnico B2B:</strong> +244 222 789 012</p>
            <p><strong>Email:</strong> comercial@dpedrosolucoes.pl</p>
          </div>

          <div class="card-erp p-5 text-xs space-y-1">
            <div class="flex items-center justify-between">
              <h3 class="font-extrabold text-sm text-slate-900">Horário de Atendimento</h3>
              <span class="badge-green">● Aberto agora</span>
            </div>
            <p class="text-slate-600">Segunda a Sexta: 08:00 – 17:00 | Sábado: 08:00 – 12:00</p>
          </div>
        </div>
      </div>
    `;
  },

  // ==========================================================================
  // MÓDULO 10: PAINEL ADMINISTRATIVO ERP (Imagem 13)
  // ==========================================================================
  renderAdminERP() {
    return `
      <div class="min-h-screen grid lg:grid-cols-12 bg-slate-100">
        <!-- SIDEBAR ESCURA DO ERP -->
        <aside class="lg:col-span-2 bg-[#0F172A] text-white p-4 flex flex-col justify-between">
          <div class="space-y-6">
            <div class="flex items-center gap-2">
              <div class="w-9 h-9 rounded-lg bg-orange-500 flex items-center justify-center font-extrabold text-slate-900">DP</div>
              <div>
                <div class="font-extrabold text-sm leading-none">D.PEDRO</div>
                <div class="text-[10px] text-orange-400 font-bold">SISTEMA ERP • GESTÃO</div>
              </div>
            </div>

            <div class="bg-slate-800/70 p-3 rounded-xl text-xs">
              <div class="font-bold">Olá, Eng. Pedro Manuel</div>
              <div class="text-[11px] text-slate-400">Administrador Geral</div>
            </div>

            <nav class="space-y-1 text-xs font-semibold">
              <div class="bg-orange-500 text-white px-3 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer">
                <i data-lucide="layout-dashboard" class="w-4 h-4"></i> Dashboard
              </div>
              <div class="text-slate-300 hover:bg-slate-800 px-3 py-2.5 rounded-lg flex items-center justify-between cursor-pointer" onclick="app.navigate('catalog')">
                <span class="flex items-center gap-2"><i data-lucide="box" class="w-4 h-4"></i> Catálogo & Stock</span>
                <span class="text-[10px] text-slate-400">1.248</span>
              </div>
              <div class="text-slate-300 hover:bg-slate-800 px-3 py-2.5 rounded-lg flex items-center justify-between cursor-pointer">
                <span class="flex items-center gap-2"><i data-lucide="file-spreadsheet" class="w-4 h-4"></i> Pedidos de Cotação</span>
                <span class="bg-orange-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">5</span>
              </div>
              <div class="text-slate-300 hover:bg-slate-800 px-3 py-2.5 rounded-lg flex items-center justify-between cursor-pointer">
                <span class="flex items-center gap-2"><i data-lucide="mail" class="w-4 h-4"></i> Mensagens / CRM</span>
                <span class="bg-orange-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">3</span>
              </div>
              <div class="text-slate-300 hover:bg-slate-800 px-3 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer" onclick="app.navigate('client')">
                <i data-lucide="users" class="w-4 h-4"></i> Clientes B2B
              </div>
              <div class="text-slate-300 hover:bg-slate-800 px-3 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer">
                <i data-lucide="bar-chart-3" class="w-4 h-4"></i> Relatórios & Vendas
              </div>
            </nav>
          </div>

          <div class="text-[11px] text-slate-400 border-t border-slate-800 pt-3 space-y-1">
            <div class="text-emerald-400 font-bold">● Sincronização ERP: Ativa</div>
            <div>Versão v2.4.1</div>
          </div>
        </aside>

        <!-- CONTEÚDO DO DASHBOARD ERP -->
        <main class="lg:col-span-10 p-6 space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200">
            <div>
              <h1 class="font-extrabold text-lg text-slate-900">Painel Administrativo ERP — Gestão Integrada</h1>
              <div class="flex items-center gap-2 mt-1 text-xs">
                <span class="text-slate-400">Admin › Dashboard Geral</span>
                <span class="badge-green">● Sincronizado com o Website em Tempo Real</span>
              </div>
            </div>
            <button onclick="app.showToast('Novo produto adicionado ao catálogo ERP.', 'success')" class="btn-orange text-xs">
              + Novo Produto
            </button>
          </div>

          <!-- 4 CARDS DE TOPO -->
          <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div class="card-erp p-4 flex items-center justify-between">
              <div>
                <span class="text-xs text-slate-500">Total de Produtos</span>
                <div class="text-2xl font-extrabold text-slate-900">1.248</div>
                <span class="text-[11px] text-slate-400">+12 adicionados este mês</span>
              </div>
              <i data-lucide="package" class="w-7 h-7 text-slate-300"></i>
            </div>
            <div class="card-erp p-4 flex items-center justify-between">
              <div>
                <span class="text-xs text-slate-500">Cotações Pendentes</span>
                <div class="text-2xl font-extrabold text-slate-900">5</div>
                <span class="text-[11px] text-orange-500 font-semibold">Aguardam resposta técnica</span>
              </div>
              <i data-lucide="file-clock" class="w-7 h-7 text-orange-300"></i>
            </div>
            <div class="card-erp p-4 flex items-center justify-between">
              <div>
                <span class="text-xs text-slate-500">Mensagens Não Lidas</span>
                <div class="text-2xl font-extrabold text-slate-900">3</div>
                <span class="text-[11px] text-slate-400">Leads do formulário</span>
              </div>
              <i data-lucide="message-square" class="w-7 h-7 text-slate-300"></i>
            </div>
            <div class="card-erp p-4 flex items-center justify-between">
              <div>
                <span class="text-xs text-slate-500">Sincronização Website</span>
                <div class="text-lg font-extrabold text-emerald-600">Ativa</div>
                <span class="text-[11px] text-slate-400">Último sync: Há 2 min via API</span>
              </div>
              <i data-lucide="refresh-cw" class="w-7 h-7 text-emerald-300"></i>
            </div>
          </div>

          <!-- GRELHA CENTRAL: TABELA DE COTAÇÕES + MENSAGENS/ALERTAS -->
          <div class="grid lg:grid-cols-12 gap-6">
            <!-- TABELA DE COTAÇÕES RECENTES B2B -->
            <div class="lg:col-span-8 card-erp p-5 space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h2 class="font-extrabold text-base text-slate-900">Cotações Recentes B2B</h2>
                <div class="flex gap-2 text-xs">
                  <span class="text-orange-600 font-bold border-b-2 border-orange-500 pb-1">Pendentes (5)</span>
                  <span class="text-slate-400 pb-1">Em Análise (3)</span>
                  <span class="text-slate-400 pb-1">Respondidas</span>
                </div>
              </div>

              <div class="overflow-x-auto">
                <table class="w-full text-xs">
                  <thead>
                    <tr class="border-b text-left text-slate-400">
                      <th class="py-2">Cliente / Empresa</th>
                      <th class="py-2">NIF</th>
                      <th class="py-2">Itens Solicitados</th>
                      <th class="py-2">Valor Est.</th>
                      <th class="py-2">Estado</th>
                      <th class="py-2 text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${this.db.cotacoesERP.map(cot => `
                      <tr class="border-b border-slate-100">
                        <td class="py-3 font-bold text-slate-900">${cot.cliente}</td>
                        <td class="py-3 text-slate-500">${cot.nif}</td>
                        <td class="py-3 text-slate-600">${cot.itens}</td>
                        <td class="py-3 font-semibold">${cot.valorEstimado}</td>
                        <td class="py-3">
                          <span class="${cot.estado === 'Pendente' ? 'badge-orange' : 'badge-green'}">${cot.estado}</span>
                        </td>
                        <td class="py-3 text-right">
                          ${cot.estado === 'Pendente'
                            ? `<button onclick="app.showToast('Proposta comercial gerada para ${cot.cliente}!', 'success')" class="border border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white px-2.5 py-1 rounded font-bold text-[11px] transition">Gerar Proposta</button>`
                            : `<button onclick="app.openInvoiceModal('DPS-2026-0894')" class="text-slate-600 font-bold hover:underline text-[11px]">Ver Proposta #2401</button>`
                          }
                        </td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <!-- COLUNA LATERAL: MENSAGENS CRM & ALERTAS DE STOCK -->
            <div class="lg:col-span-4 space-y-5">
              <div class="card-erp p-5 space-y-3">
                <h3 class="font-extrabold text-sm text-slate-900">Mensagens & Leads do Site</h3>
                <div class="space-y-3">
                  ${this.db.mensagensCRM.map(m => `
                    <div class="border-b border-slate-100 pb-2.5 text-xs">
                      <div class="flex items-center justify-between">
                        <span class="font-bold text-slate-900">${m.remetente}</span>
                        <span class="badge-orange">Nova</span>
                      </div>
                      <p class="text-slate-600 mt-0.5">${m.assunto}</p>
                      <span class="text-[10px] text-slate-400">${m.hora}</span>
                    </div>
                  `).join('')}
                </div>
                <button onclick="app.navigate('contact')" class="text-xs font-bold text-orange-600 hover:underline">Ir para CRM / Mensagens (3) →</button>
              </div>

              <div class="card-erp p-5 space-y-2.5 border-l-4 border-red-500">
                <h3 class="font-extrabold text-sm text-slate-900">Alertas de Stock & ERP</h3>
                <p class="text-xs text-amber-700 bg-amber-50 p-2 rounded-lg">
                  ⚠️ Viga HEB 200 • Stock mínimo atingido (18 un)
                </p>
                <p class="text-xs text-slate-600 bg-slate-50 p-2 rounded-lg">
                  ℹ️ Inversor Solar 50kW • 4 unidades reservadas
                </p>
                <button onclick="app.navigate('catalog')" class="text-xs font-bold text-orange-600 hover:underline">Gerir Inventário no ERP →</button>
              </div>
            </div>
          </div>
        </main>
      </div>
    `;
  }
};

// Inicialização da aplicação
document.addEventListener('DOMContentLoaded', () => {
  app.updateHeaderCartBadge();
  app.navigate('home');
});
