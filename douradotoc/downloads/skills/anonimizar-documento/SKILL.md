---
name: anonimizar-documento
description: Gera ou ajusta um script local que anonimiza ficheiros com dados de pessoas (NIF, NISS, IBAN, emails, nomes, moradas) a partir de um EXEMPLO FICTÍCIO com a mesma estrutura dos ficheiros reais. Usar quando for preciso trabalhar com recibos, mapas de salários, fichas ou contratos sem mostrar dados reais ao Claude. Nunca lê dados reais.
---

# Anonimizar documento (esboço para melhorarem)

Esta skill é um ponto de partida. Orienta o método; quem bloqueia o acesso são as regras deny nas definições (ver `protecao-de-dados`). Melhorem-na com o que aprenderem.

## Regra de ouro
O Claude NUNCA lê os ficheiros reais. Trabalha só sobre um exemplo fictício com a mesma estrutura. O script é corrido pela pessoa, fora do Claude, nos ficheiros reais.

## O que o Claude faz
1. Pedir à pessoa o caminho do EXEMPLO FICTÍCIO. Se só houver ficheiros reais, parar e pedir que criem um exemplo inventado com as mesmas colunas e o mesmo aspeto. Não abrir os reais, nem para "ver como são".
2. Ler só o exemplo e perceber a estrutura: que colunas ou linhas têm nomes, NIF, NISS, IBAN, moradas, emails.
3. Gerar (ou ajustar a partir de `scripts/anonimizar.ps1` ou `scripts/anonimizar.py`) um script pequeno que troque esses campos por códigos (`PESSOA-001`, `NIF-001`, `IBAN-001`) e escreva a tabela de correspondência num sítio escolhido pela pessoa, fora das pastas de trabalho.
4. Testar o script SÓ no exemplo fictício e mostrar o antes e o depois.
5. Dizer à pessoa o comando exato para correr nos ficheiros reais (ver README.md) e lembrar: a tabela fica só no computador dela e nunca se abre com o Claude.

## O que o Claude nunca faz
- Ler, listar ou abrir os ficheiros reais ou a tabela de correspondência.
- Correr o script nos ficheiros reais.
- Dizer que "ficou anonimizado": diz "ficou pseudonimizado" e que continua a ser dado pessoal.

## Tipos de ficheiro
- `.csv`, `.txt`, `.md`: o script trata diretamente.
- `.xlsx` e `.docx`: gravar como CSV ou usar Localizar e substituir com a mesma tabela.
- PDF de recibo ou de processamento: não se anonimiza bem por script. Extrair para uma tabela só com os campos necessários (código, bruto, descontos, líquido), sem nomes nem NIF, e dar ao Claude só essa tabela.

## Limites (dizer sempre)
- Nomes e moradas só se trocam se estiverem na lista `nomes.txt`.
- Um valor raro, um cargo único ou uma data podem identificar alguém. Conferir a cópia a olho.
- Com tabela de correspondência isto é pseudonimização, não anonimização.
