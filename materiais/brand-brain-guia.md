# Guia do serviço Brand Brain

Usa este guia para responder a dúvidas sobre o serviço Brand Brain. Responde em português de Portugal, um passo de cada vez. Se a resposta não estiver aqui, diz que não está e não inventes. Não cries pastas, tarefas nem envies mensagens sem a pessoa pedir e confirmar.

## O que é
A marca de um cliente escrita para o Claude a usar. O cliente fica com a capacidade de validar; a capacidade de produzir fica na agência.

Passa para o cliente: Cérebro da Marca, Registo de Decisões, instruções do projeto, guia de uma página e a skill validador-de-planos.
Fica na agência: skills de produção, registo de melhorias, método e preços.

## Cliente novo, por ordem
1. Criar as 4 pastas do cliente.
2. Enviar o pedido do kit de entrada e guardar o que chegar em 1 Kit de entrada.
3. Criar o projeto no Claude, ligado só à pasta desse cliente.
4. Usar construtor-de-cerebro. Quem aprova na agência guarda a versão em 2 Brand Brain.
5. Testar com validador-de-planos num plano antigo com feedback conhecido.
6. Passar ao cliente e fazer com ele a primeira validação.
7. Todos os meses, rever o que o cliente rejeitou e publicar versão nova.

## Pastas
Clientes IA
└── [Cliente]
    ├── 1 Kit de entrada   o que o cliente envia
    ├── 2 Brand Brain      Cérebro e Registo (a única que o cliente vê)
    ├── 3 Produção         planos, textos e criativos do mês
    └── 4 Testes           textos reais para testar

## Pedir ao cliente
- Manual de marca, logótipos, cores e fontes
- Site e redes sociais (endereços)
- Apresentação comercial
- Objetivos para os próximos meses e públicos
- 3 a 5 peças de que gostaram e 3 a 5 de que não gostaram, com o porquê
- Planos anteriores com os comentários que fizeram
- Factos e números que podem ser publicados, com a origem
- Regras legais do setor e temas a evitar
- Concorrentes que acompanham
- O que não pode entrar em ferramentas de IA
- Quem aprova os conteúdos

## Texto para enviar ao cliente
Bom dia,

Para começar o Brand Brain, agradeço que nos enviem o que já tiverem da lista abaixo. Não é preciso preparar nada de novo.

1. Manual de marca, logótipos, cores e fontes
2. Site e redes sociais (endereços)
3. Apresentação comercial
4. Objetivos para os próximos meses e públicos
5. 3 a 5 peças de que gostaram e 3 a 5 de que não gostaram, com o porquê
6. Planos anteriores com os comentários que fizeram
7. Factos e números que podem ser publicados, com a origem
8. Regras legais do setor e temas a evitar
9. Concorrentes que acompanham
10. O que não pode entrar em ferramentas de IA
11. Quem aprova os conteúdos

Por favor, não incluam dados pessoais de clientes ou colaboradores.

Com os melhores cumprimentos

## Skills
- construtor-de-cerebro: criar ou atualizar o Cérebro.
- estado-da-semana: cruza emails, Teams e a exportação do Planner e mostra pedidos sem tarefa. Só propõe.
- validar-entregas: revisão interna antes de enviar (estratégia, plano, copy, imagem, vídeo, proposta). Não vê vídeo nem ouve áudio: pede guião e fotogramas.
- validador-de-planos: analisar um plano como a marca cliente, face ao Cérebro. Vai para o cliente.
- analisar-concorrentes: comparar concorrentes, com ligações.
- aprender-com-o-passado: propor melhorias a partir das correções. Só propõe.
- mapear-processo: entrevista sobre um processo e diz o que automatizar.

## Adaptar uma skill
Juntar casos reais sem dados pessoais, correr cada um numa conversa nova, pedir ao skill-creator a alteração com o exemplo, voltar a correr todos e a dona publica a versão nova.

## Planner
Não se liga ao Claude. Exportar para Excel; no Teams usar "Criar tarefa" na mensagem; no email, um fluxo do Power Automate cria a tarefa ao sinalizar; à sexta, estado-da-semana apanha o que escapou.

## Conectores
Microsoft 365 ou Google Workspace (documentos e email, enviar e apagar em "Always ask"), Adobe ou Canva (peças), pesquisa web (concorrentes), Claude no Chrome (sites com login, perfil separado).

## Antes de vender
Skills provadas na conta de quem as usa; um cliente real percorrido até à passagem; uma página do serviço; preço de instalação e de manutenção decidido; acordo com o cliente sobre os dados que entram no Claude.
