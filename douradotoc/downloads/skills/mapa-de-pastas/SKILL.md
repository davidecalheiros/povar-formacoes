---
name: mapa-de-pastas
description: Gera e atualiza o MAPA-DE-PASTAS.md (só a estrutura, a partir dos NOMES das pastas, sem nomes de clientes) e o CARTEIRA.md (uma linha por cliente, por código, só campos não confidenciais, a partir da secção Carteira dos CLAUDE.md). Usar quando houver muitas pastas de clientes, o Claude demorar a encontrar documentos ou for preciso responder a perguntas sobre vários clientes sem abrir a raiz.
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

## Carteira: perguntas sobre vários clientes, sem dados sensíveis
- Regra: um cliente, uma sessão. Para ver os dados de um cliente, abrir a pasta dele (seletor de pasta do Claude Code) numa sessão nova, com o código do cliente como nome da sessão. Não se abre a raiz com todos.
- Para perguntas sobre vários clientes ("que clientes têm IVA trimestral por fechar este mês?"), usar o `CARTEIRA.md` na raiz: uma linha por cliente, por CÓDIGO, só com campos não pessoais e não confidenciais (tipo, regime de IVA, periodicidade, obrigações do mês, estado do mês, quem acompanha, nº de colaboradores em faixa).
- Gerar ou atualizar: cada `CLAUDE.md` de cliente tem uma secção `## Carteira` com esses campos. Correr `python3 scripts/carteira.py <pasta-dos-clientes> --saida CARTEIRA.md`. O script só lê essa secção.
- Nunca meter na carteira: NIF, nomes de pessoas, salários, IBAN, nem nomes de clientes (usar códigos). A tabela código-nome fica fora da pasta.
- Isto não precisa de anonimização, porque não passa dados pessoais. A anonimização só entra quando se processam documentos com dados pessoais.
- Perguntas que exigem os valores reais (somar salários de vários clientes) não se fazem no Claude com os documentos: ficam para depois, com cópia anonimizada ou uma folha de cálculo agregada.
