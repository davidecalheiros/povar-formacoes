---
name: mapa-de-pastas
description: Gera e atualiza o MAPA-DE-PASTAS.md a partir dos NOMES das pastas de clientes (Cliente/Ano/Mês/Tema), sem ler ficheiros nem listar nomes de clientes, para o Claude encontrar documentos sem percorrer centenas de pastas. Usar quando houver muitas pastas de clientes ou o Claude demorar a encontrar documentos.
---

# Mapa de pastas (esboço para melhorarem)

Com cerca de 120 clientes e muitas subpastas, ligar tudo ao Claude significa mais leitura (mais custo, mais lentidão) e respostas menos precisas. Um mapa curto em vez de 120 pastas resolve a maior parte. Não se afirmam consumos: o consumo real vê-se no plano.

## O que o Claude faz
1. Perguntar qual é a pasta que contém as pastas dos clientes (por exemplo `Clientes`).
2. Correr o script (só lê NOMES de pastas, nunca ficheiros): `python3 scripts/mapa.py <pasta-dos-clientes> --saida MAPA-DE-PASTAS.md` (no Windows, `python scripts\\mapa.py ...`). Sem Python: listar as pastas à mão (no Explorador de Ficheiros ou no Finder) e escrever o mapa com a pessoa.
3. Mostrar o mapa e completar COM a pessoa o que o script não sabe: onde fica cada tipo de documento (faturas, recibos, contratos) e as convenções de nomes de ficheiros.
4. Propor guardar o mapa na raiz e referi-lo no `CLAUDE.md` da raiz ("consulta o MAPA-DE-PASTAS.md antes de procurar").
5. Para atualizar: voltar a correr o script e comparar com o anterior; só acrescentar o que mudou.

## Regras
- O mapa leva a ESTRUTURA, não os nomes dos clientes: os nomes dos clientes também são dados confidenciais e o que o Claude lê sai para a Anthropic. Se for preciso identificar clientes, usar códigos (`--clientes-com-codigo`), e a tabela código-nome NÃO fica numa pasta que o Claude abra.
- Um `CLAUDE.md` em cada pasta de cliente com as particularidades dele. Carrega só quando o Claude entra nessa pasta.
- Trabalhar: abrir o Claude Code na pasta do cliente em causa, nunca na raiz das 120. Pedir "procura em <ano>/<ano-mês>/<tema>" em vez de "procura em tudo".
