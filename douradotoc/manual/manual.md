# Manual da formação Claude Code, Douradotoc

Este manual reúne tudo o que falamos na formação: o que é cada peça, para que serve, como se faz, que cuidados ter e as perguntas que costumam surgir. Serve para consultar e para perguntar: pode descarregar o `manual.md` e dá-lo ao Claude (ver a secção "Perguntar ao manual").

Tudo o que ainda não está confirmado vem assinalado como **NÃO CONFIRMADO**. Onde existe documentação oficial, o link está ao lado. Os exemplos usam clientes, pessoas e valores inventados.

---

## 1. Os produtos Claude

### O que é
O Claude é um assistente de inteligência artificial da Anthropic. Existe em várias formas:
- **Chat (claude.ai):** conversa para perguntar, resumir e escrever. Dentro dele, os **projetos** guardam instruções e ficheiros para um tipo de trabalho.
- **Claude Code:** trabalha dentro de uma pasta do computador, lê os ficheiros dela e escreve resultados. Vem na aplicação Claude para computador, no separador Code. É o que usamos hoje.
- **Cowork:** assistente para tarefas de escritório na aplicação. Só o mencionamos; não confirmámos como se comporta com unidades de rede (**NÃO CONFIRMADO**).
- **Claude Code Projects (beta):** trabalho em nuvem sobre repositórios ou ficheiros carregados. Não o usamos: não alcança o servidor do escritório e obrigava a carregar ficheiros de clientes.

### Para que serve
Encontrar documentos, resumir, escrever rascunhos, fazer contas com fonte à vista, rever trabalho e repetir tarefas sempre da mesma maneira.

### Como se faz
1. Instalar a aplicação Claude para computador (claude.com/download) e entrar com a conta de trabalho. O separador Code só existe em planos pagos.
2. No separador Code, escolher a pasta de trabalho (por exemplo a pasta de um cliente).
3. Escrever o pedido em linguagem normal.

### Cuidados
- Uma conta por pessoa. Nunca partilhar acessos.
- O Claude Code só trabalha na pasta que se abre. Uma unidade de rede do tipo `\\servidor\pasta` não pode ser adicionada como pasta de trabalho: mapeia-se como letra de unidade (por exemplo Z:). Se o separador Code aceita bem a unidade mapeada é **NÃO CONFIRMADO**: testar.
- Regra para escolher: projeto = tipo de trabalho; pasta = cliente; skill = método.

### Perguntas frequentes
- *Preciso de instalar VS Code, Node ou Git?* Não: a aplicação já traz o Claude Code.
- *Posso usar o chat com dados de clientes?* Só com dados anonimizados (secção 7).

---

## 2. Ficheiros .md e CLAUDE.md

### O que é
Um ficheiro `.md` (Markdown) é só texto. Abre-se no Bloco de notas. O símbolo `#` faz títulos e o `-` faz listas. O Claude lê estes ficheiros como instruções.

O `CLAUDE.md` é o ficheiro de regras de uma pasta: diz ao Claude como trabalhar ali. Carrega o da pasta aberta e os das pastas acima; os das subpastas carregam quando o Claude lê ficheiros nessas subpastas (documentação do Claude Code).

Exemplo, como está escrito:

```
# Padaria Estrela do Mar (cliente de exemplo)

## Como está organizada a pasta
`<ano>/<ano-mês>/<tema>/`, com os temas IVA, Salarios, Contratos.

## Regras deste cliente
- Emails em rascunho, nunca enviados.
- Números só com parâmetros que tenham fonte e data.
```

Como o Claude o lê: um título, uma secção de organização e uma lista de regras que aplica sempre que trabalha nessa pasta.

### Para que serve
Dar contexto uma vez e deixar de o repetir: como se organiza o cliente, o que nunca se faz, as particularidades. É o que torna as respostas consistentes.

### Como se faz
1. Na pasta do cliente, pedir ao Claude (modelo em `_escritorio/modelos/ficha-cliente.md`):

```prompt
Cria o CLAUDE.md deste cliente a partir do que vês na pasta: estrutura, convenções de nomes, particularidades e o que nunca fazer. Usa o modelo _escritorio/modelos/ficha-cliente.md. Escreve em _Claude/notas e marca [a confirmar] onde faltar informação.
```

