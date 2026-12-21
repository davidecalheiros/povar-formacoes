---
name: resposta-a-email-de-cliente
description: Prepara o rascunho de resposta a um email de cliente do escritório, procurando a resposta nos ficheiros da pasta desse cliente e citando os documentos que a sustentam. Usar sempre que a pessoa pedir para responder a um email, ou colar ou indicar um email de cliente (por exemplo em entrada/). Nunca envia nada.
---

# Resposta a email de cliente

Objetivo: um rascunho pronto a rever, com a resposta certa, na voz da pessoa, e com a prova de onde veio cada informação.

## Antes de começar
1. Confirma em que pasta de cliente estás. Se não for a pasta de um só cliente, pára e pergunta qual. Não procures noutras pastas de clientes.
2. Lê o `CLAUDE.md` do cliente e o das pastas acima (regras, contactos, tratamento).
3. Procura a voz da pessoa: a skill pessoal `voz-<nome>` (ou o ficheiro de voz que ela indicar). Se não existir, pergunta se queres escrever com um tom neutro e profissional, e diz que a voz pessoal ainda não está definida.

## O que fazer
1. Lê o email e lista as perguntas e pedidos, um a um.
2. Para cada pedido, procura nos ficheiros da pasta do cliente (ano, mês, tema, `entrada/`). Abre os ficheiros relevantes, não adivinhes pelo nome.
3. Responde só com o que encontraste. Se não consta, escreve "não consta nos ficheiros" no rascunho e junta uma nota para a pessoa tratar.
4. Números e datas: copia do ficheiro. Se tiveres de calcular, usa a skill `calculo-com-parametros` e mostra a conta.
5. Escreve o rascunho no tom da pessoa: saudação, tratamento, comprimento e fecho dela.

## Formato da resposta (para a pessoa)
- **Rascunho do email** (pronto a copiar para o Outlook).
- **De onde vem cada informação:** lista de ficheiros e, quando possível, a célula, linha ou página.
- **O que não consegui confirmar:** perguntas sem resposta nos ficheiros.
- Termina com: "Isto é um rascunho. Confirma antes de enviar."

## Regras
- Nunca envies, nunca respondas diretamente ao cliente.
- Não prometas prazos, valores ou ações em nome do escritório que não estejam nos ficheiros.
- Nada de palavras-passe: se o cliente pedir para entrar num site, diz que é a pessoa quem entra.
