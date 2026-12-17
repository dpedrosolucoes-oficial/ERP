# D.PEDRO SOLUÇÕES — Catálogo e ERP

Aplicação web da D.PEDRO SOLUÇÕES. Os ficheiros principais deste repositório são:

- `Index`: página HTML de entrada.
- `APP.js`: lógica da aplicação, catálogo de produtos, pedidos de cotação e módulos ERP.
- `Stily.css`: estilos responsivos.

## Catálogo de produtos e fornecedores

O catálogo reúne os artigos já registados e linhas comerciais de fornecedores. Produtos sem preço, modelo ou disponibilidade confirmados ficam marcados como **sob cotação** e não podem ser adicionados diretamente ao carrinho.

As faixas de preço recebidas em moeda estrangeira são apresentadas na moeda original. A margem comercial de 25% é aplicada apenas às faixas de aquisição identificadas. Não são presumidos câmbio, frete, seguro, direitos aduaneiros, IVA de importação ou custos de entrega.

## Atualização de catálogos

Ao receber um novo catálogo ou PDF de fornecedor:
1. Extrair SKU/referência, descrição, variante, unidade, moeda, custo, MOQ, garantia e Incoterm.
2. Associar o produto ao fornecedor e guardar o documento de origem.
3. Calcular preço de venda com a margem comercial aprovada, sem misturar custos de importação não conhecidos.
4. Manter como **sob cotação** qualquer referência sem preço confirmado.
5. Verificar duplicados por fornecedor + SKU antes de acrescentar artigos.

Os anexos PDF anteriormente partilhados já não estão todos disponíveis nesta sessão. Para carregar as referências e preços completos, é necessário voltar a anexá-los.