2. Ler como um colega novo. Corrigir pelo menos uma linha à mão.
3. Só depois copiar para a pasta do cliente como `CLAUDE.md`.

### Como se relacionam
- Raiz do escritório: `CLAUDE.md` com as regras da casa e um `MAPA-DE-PASTAS.md`.
- Cada cliente: um `CLAUDE.md` curto com as particularidades.
- Skills: procedimentos que o Claude segue quando os chama.
- Definições (`settings.json`): o que o Claude consegue ou não fazer. Aqui impõe-se.

### Cuidados
- O Claude escreve o rascunho; a pessoa valida. Nunca fica por rever.
- Uma regra num `CLAUDE.md` é um pedido, não um bloqueio. Quem bloqueia são as definições.

### Perguntas frequentes
- *O Claude lê o `CLAUDE.md` de todos os clientes?* Não: da pasta aberta, das pastas acima e das subpastas que ler.
- *Onde guardo o `CLAUDE.md`?* Na pasta do cliente, a que vai abrir.

---

## 3. Skills e o kit

### O que é
Uma skill é um procedimento escrito, em formato `SKILL.md`, que o Claude segue quando a tarefa o pede. Analogia: a folha de procedimentos de um colega experiente, que o Claude consulta pelo título.

Anatomia de um `SKILL.md`:

```
---
name: resposta-a-email-de-cliente
description: Escreve o rascunho de resposta a um email de cliente, procurando primeiro os documentos na pasta e citando-os. Usar quando um cliente pede um documento ou uma informação por email.
---

# Resposta a email de cliente
1. Ler o email e perceber o que pede.
2. Procurar os documentos na pasta do cliente.
3. Escrever um rascunho curto, com a lista do que falta.
4. Nunca enviar. Indicar os ficheiros de origem.
```

O campo `description` é o que o Claude usa para decidir quando aplicar a skill: escrever o que faz e quando usar.

### Para que serve
Repetir uma tarefa sempre do mesmo modo, sem reescrever o pedido: responder a emails, conferir um cálculo, criar a ficha de um cliente.

### Como se faz (construir)
1. Fazer a tarefa uma vez com o Claude, corrigindo até estar bem.
2. Pedir: "Transforma isto numa skill chamada [nome], com uma descrição que diga quando usar e os passos que seguimos. Sem dados de clientes."
3. Gravar na pasta de skills pessoais e testar noutro cliente.

### Como se mantém
- Rever de vez em quando: o que falhou entra como passo ou como aviso.
- Uma skill, uma tarefa. Se crescer demais, dividir.
- Sem dados de clientes lá dentro: uma skill é um molde, não um arquivo.

### Regra da terceira vez
Fez a mesma tarefa três vezes? Vira skill. À segunda vez, anota-se.

