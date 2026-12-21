---
name: protecao-de-dados
description: Antes de abrir uma pasta de cliente ou de trabalhar com recibos, salários, NIF, IBAN, saúde ou processos disciplinares, faz uma checklist do que é sensível, pergunta que pastas e ficheiros devem ficar de fora, propõe as regras deny e lembra de usar uma cópia anonimizada. Usar no início de qualquer trabalho com dados de pessoas.
---

# Proteção de dados (esboço para melhorarem)

Esta skill orienta. Não bloqueia nada: quem bloqueia são as regras deny nas definições (`settings.json`). A regra da casa vive no `CLAUDE.md`. Skill = método, definições = bloqueio, CLAUDE.md = regra da casa.

## Passos
1. Perguntar qual é a pasta que vai ser aberta e se é só a de um cliente. Se for a raiz com vários clientes, recomendar abrir só a de um.
2. Fazer a checklist, uma pergunta de cada vez: há na pasta (a) salários, recibos ou mapas de processamento; (b) NIF, NISS, IBAN, moradas; (c) dados de saúde, baixas, processos disciplinares; (d) IRS de particulares; (e) palavras-passe ou acessos?
3. Para cada sim, perguntar que pasta ou ficheiros devem ser excluídos e propor uma regra deny, por exemplo:
   `Read(**/Salarios-confidencial/**)`, `Read(**/*.iban)`, `Read(./.env)`
   Explicar que vai em `.claude/settings.json` da pasta aberta (ou nas definições do utilizador), que se reabre a sessão, e que não substitui a cópia anonimizada.
4. Recusar processar dados reais de pessoas sem confirmação explícita de quem decide (a direção) e sem confirmar que o acordo de tratamento de dados existe. Em vez disso, propor trabalhar numa cópia anonimizada e remeter para a skill `anonimizar-documento`.
5. Se, durante o trabalho, aparecer um ficheiro com dados reais que devia estar bloqueado: parar, dizer qual é (sem repetir os valores) e propor fechar a sessão e apagar a cópia.

## Dizer sempre
- O que o Claude lê é enviado à Anthropic para ser processado.
- As regras deny cobrem as ferramentas de ler ficheiros do Claude. Um comando de terminal ou um script pode contorná-las (está na documentação). A cópia anonimizada é a defesa que não depende de regras.
- Nunca prometer risco zero.
