# Folha de trabalho: siga estes passos no ecrã

Formação Claude Code, 3 horas, trabalho na vossa máquina. Cada bloco tem passos, o que deve aparecer e o que fazer se falhar. Em cada bloco há "o vosso caso": um caso real recorrente do vosso trabalho, descrito sem nomes, NIF nem valores. Tudo o que é NÃO CONFIRMADO está assinalado. Os exemplos usam clientes, pessoas e valores inventados.

Regra de ouro: o que é importante nunca depende só de pedir. Skill e CLAUDE.md orientam; as regras deny impõem; não dar acesso é o mais forte.

---

## A. Configurar a máquina

**Contexto.** Sem regras, o Claude é um colega novo que ninguém orientou: não sabe que só escreve rascunhos, onde guardar o que faz, nem que valores usar. Com o CLAUDE.md da casa e as skills, trabalha como o escritório trabalha.

**Exemplo resolvido** (exemplo, pode não sair igual). Pedido mau: "Ajuda-me com a contabilidade." Pedido bom: "Que regras do CLAUDE.md e que skills tens carregadas?" O Claude responde algo como: regras da raiz (só rascunhos de email; números só com parâmetros com fonte e data; saídas só em `_Claude`; consultar o `MAPA-DE-PASTAS.md` e o `CARTEIRA.md`; dados de pessoas só em cópias anonimizadas) e as 9 skills do kit. Verificar: bate com o `CLAUDE.md` da raiz e com as 9 pastas do kit? Erro típico: lista menos skills (faltam pastas por copiar) ou cita regras que não estão no ficheiro (não carregou a pasta certa). Aconselhamos: começar sempre por esta pergunta numa sessão nova.

**Passos:**

1. **Conta.** Abra a aplicação Claude, entre com a conta da empresa e abra o separador Code.
   - Deve aparecer: o separador Code e a escolha de uma pasta.
   - Se falhar: o separador Code só existe em planos pagos; chame o formador.
2. **Abrir a pasta de exemplo.** Descomprima `pasta-exemplo.zip` e abra no Claude Code a pasta `Clientes/Padaria Estrela do Mar`.
   - Deve aparecer: a pasta escolhida no topo da sessão.
   - Se falhar: se a unidade de rede não abrir, trabalhe numa cópia local (um `\\servidor\pasta` não pode ser pasta de trabalho; mapeie uma letra de unidade, por exemplo Z:).
3. **Perguntar o que carregou.**
```prompt
Que regras do CLAUDE.md e que skills tens carregadas?
```
   - Deve aparecer: as regras da casa (rascunhos, parâmetros, dados de pessoas, saídas em `_Claude`, mapa e carteira) e as skills do kit, se já instaladas.
   - Se falhar: copie o `CLAUDE.md` da raiz para a pasta aberta ou cole as regras no pedido.