### Instalar
- Descomprimir o `kit-skills.zip` e copiar cada pasta de skill para a pasta de skills pessoais: Mac `~/.claude/skills/`; Windows `C:\Users\<o seu nome>\.claude\skills\` (que `~` corresponda a esta pasta no Windows é **NÃO CONFIRMADO**).
- Fechar e abrir o Claude (separador Code). Escrever `/` para ver a lista.
- Skills colocadas numa pasta do escritório podem não ser vistas se a pasta não for um repositório git (**NÃO CONFIRMADO**): usar as pessoais.

### As 9 skills do kit (esboços para melhorarem)
O kit é um ponto de partida. Cada uma está em `downloads/skills/` e no `kit-skills.zip`.

1. **resposta-a-email-de-cliente:** procura na pasta, escreve o rascunho e cita os documentos.
```prompt
Usa a skill resposta-a-email-de-cliente: responde ao email em entrada/ do cliente, só como rascunho, e cita os ficheiros de origem.
```
2. **segunda-leitura:** revê o trabalho antes de o dar por bom (confere contas, fontes e o que faltou).
```prompt
Usa a skill segunda-leitura sobre o cálculo que acabámos de fazer. O que não bate ou ficou por confirmar?
```
3. **pesquisa-fontes-oficiais:** fontes públicas, com link e data.
```prompt
Usa a skill pesquisa-fontes-oficiais: qual é a fonte oficial para [o tema]? Dá o artigo, o link e a data.
```
4. **ficha-de-cliente:** cria o CLAUDE.md de um cliente.
5. **calculo-com-parametros:** contas com parâmetros que tenham fonte e data, passo a passo; recusa o que não tem fonte.
6. **voz-pessoa-modelo:** modelo para escrever o guia de voz de cada pessoa (tom dos emails).
7. **protecao-de-dados:** antes de abrir uma pasta, faz a checklist do que é sensível e propõe regras deny (esboço).
8. **anonimizar-documento:** gera ou ajusta um script local de anonimização, a partir de um exemplo fictício; nunca lê dados reais (esboço).
9. **mapa-de-pastas:** gera o `MAPA-DE-PASTAS.md` só com a estrutura, sem nomes de clientes, e o `CARTEIRA.md` (uma linha por cliente, por código, só campos não confidenciais) a partir dos `CLAUDE.md` (esboço).

### Cuidados
- Skill = método. `CLAUDE.md` = regra da casa. Definições = bloqueio. A skill orienta; não impõe.
- Conferir sempre os parâmetros na fonte oficial: os valores do kit são de exemplo.

### Perguntas frequentes
- *A skill não aparece ao escrever `/`:* copiar a pasta para as skills pessoais e reabrir o Claude.
- *Posso partilhar a minha voz?* A voz é pessoal: fica nas skills pessoais de cada um.

---

## 4. Conectores

### O que é
Um conector é a porta do Claude para outra aplicação (por exemplo o Microsoft 365: Outlook, calendário, OneDrive, SharePoint, Teams). Funciona com o acesso de cada pessoa: só vê o que já podia ver.

### Para que serve
Ler emails e preparar rascunhos de resposta sem copiar e colar.

### Como se faz
1. Quem gere o Claude ativa o conector do Microsoft 365 na organização.
2. Quem gere o Microsoft 365 dá o consentimento (um administrador, uma só vez).
3. Cada pessoa liga a sua conta e testa: "Lista os 3 últimos emails da minha caixa".
4. Trabalhar só com rascunhos. O Claude prepara; a pessoa lê e envia.

### Cuidados
- O ponto mais incerto é o consentimento de administrador: pode exigir quem gere o Microsoft 365. Por isso se começa cedo.
- Nunca ativar a permissão de enviar emails. Se a permissão de enviar pode ficar desligada e deixar mesmo só rascunhos é **NÃO CONFIRMADO**: ver na sala.
- Os conectores correm a partir da nuvem: não chegam a um servidor numa rede privada. As pastas do servidor lê-as o Claude Code no computador.
- Não se liga o software de contabilidade nem a gestão documental com dados reais, nem o acesso ao Portal das Finanças ou à Segurança Social.

### Plano B (sem conector)
Descarregar o email ou copiá-lo para `entrada/` do cliente; o Claude lê-o a partir daí e escreve o rascunho como texto.

### Perguntas frequentes
- *O Claude pode enviar o email por mim?* Não: só rascunhos.
- *O consentimento não aparece:* pedir ao administrador do Microsoft 365.

---

## 5. Subagente revisor

### O que é
Um segundo Claude, com a sua própria conversa, que revê o trabalho do primeiro sem o histórico dele. Como pedir uma segunda leitura a um colega que não viu como o trabalho foi feito.

### Para que serve
Apanhar erros de conta, fontes em falta e valores sem confirmação, antes de o trabalho chegar ao cliente.

### Como se faz
- Mais simples hoje: abrir uma sessão nova, sem histórico, e usar a skill `segunda-leitura` sobre o ficheiro.
- Como se criam subagentes na aplicação é **NÃO CONFIRMADO**: fica como conceito e como skill de validação.

### Cuidados
Quem decide é sempre a pessoa. O revisor sugere; não fecha o trabalho.

---

## 6. Automações com n8n

### O que é
O n8n é uma ferramenta que faz tarefas sozinha, a horas marcadas ou quando acontece algo (por exemplo, ao chegar um email). Corre rotinas; o Claude ajuda as pessoas.

### Para que serve
Tarefas repetidas e de baixo risco: lembretes de documentos em falta, arrumar ficheiros recebidos, avisos de prazos.

### Quando compensa
Sobe-se um degrau de cada vez: pergunta, depois skill, depois revisão, depois automação. Só se automatiza o que já funciona à mão três vezes e tem uma pessoa a rever.

### Cuidados
- Começar pelo de maior impacto e menor risco.
- Tudo o que toque dados de pessoas exige o acordo de tratamento de dados.
- Fica para depois da formação, com acordo e com a equipa.

---

## 7. Dados de clientes

### O que é
Quando o Claude lê uma pasta, o que lê é enviado à Anthropic para ser processado. Não existe ler só no computador. Por isso a pergunta não é "o Claude é seguro?", é "o que lhe damos a ler?". Nunca se promete risco zero.

Confirmado na documentação oficial ([Data usage](https://code.claude.com/docs/en/data-usage)):
- Planos comerciais (Team, Enterprise, API): a Anthropic não treina modelos com o que é enviado ao Claude Code, salvo opt-in; retenção padrão de 30 dias.
- Planos de consumidor (Free, Pro, Max): o treino depende de uma definição da conta; com treino ligado a retenção é de 5 anos, sem treino 30 dias.
- O histórico das sessões fica no computador em texto simples, 30 dias por defeito.

**NÃO CONFIRMADO:** que tipo de conta têm; o acordo de tratamento de dados (DPA) para o plano deles; o local de alojamento; o enquadramento do RGPD, a decidir com o vosso jurídico.

### As quatro defesas, por ordem, e como se garante cada uma
1. **Abrir só a pasta de um cliente**, nunca a raiz com todos.
   *Como se garante:* hábito, mais a skill `protecao-de-dados`, que pergunta antes de começar. Depende de nós.
2. **Bloquear o que é sensível** com regras deny nas definições.
   *Como se garante:* as regras deny em `settings.json`, aplicadas pela aplicação e não pelo juízo do Claude. Impõe a definição, com o limite do terminal.
3. **Trabalhar numa cópia anonimizada.**
   *Como se garante:* script local gerado pela skill, determinístico, com o mapa de correspondência fora da pasta. Impõe o script.
4. **Deixar de fora** salários reais, saúde e processos disciplinares até a direção decidir e o acordo de tratamento de dados estar confirmado.
   *Como se garante:* decisão da direção e o DPA; ficheiros reais fora de qualquer pasta aberta. Decisão da organização.

Nenhuma é risco zero. Juntas reduzem muito o que sai.

### A escala de força: pedir não basta
Do mais fraco ao mais forte:
1. **Pedir no prompt** (fraco): o Claude pode falhar ou esquecer.
2. **`CLAUDE.md` e skill** (orientam): o Claude segue-os, mas pode falhar.
3. **Regras deny** (impostas): aplicadas pela aplicação, só nas ferramentas de leitura e edição.
4. **Não dar acesso** (o mais forte): cópia anonimizada, ficheiros reais fora de qualquer pasta aberta.

**Regra de ouro: o que é importante nunca depende só de pedir.**

### Regras deny (como bloquear)
Criar `.claude/settings.json` na pasta aberta:

```
{
  "permissions": {
    "allow": ["Edit(./_Claude/**)"],
    "deny": [
      "Read(**/Salarios-confidencial/**)",
      "Read(**/*.iban)",
      "Read(./.env)",
      "Edit(./20*/**)",
      "Edit(./entrada/**)"
    ]
  }
}
```

Confirmado ([Permissions](https://code.claude.com/docs/en/permissions)): a sintaxe é tipo gitignore (`//caminho` absoluto, `~/` home, `./caminho` relativo à pasta aberta); deny vence allow; o ficheiro `.claudeignore` não tem efeito. Reabrir a sessão depois de gravar.

