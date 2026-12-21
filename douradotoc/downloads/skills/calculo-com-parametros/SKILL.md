---
name: calculo-com-parametros
description: Faz cálculos de salários, contratações, cessações e custos para a empresa usando apenas parâmetros do ficheiro parametros.csv que tenham fonte e data, mostrando a conta passo a passo e comparando com um caso conhecido. Usar sempre que for preciso calcular um valor com taxas, limites ou fórmulas.
---

# Cálculo com parâmetros

Nunca calcules de cabeça nem uses taxas ou limites de memória.

## Passos
1. Lê `_escritorio/parametros/parametros.csv` (colunas: nome, valor, fonte, data_da_fonte).
2. Lista os parâmetros de que o cálculo precisa. **Recusa usar** qualquer parâmetro sem fonte ou sem data: diz qual é e pede que a pessoa o confirme na fonte oficial e preencha o ficheiro. Parâmetros marcados como exemplo servem só para treino.
3. Mostra a conta **passo a passo**, uma linha por operação, com o valor e o parâmetro usado.
4. Compara o resultado com um caso conhecido (um recibo já processado, um cálculo do software de salários). Se não bate ao cêntimo, não avances: procura a diferença.
5. Escreve um resumo curto: resultado, parâmetros usados (com fonte e data), o que ficou por calcular e porquê.

## Se possível, escreve um script ou folha
Para contas repetidas, cria um pequeno ficheiro de cálculo que lê o `parametros.csv`, para a conta correr sempre pelo mesmo caminho. Guarda-o na pasta do cliente e diz onde ficou.

## Regras
- Os artigos e valores aplicáveis conferem-se na fonte oficial no dia (ver a skill `pesquisa-fontes-oficiais`).
- Termina sempre com: "Cálculo por rever por uma pessoa antes de chegar ao cliente."
- Nunca arredondes em silêncio: indica a regra de arredondamento usada.
