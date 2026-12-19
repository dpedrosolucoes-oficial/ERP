# Auditoria técnica — Repositório ERP legado

**Data:** 19/12/2026  
**Branch:** `docs/auditoria-tecnica-2026-12`  
**Estado:** inventário estrutural inicial; revisão funcional integral ainda pendente.

## 1. Papel observado

Este repositório contém uma aplicação/catálogo legado da D.PEDRO SOLUÇÕES, com três ficheiros principais: `APP.js`, `Index` e `Stily.css`, além do README. O `APP.js` tem aproximadamente 851 KB, pelo que qualquer alteração deve ser incremental e precedida de leitura e testes específicos.

## 2. Ficheiros

- `Index`: documento HTML principal, interface e pontos de navegação.
- `APP.js`: lógica principal da aplicação, navegação e módulos.
- `Stily.css`: estilos e apresentação.
- `README.md`: descrição e regras de catálogo/importação.

## 3. Funcionalidades e conteúdos referidos

O README descreve catálogo de produtos e serviços, referências de fornecedores e regras para importação de catálogos. O HTML principal contém navegação para áreas de catálogo, produto B2B, serviços, parceiros, localização, cotação, checkout, área de cliente e painel ERP.

Estes elementos comprovam a presença de interface e lógica no repositório, não a integração operacional de pagamentos, faturação, autenticação, inventário ou serviços externos.

## 4. Regras comerciais de catálogo

- Extrair SKU/referência, descrição, variante, unidade, moeda, custo, quantidade mínima, garantia e Incoterm.
- Associar cada artigo ao fornecedor e conservar o documento de origem.
- Aplicar a margem aprovada de 25% apenas a custos de aquisição identificados.
- Manter artigos sem preço confirmado como “sob cotação”.
- Deduplicar por fornecedor + SKU.
- Não presumir câmbio, frete, seguro, direitos aduaneiros, IVA de importação ou entrega.

## 5. Integração futura

O ERP principal é `dpedrosolucoes-erp`. Este repositório deve ser preservado como fonte de funcionalidades/conteúdo legado. A migração de funcionalidades deve ser feita por módulo, com comparação de comportamento e validação, sem copiar indiscriminadamente o ficheiro monolítico nem substituir o ERP principal.

## 6. Auditoria pendente

- Inventariar funções e eventos de `APP.js` por módulo.
- Mapear dependências globais, estado, persistência e chamadas de rede.
- Identificar dados estáticos, dados de demonstração e dados comerciais confirmados.
- Verificar se checkout, autenticação, painel administrativo e pedidos usam backend real.
- Executar análise estática e testes de regressão depois de cada alteração.

## 7. Regra de manutenção

Não apagar, truncar ou reescrever `APP.js` para “simplificar”. As melhorias solicitadas devem ser acrescentadas de forma compatível, com testes e registo de alterações.