**Aviso do limite:** as regras Read aplicam-se às ferramentas de ler ficheiros do Claude, de forma "best effort". Um comando de terminal ou um script pode ainda ler o ficheiro. Por isso a cópia anonimizada é a defesa que não depende de regras. A combinação do exemplo (`allow` mais `deny` de Edit) é **NÃO TESTADA**: ensaiar.

O ensaio: com a regra posta, pedir ao Claude que leia a pasta bloqueada e tentar contorná-la. O que bloqueia e o que passa é o limite.

### Anonimizar passo a passo
**O que identifica uma pessoa**
- Direto: nome, NIF, número da Segurança Social, IBAN, morada, email, telefone.
- Indireto: um cargo único, data de nascimento, localidade pequena, um salário ou uma baixa fora do comum.

**Antes e depois**
```
Antes:  Trabalhadora: Helena Vaz, NIF 299000011, IBAN PT50 0000 0000 0000 0000 0001 1
Depois: Trabalhadora: PESSOA-001, NIF-001, IBAN-001
```

**Três formas**
1. À mão: Localizar e substituir no Word e no Excel, com uma tabela de códigos ao lado.
2. Com um script local, que troca NIF, IBAN, nomes da lista e escreve a tabela de correspondência.
3. Com a skill `anonimizar-documento`, que gera ou ajusta o script a partir de um exemplo fictício. Nunca lê dados reais.