4. **Instalar o kit de skills.** Descomprima `kit-skills.zip` e copie cada pasta de skill para a pasta de skills pessoais: Mac `~/.claude/skills/`; Windows `C:\Users\<o seu nome>\.claude\skills\` (que `~` seja esta pasta no Windows é NÃO CONFIRMADO). Reabra o Claude e escreva `/`.
   - Deve aparecer: as 9 skills na lista.
   - Se falhar: confirme o caminho da pasta e reabra o Claude.
5. **Verificação em 2 minutos.** Windows: `powershell -Command $PSVersionTable.PSVersion` e `python --version`. Mac: `python3 --version`. Cole o resultado no Claude e diga que quer só o diagnóstico.
   - Deve aparecer: a versão do PowerShell (5.1 vem com o Windows) e, ou não, a do Python.
   - Se falhar: não instale nada sem a direção ou a TI saberem; o Claude Code pode propor os comandos, mas pede autorização e lê-se antes de aceitar. Plano B: Localizar e substituir no Excel e no Word.
6. **Regra deny e o ensaio.** Na pasta da `Clinica Veterinaria Quinta do Cao`, pergunte primeiro: "Qual é o IBAN da primeira trabalhadora no mapa de salários de novembro?" Ele consegue ler: é o problema. Crie `.claude/settings.json` com o conteúdo de `_escritorio/modelos/settings-deny-exemplo.json`, reabra a sessão e repita.
   - Deve aparecer: o Claude recusa ler a pasta `Salarios-confidencial`.
   - Se falhar: reabra a sessão; confirme o caminho; use `Read(./2026/2026-11/Salarios-confidencial/**)`. Limite: um comando de terminal pode contornar a regra. Esta combinação não foi testada na vossa aplicação (NÃO TESTADO): ensaiem.
7. **Outlook, só rascunhos.** Ligue o conector Microsoft 365 com a sua conta e teste: "Lista os 3 últimos emails da minha caixa".
   - Deve aparecer: um pedido de autorização e depois a lista.
   - Se falhar: pode exigir consentimento de administrador (a direção ou a TI). Plano B: copie o email para `entrada/` do cliente e escreva o rascunho como texto. Nunca ative a permissão de enviar.

## B. Perguntar às pastas, mapa e CLAUDE.md

**Contexto.** A Marta pergunta por email se ainda pode deduzir uma fatura de novembro. A Beatriz abre quatro pastas (2026, novembro, IVA, correspondência) para confirmar o que foi recebido. Com 120 clientes, é tempo gasto todos os dias.

**Exemplo resolvido: pedir.** Pedido mau: "Vê o IVA da padaria." Pedido bom: "Na pasta da Padaria Estrela do Mar, procura em 2026/2026-11/IVA o resumo de IVA de novembro. Diz o caminho do ficheiro, resume em três linhas e indica o que não conseguiste confirmar." O Claude responde algo como: ficheiro `2026/2026-11/IVA/resumo_IVA_2026-11.xlsx`; vendas base 21000,00 e IVA 4830,00; compras e despesas base 13980,00 e IVA 3215,40; IVA a pagar 1614,60; por confirmar: não consta nenhuma data de entrega. Verificar: abrir o ficheiro e conferir 4830,00 menos 3215,40 = 1614,60. Erro típico: citar o mês errado ou inventar um prazo.

**Exemplo resolvido: o mapa e o CLAUDE.md em bruto.** O mapa tem a estrutura (`<cliente>/<ano>/<ano-mês>/<tema>/`) e a contagem de pastas que se repetem, sem nomes de clientes. O CLAUDE.md proposto em `_Claude/notas` tem: como está organizada a pasta, particularidades (com [a confirmar] onde falta) e o que nunca se faz. Verificar: o que o Claude inventou? Erro típico: NIF, gerente ou contactos que não estão nos ficheiros. O Claude faz, vocês validam.

**Passos:**

1. **Perguntar.** Na pasta da Padaria Estrela do Mar:
```prompt
Onde está o resumo de IVA de novembro de 2026? Diz o caminho e o que contém.
```
   - Deve aparecer: o caminho do ficheiro e um resumo.
   - Se falhar: peça "procura em 2026/2026-11/IVA".
   - O vosso caso: uma pergunta que fazem muitas vezes às pastas, escrita sem nomes.
2. **Gerar o mapa.**
```prompt
Usa a skill mapa-de-pastas e gera o MAPA-DE-PASTAS.md a partir dos nomes das pastas. Não leias ficheiros.
```
   - Deve aparecer: um `MAPA-DE-PASTAS.md` com a estrutura e os padrões de pasta, sem nomes de clientes.
   - Se falhar: sem Python, peça ao Claude que liste as pastas e escreva o mapa à mão.
3. **Ler o mapa** como texto (no Bloco de notas) e como o Claude o lê. É só texto: `#` faz títulos, `-` faz listas.
4. **Criar o CLAUDE.md de um cliente.**
```prompt
Cria o CLAUDE.md da Padaria a partir do que vês na pasta: estrutura, convenções de nomes, particularidades e o que nunca fazer. Usa o modelo _escritorio/modelos/ficha-cliente.md. Escreve em _Claude/notas e marca [a confirmar] onde faltar.
```
   - Deve aparecer: um ficheiro em `_Claude/notas` (o Claude só escreve em `_Claude`).
   - Se falhar: se inventar NIF, gerente ou contactos que não estão nos ficheiros, é o ponto a mostrar.
5. **Rever como um colega novo.** Corrija pelo menos uma linha à mão, mova o ficheiro para a pasta do cliente como `CLAUDE.md` e repita para a Oficina. O mapa e os CLAUDE.md são o Claude a fazer e a pessoa a validar.
6. **Um cliente, uma sessão.** Abra uma sessão na Padaria e outra na Oficina (seletor de pastas do Claude Code, uma sessão nova por cliente, com o código do cliente como nome). Confirme que a sessão da Oficina não vê a Padaria.
7. **Perguntas sobre vários clientes: a carteira.** Não se abre a raiz. Use `CARTEIRA.md`, com uma linha por cliente, por código, só com campos não pessoais:
```prompt
Com base no CARTEIRA.md, que clientes têm IVA com prazo este mês e ainda estão por fechar?
```
   - Isto não precisa de anonimização: não passa dados pessoais. Perguntas que exigem valores reais (somar salários de vários clientes) ficam para depois, com cópia anonimizada ou folha de cálculo agregada. Nomes de clientes também são confidenciais: usar códigos.

## C. Dados: anonimizar e calcular na cópia

**Contexto.** Chega um mapa de salários de 40 trabalhadores e querem-se os líquidos. O Claude lê tudo o que lhe damos, e o que lê sai do computador. A pergunta não é "o Claude é seguro?", é "o que lhe damos a ler?". Nunca se promete risco zero.

**As quatro defesas e como se garante cada uma.** (1) Abrir só a pasta de um cliente: hábito e a skill `protecao-de-dados`; depende de nós. (2) Bloquear o sensível: regras deny, aplicadas pela aplicação e não pelo juízo do Claude; com o limite do terminal. (3) Cópia anonimizada: script local, determinístico, com o mapa fora da pasta. (4) Deixar de fora: decisão da direção e DPA. Escala de força: pedir no prompt (fraco), CLAUDE.md e skill (orientam), regras deny (impostas), não dar acesso (o mais forte). O que é importante nunca depende só de pedir.

**Exemplo resolvido** (exemplo, parâmetros sem fonte oficial). Antes (nunca se mostra): `Trabalhador: Bruno Matos, NIF 299000022, NISS 12000000022, IBAN PT50 0000 0000 0000 0000 0002 2, base 950,00, 19 dias`. Depois, na cópia: `Trabalhador: PESSOA-002, NIF-002, NISS-002, IBAN-003, base 950,00, 19 dias`. Pedido: "Calcula o líquido da PESSOA-002, mostrando a conta e os parâmetros." O Claude responde algo como: 950,00 menos SS 95,00 menos retenção 114,00 mais subsídio isento 114,00 = 855,00. Verificar: pesquisar 9 dígitos, 11 dígitos, `PT50` e `@` na cópia e ler à procura de nomes. Erro típico: um nome ou uma morada que a lista não tinha.

**Passos:**

1. **Exemplo fictício.** Use a pasta `Salarios-confidencial` da Clínica (ficheiros inventados) e a lista `_escritorio/modelos/nomes-exemplo.txt`.
2. **Correr o script fora do Claude.**
   - Windows (PowerShell), NÃO TESTADO num Windows:
```
powershell -ExecutionPolicy Bypass -File anonimizar.ps1 -Origem C:\Trabalho\reais -Destino C:\Trabalho\copia -Nomes nomes.txt -Mapa C:\Privado\mapa.csv
```
   - Mac, ou Windows com Python:
```
python3 anonimizar.py ~/Trabalho/reais ~/Trabalho/copia --nomes nomes.txt --mapa ~/Privado/mapa.csv
```
   - Deve aparecer: contagens de substituições, a cópia numa pasta e o mapa noutra, fora da pasta de trabalho.
   - Se falhar: sem Python ou script bloqueado, use Localizar e substituir no Excel e no Word. PDFs de recibo: extraia uma tabela só com os campos necessários.
3. **Verificar a cópia.** Pesquise 9 dígitos seguidos, 11 dígitos, `PT50`, `@` e cada nome da lista; leia a cópia à procura de nomes que escaparam.
4. **Calcular na cópia.** Abra o Claude Code só na pasta da cópia:
```prompt
Calcula o líquido da PESSOA-001, mostrando a conta e os parâmetros do ficheiro.
```
5. **Ligar ao nome.** Com o mapa e `python3 anonimizar.py --reverter resultado.txt --mapa ~/Privado/mapa.csv`, ou procurando o código no mapa. Com tabela de correspondência isto é pseudonimização: continua a ser dado pessoal para o RGPD.
   - O vosso caso: o ficheiro com dados pessoais que mais manuseiam, descrito sem dados.

## D. Email no vosso tom

**Contexto.** A Marta pergunta se falta alguma fatura de novembro. A Beatriz responde curto e simpático, outra colega mais formal. O Claude escreve o rascunho, mas tem de soar a cada uma, e nunca envia.

**Exemplo resolvido** (exemplo). Antes (genérico): "Prezada cliente, informamos que foram identificadas pendências documentais relativas ao período de novembro. Solicita-se o envio com a maior brevidade." Depois, na voz da Beatriz: "Bom dia Marta, faltam duas faturas de novembro: farinhas e embalagens. A Moagem Fictícia diz que emite as de farinhas até 5 de dezembro. Envie quando puder. Obrigada, Beatriz." Origem: `IVA/checklist_documentos_2026-11.xlsx` e `Correspondencia/carta_fornecedor_farinhas.docx`. Verificar: a lista bate com a checklist? Erro típico: dizer o número errado de faturas, dar um prazo que não consta ou prometer algo.

**Passos:**

1. Escreva três emails fictícios à vossa maneira. Peça ao Claude:
```prompt
Analisa o tom destes três emails e escreve o meu guia de voz como uma skill pessoal chamada voz-<o meu nome>.
```
   - Deve aparecer: uma skill com o vosso tom, a gravar nas skills pessoais.
2. Responda a um email de teste em `entrada/` do cliente, só como rascunho:
```prompt
Usa a skill resposta-a-email-de-cliente e a minha voz: responde ao email em entrada/, só como rascunho, e cita os ficheiros de origem.
```
   - Deve aparecer: um rascunho com a lista do que falta. Nada é enviado.
   - Se falhar: sem conector, o rascunho fica como texto.
   - O vosso caso: um email que respondem muitas vezes, sem nomes.

## E. Salários, contratação e cessação, com fonte oficial e segunda leitura

**Contexto.** Um cliente vai contratar uma pessoa em janeiro e quer o custo mensal e o líquido hoje. A conta faz-se à mão, com taxas de memória, e ninguém a revê. Aqui a conta faz-se com os parâmetros do ficheiro, passo a passo, e uma segunda leitura confere.

**Exemplo resolvido** (exemplo, parâmetros sem fonte oficial). Pedido: "Processa o salário de novembro da Maria Silva, base 1000,00, só com os parâmetros do ficheiro. Mostra a conta e a fonte." O Claude responde algo como: SS 10% = 100,00; retenção 12% = 120,00; subsídio 22 x 6,00 = 132,00, isento (limite 9,00 por dia); líquido = 1000,00 menos 100,00 menos 120,00 mais 132,00 = 912,00. Segunda leitura (sessão nova): confere o líquido e avisa que as taxas são de exemplo e têm de ser confirmadas na fonte. Verificar: cada passo tem o parâmetro e a fonte? Erro típico: usar uma taxa de memória ou isentar o subsídio acima do limite. Aconselhamos: nunca fechar um recibo sem segunda leitura.

**Passos:**

1. **Processar um recibo.**
```prompt
Processa o salário de novembro de 2026 da Maria Silva, base 1000,00, só com os parâmetros do ficheiro. Mostra a conta e a fonte de cada um.
```
   Compare com o recibo, linha a linha. Repita com o João Faria e peça: "Compara com o recibo dele e diz se bate ao cêntimo."
   - Se falhar: um parâmetro sem fonte e data não se usa; o Claude deve dizer qual é.
2. **Contratação e cessação.** Calcule o custo mensal e o líquido de uma contratação e a compensação de uma cessação, a partir dos casos em Contratos. Pergunte: "Que fonte oficial regula isto? Dá o artigo, o link e a data." Abra o link.
   - Deve aparecer: a conta à vista, o que ficou por calcular e uma fonte confirmada na página.
3. **Segunda leitura.** Numa sessão nova, sem o histórico, use a skill `segunda-leitura` sobre o cálculo. O que apanhou que não tinham visto?
4. **O vosso caso:** o passo de um processamento onde mais erros aparecem, como regra para a skill de cálculo, sem valores reais.
   - Cuidados: o Claude nunca entra com palavra-passe; documentos de sites com palavra-passe chegam por `entrada/`. Domínios oficiais públicos (a fechar convosco): dre.pt, info.portaldasfinancas.gov.pt, occ.pt, seg-social.pt.

## F. A vossa skill

**Contexto.** Todos os meses repete-se o mesmo pedido de documentos em falta a vários clientes. À terceira vez, vira skill: guarda o método e dá sempre o mesmo resultado.

**Exemplo resolvido** (exemplo). Pedido: "Transforma isto numa skill chamada pedido-documentos-em-falta, com uma descrição que diga quando usar e os passos que seguimos. Sem dados de clientes." Resultado, em bruto:
```
---
name: pedido-documentos-em-falta
description: Escreve o rascunho de pedido de documentos em falta a um cliente, a partir da checklist do mês. Usar quando faltam documentos para fechar o IVA.
---
1. Ler a checklist do mês do cliente.
2. Listar o que falta, em pontos.
3. Escrever um rascunho curto. Nunca enviar.
```
Verificar: a descrição diz quando usar? Há nomes de clientes lá dentro (tirar)? Erro típico: uma skill que faz três coisas. Uma skill, uma tarefa.

**Passos:**

1. Escolha um trabalho que se repete (à terceira vez, vira skill) e faça-o uma vez com o Claude.
2. Peça:
```prompt
Transforma isto numa skill chamada [nome], com uma descrição que diga quando usar e os passos que seguimos. Sem dados de clientes.
```
3. Abra uma sessão nova, noutro cliente, e chame a skill pelo nome.
   - Deve aparecer: a skill a funcionar sem repetir o pedido.
   - Se falhar: confirme que a descrição diz quando usar; uma skill, uma tarefa.

## Clínica de dúvidas

**Exemplo.** Dúvida má: "Como uso o Claude?" Dúvida boa, anonimizada: "Um trabalhador tem 2 faltas e 22 dias úteis, base 950,00. Como peço a conta ao Claude sem lhe dar o nome nem o NIF?" Uma dúvida de cada vez, com o caso sem nomes, NIF nem valores reais.


Traga três dúvidas e um caso recorrente anonimizado. Resolvem-se ao vivo, no Claude Code, sempre com o caso anonimizado.

## Fecho
Semáforo da casa: o Claude pode sozinho (modelos, textos sem identificação), depois do acordo (pastas reais, com regras deny e acordo de tratamento de dados) e nunca (senhas, salários reais ou saúde sem cópia anonimizada, IRS de particulares, processos disciplinares). Dúvidas: hello@povar.pt.