**Como se usa, em 5 passos**
1. Criar um exemplo fictício com a mesma estrutura do ficheiro real (mesmas colunas, mesmo aspeto).
2. No Claude Code, aberto só nessa pasta, pedir:
```prompt
Usa a skill anonimizar-documento: gera o script a partir deste exemplo fictício.
```
3. A pessoa corre o script nos ficheiros reais, fora do Claude. Sai a cópia anonimizada numa pasta e o mapa de correspondência noutra pasta privada que o Claude nunca abre.
   - Windows (PowerShell, já vem instalado), **NÃO TESTADO num Windows**:
```
powershell -ExecutionPolicy Bypass -File anonimizar.ps1 -Origem C:\Trabalho\reais -Destino C:\Trabalho\copia -Nomes nomes.txt -Mapa C:\Privado\mapa.csv
```
   - Mac, ou Windows com Python (testado num Mac):
```
python3 anonimizar.py ~/Trabalho/reais ~/Trabalho/copia --nomes nomes.txt --mapa ~/Privado/mapa.csv
```
   - `nomes.txt` leva uma linha por nome, empresa ou morada (`PESSOA|Nome`, `EMPRESA|Nome`, `MORADA|Rua X 1`). Só o que lá estiver é trocado.
4. Abrir o Claude Code só na pasta da cópia e trabalhar.
5. Ligar os resultados ao nome real com o mapa:
```
python3 anonimizar.py --reverter resultado.txt --mapa ~/Privado/mapa.csv
```
ou procurar o código no mapa à mão.

**Tipos de ficheiro**
- `.csv`, `.txt`, `.md`: o script trata diretamente.
- `.xlsx`, `.docx`: gravar como CSV ou usar Localizar e substituir.
- PDF de recibo ou de processamento: não se anonimiza bem por script. Extrair para uma tabela só com os campos necessários e dar ao Claude só a tabela:

| código | bruto | descontos | líquido |
|---|---|---|---|
| PESSOA-001 | [valor] | [valor] | [valor] |

**Verificar a cópia antes de usar:** pesquisar 9 dígitos seguidos, 11 dígitos, `PT50`, `@` e cada nome da lista; depois ler a cópia à procura de nomes que escaparam.

**Nota honesta:** com tabela de correspondência isto é pseudonimização, não anonimização: continua a ser dado pessoal para o RGPD. Valores únicos (um salário raro, um cargo único) podem identificar alguém. Reduz o risco, não o elimina.

### Verificação em 2 minutos (antes de usar os scripts)
- Windows: `powershell -Command $PSVersionTable.PSVersion` e `python --version`. Mac: `python3 --version`.
- Confirmado pela Microsoft: o Windows PowerShell 5.1 vem instalado nos Windows 10 e 11 ([about_Windows_PowerShell_5.1](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_windows_powershell_5.1)); a política de execução predefinida nos Windows clientes é Restricted ([PowerShell 101](https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/01-getting-started)), por isso o comando usa `-ExecutionPolicy Bypass` por invocação, sem mudar o computador.
- **NÃO CONFIRMADO no ambiente deles:** pode haver política da empresa a bloquear scripts. Se bloquear, não insistir: usar Localizar e substituir.
- Python não se assume instalado. No Mac, `python3` pode pedir para instalar as ferramentas de linha de comando da Apple.
- **Regra:** não instalar nada sem a direção ou a TI saberem. O Claude Code pode propor os comandos de instalação, mas pede autorização e a pessoa lê antes de aceitar. Computador gerido pela TI: plano B, Localizar e substituir no Excel e no Word.

### Perguntas frequentes
- *Se anonimizo, posso usar dados reais?* A cópia anonimizada pode ser usada para calcular e testar. A decisão sobre dados reais é da direção, com acordo de tratamento de dados.
- *O Claude leu a pasta bloqueada, e agora?* Reabrir a sessão; confirmar o caminho da regra; usar a cópia anonimizada.

---

## 8. Roteamento: um mapa em vez de 120 pastas

### O que é
Com muitos clientes, cada um com muitas subpastas, ligar tudo ao Claude significa mais leitura. O Claude procura numa pilha maior, demora mais e erra mais. O desenho é: um mapa curto na raiz, um `CLAUDE.md` por cliente e trabalhar na pasta do cliente em causa. Não se afirmam consumos: menos leitura é menos custo e mais precisão; o consumo real vê-se no plano.

### Para que serve
Encontrar documentos depressa e com precisão, sem percorrer tudo.

### Como se faz
1. Na raiz: `CLAUDE.md` e `MAPA-DE-PASTAS.md` com a estrutura (Cliente, Ano, Mês, Tema), onde fica cada tipo de documento e as convenções de nomes. **Sem nomes de clientes**: o índice de clientes também é confidencial e o que o Claude lê sai para a Anthropic. Se for preciso, usar códigos de cliente, com a tabela código-nome fora da pasta.
2. Pedir o mapa à skill:
```prompt
Usa a skill mapa-de-pastas e gera o MAPA-DE-PASTAS.md a partir dos nomes das pastas. Não leias ficheiros.
```
3. Em cada cliente, um `CLAUDE.md` curto com as particularidades.
4. Trabalhar: abrir o Claude Code na pasta do cliente em causa, nunca na raiz das 120. Pedir "procura em Ano/Mês/Tema", não "procura em tudo".

### Um cliente, uma sessão
Para ver os dados de um cliente, escolha a pasta dele no seletor de pastas do Claude Code, numa sessão nova por cliente, com o código do cliente como nome da sessão. Não abre a raiz com todos. Se dá para pedir por linguagem natural para trabalhar noutra pasta é **NÃO CONFIRMADO**: confirme na aplicação.

### Perguntas macro sobre a carteira, sem dados sensíveis
Para perguntas sobre vários clientes não se abre a raiz: usa-se um ficheiro `CARTEIRA.md` na raiz, com uma linha por cliente, por **código**, e só campos não pessoais e não confidenciais: tipo de cliente, regime de IVA, periodicidade, obrigações do mês, estado do mês, quem acompanha, nº de colaboradores em faixa. Preenche-se a partir da secção `## Carteira` do `CLAUDE.md` de cada cliente, sem NIF, nomes de pessoas, salários nem IBAN.

```prompt
Com base no CARTEIRA.md, que clientes têm IVA trimestral com entrega este mês e ainda estão por fechar?
```
```prompt
Com base no CARTEIRA.md, que clientes têm obrigações de salários esta semana?
```

- Isto **não precisa de anonimização**, porque não passa dados pessoais. A anonimização só entra quando se processam documentos com dados pessoais.
- Perguntas que exigem os valores reais (somar salários de vários clientes) não se fazem no Claude com os documentos: ficam para depois, com cópia anonimizada ou folha de cálculo agregada.
- Os nomes de clientes também são confidenciais: usar códigos.
- A skill `mapa-de-pastas` gera e atualiza o `CARTEIRA.md` a partir dos `CLAUDE.md` (script `carteira.py`, testado na pasta de exemplo).

### A pasta de saídas `_Claude`
- Dentro de cada pasta de cliente: `_Claude/` (o underscore põe-na no topo), com `rascunhos`, `calculos` e `notas`.
- Regra no `CLAUDE.md` da raiz e de cada cliente: "escreve só em `_Claude`; nunca alteres nem apagues originais; indica sempre o ficheiro de origem."
- Quem decide o que sai de `_Claude` é a pessoa.

### Cuidados
O mapa e os `CLAUDE.md` são o Claude a fazer e a pessoa a validar. Rever sempre.

---

## 9. Como perguntar bem

### Um bom pedido tem cinco partes
Contexto (que cliente, que ano), tarefa, onde procurar, formato da resposta e a regra de verificação.

### Vago contra bem feito
Vago: "Vê o IVA do cliente."

Bem feito:
```prompt
Na pasta da Padaria Estrela do Mar, procura em 2026/2026-11/IVA o resumo de IVA de novembro. Diz o caminho do ficheiro, resume em três linhas e indica o que não conseguiste confirmar.
```

### Exemplos para os vossos casos
- **Encontrar:**
```prompt
Onde está o contrato de prestação de serviços do cliente? Procura em Contratos e diz o caminho.
```
- **Recibo:**
```prompt
O recibo de [pessoa] de novembro está certo? Mostra a conta passo a passo, só com os parâmetros do ficheiro de parâmetros que tenham fonte e data.
```
- **Processamento salarial:**
```prompt
Processa o salário de novembro de 2026 de [pessoa], base [valor], só com os parâmetros do ficheiro. Mostra a conta e a fonte de cada um.
```
- **Contratação:**
```prompt
Calcula o custo mensal para a empresa e o líquido de [pessoa], segundo o caso em Contratos. Mostra a conta.
```
- **Cessação:**
```prompt
Calcula a compensação segundo o caso de cessação e diz o que não consegues calcular. Que fonte oficial a regula? Dá o artigo, o link e a data.
```
- **Email:**
```prompt
Escreve o rascunho de resposta ao email em entrada/, com a lista do que falta em pontos, na minha voz. Não envies.
```
- **Verificar:**
```prompt
Diz o que não conseguiste confirmar e de que ficheiro vem cada informação.
```

### Cuidados
- Pedir sempre o ficheiro de origem e abrir um para confirmar.
- Se o Claude não encontra, deve dizer "não consta". Se inventa, ver a secção 12.
- Começar por um cliente e um mês.

---

## 10. Fontes oficiais

### O que é
Informação pública oficial (legislação, circulares, páginas das entidades) que o Claude pode consultar na web e citar.

### Para que serve
Confirmar uma regra ou uma taxa antes de a usar, com fonte, link e data.

### Como se faz
1. Pedir a pesquisa só nos sítios da lista e exigir fonte, link e data:
```prompt
Usa a skill pesquisa-fontes-oficiais: que fonte oficial regula [o tema]? Cita o sítio, o artigo, o link e a data, e avisa para confirmar a vigência.
```
2. Abrir o link e ler: a fonte tem de dizer o mesmo que o Claude.

### Lista de domínios (a fechar com a equipa)
`dre.pt`, `info.portaldasfinancas.gov.pt`, `occ.pt`, `seg-social.pt` (apenas páginas públicas). A lista final fecha-se convosco.

### Cuidados
- O Claude nunca entra com palavra-passe. Em sítios com palavra-passe, a pessoa entra como sempre, descarrega o documento para `entrada/` do cliente e o Claude lê-o a partir daí.
- Se um artigo for citado, abrir a página: a fonte tem de confirmar.
- Confirmar sempre a vigência no dia.
- Aceder à Ordem com palavra-passe através de uma extensão do browser: só com condições (perfil separado, a pessoa entra, supervisionado, sessão fechada) e os termos da Ordem por verificar. Não faz parte da formação.

---

## 11. Folha de trabalho

Siga estes passos no ecrã durante a formação. Cada bloco tem contexto, um exemplo resolvido, passos com "deve aparecer" e "se falhar", e "o vosso caso": um caso real recorrente, descrito sem nomes, NIF nem valores. Também em ficheiro: [folha-de-trabalho.md](folha-de-trabalho.md).

Regra de ouro: o que é importante nunca depende só de pedir.

### A. Configurar a máquina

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

### B. Perguntar às pastas, mapa e CLAUDE.md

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

### C. Dados: anonimizar e calcular na cópia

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

### D. Email no vosso tom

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

### E. Salários, contratação e cessação, com fonte oficial e segunda leitura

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

### F. A vossa skill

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

### Clínica de dúvidas

**Exemplo.** Dúvida má: "Como uso o Claude?" Dúvida boa, anonimizada: "Um trabalhador tem 2 faltas e 22 dias úteis, base 950,00. Como peço a conta ao Claude sem lhe dar o nome nem o NIF?" Uma dúvida de cada vez, com o caso sem nomes, NIF nem valores reais.


Traga três dúvidas e um caso recorrente anonimizado. Resolvem-se ao vivo, no Claude Code, sempre com o caso anonimizado.

### Fecho
Semáforo da casa: o Claude pode sozinho (modelos, textos sem identificação), depois do acordo (pastas reais, com regras deny e acordo de tratamento de dados) e nunca (senhas, salários reais ou saúde sem cópia anonimizada, IRS de particulares, processos disciplinares). Dúvidas: hello@povar.pt.

---

## 12. Resolução de problemas

### O Claude inventa
- Pedir sempre o ficheiro de origem e abri-lo.
- Se disser algo sem fonte: "de que ficheiro vem isto? Se não consta, diz 'não consta'."
- Valores sem fonte e data não se usam. Pedir a segunda leitura.
- Sessão nova, sem histórico, e voltar a perguntar.

### A skill não aparece
Copiar a pasta para as skills pessoais e reabrir o Claude. Escrever `/` para ver a lista.

### A regra deny não bloqueia
Reabrir a sessão. Confirmar o caminho da regra (por exemplo `Read(./2026/2026-11/Salarios-confidencial/**)`). Lembrar o limite: um comando de terminal pode contornar; a defesa final é a cópia anonimizada.

### O Claude pede permissões
- Ler uma pasta fora da pasta aberta pede autorização: aceitar só o que é preciso.
- Ler o ficheiro de parâmetros (`_escritorio/parametros/parametros.csv`) a partir da pasta do cliente pode pedir autorização (**NÃO TESTADO**). Aceitar só esse ficheiro.
- Comandos de terminal pedem autorização: ler antes de aceitar.

### Windows, PowerShell e Python
- Verificar: `powershell -Command $PSVersionTable.PSVersion` e `python --version`.
- O PowerShell 5.1 vem com o Windows. A política de execução predefinida impede scripts; usar `powershell -ExecutionPolicy Bypass -File script.ps1`.
- Se a TI bloquear: **NÃO CONFIRMADO** no ambiente, não insistir. Usar Localizar e substituir.
- Sem Python: não instalar sem a direção ou a TI saberem.

### O conector do Outlook não autoriza
Pode exigir um administrador do Microsoft 365. Plano B: copiar o email para `entrada/` e escrever o rascunho como texto.

### A unidade de rede não abre
Mapear como letra de unidade (por exemplo Z:). Um caminho `\\servidor\pasta` não pode ser pasta de trabalho.

---

## 13. Glossário
- **Claude Code:** o Claude a trabalhar numa pasta do computador.
- **CLAUDE.md:** ficheiro de regras de uma pasta.
- **`.md` (Markdown):** ficheiro de texto com títulos e listas.
- **Skill:** procedimento escrito que o Claude segue quando a tarefa o pede.
- **Conector:** ligação do Claude a outra aplicação (Outlook, por exemplo).
- **Subagente:** um segundo Claude, com a sua própria conversa, que revê.
- **Deny (regra):** regra nas definições que impede o Claude de ler ou editar algo.
- **Pseudonimização:** trocar identificadores por códigos, mantendo uma tabela para voltar atrás. Continua a ser dado pessoal.
- **Anonimização:** remover a identificação sem forma de voltar atrás. Difícil de garantir.
- **Prompt:** o pedido que se escreve ao Claude.
- **n8n:** ferramenta de automação que corre tarefas sozinha.
- **RGPD:** regime de proteção de dados pessoais.
- **DPA:** acordo de tratamento de dados com o fornecedor.

---

## 14. Próximos passos e onde pedir ajuda

- **Já:** o que construímos com dados de exemplo: pastas, skills, fontes e regras.
- **A seguir:** o subagente revisor e as automações com n8n nas tarefas de maior impacto e menor risco.
- **Exige acordo:** pastas e emails reais, e tudo o que tenha dados pessoais de clientes.

Ambição com rigor: um degrau de cada vez, sempre com uma pessoa a rever.

Dúvidas: hello@povar.pt. Para marcar uma conversa de 30 minutos: https://cal.com/povar.pt/30min

---

## 15. Perguntar ao manual

O manual funciona melhor se o Claude o ler por si. Duas formas:

1. **Numa pasta (Claude Code).** Descarregar `manual.md`, pô-lo numa pasta de trabalho (por exemplo `Manual-Claude`), abrir o Claude Code nessa pasta e perguntar:
```prompt
Lê o manual.md. Responde só com base nele e diz em que secção está a resposta. Pergunta: como anonimizo um mapa de salários?
```
2. **Num projeto do chat (claude.ai).** Criar um projeto sem dados de clientes, carregar o `manual.md` nos ficheiros do projeto e fazer as perguntas lá.

Regras:
- O manual não tem dados de clientes. Não o misturar com ficheiros reais.
- Se a resposta não estiver no manual, o Claude deve dizer "não consta".
- O manual é um esboço para melhorarem: acrescentem as vossas perguntas e respostas.
