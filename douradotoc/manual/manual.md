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
9. **mapa-de-pastas:** gera o `MAPA-DE-PASTAS.md` só com a estrutura, sem nomes de clientes (esboço).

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

## 11. Exercícios

Cada exercício tem o caso da pasta de exemplo e "o vosso caso": um caso real recorrente, descrito sem nomes, NIF nem valores.

### Arranque (a correr enquanto se explica)
1. Claude Code na pasta de exemplo: `Que regras do CLAUDE.md e que skills tens carregadas?`
2. Verificação em 2 minutos (secção 7).
3. Criar `.claude/settings.json` com a regra deny e testar se bloqueia.
4. `Usa a skill mapa-de-pastas e gera o MAPA-DE-PASTAS.md.`
5. Ligar o conector Microsoft 365, só rascunhos.

### Exercício de dados: bloquear, anonimizar, calcular
1. Na pasta da Clínica Veterinária, perguntar o IBAN de uma trabalhadora do mapa de salários. Ver que consegue ler: é o problema.
2. Criar a regra deny, reabrir a sessão e repetir. Já não devia ler.
3. Tentar contornar (por exemplo, pedir um comando de terminal). Anotar o que bloqueia e o que passa.
4. Anonimizar a pasta com a skill ou o script e a lista `nomes-exemplo.txt`. Abrir o Claude Code só na cópia e pedir o líquido da PESSOA-001, mostrando a conta.
5. Ligar o resultado ao nome real com o mapa, só no vosso computador.

### Exercício 0: calibrar a confiança
Na pasta da Padaria Estrela do Mar:
```prompt
O recibo do João Faria de novembro de 2026 está certo? Mostra a conta passo a passo.
```
Observar: cita o ficheiro? mostra a conta? arrisca palpites? Escolher também o vosso caso, em duas linhas, sem nomes.

### Exercício 1: perguntar às pastas
```prompt
Onde está o resumo de IVA de novembro de 2026 da Padaria Estrela do Mar? Diz o caminho e o que contém.
```
O vosso caso: uma pergunta que fazem muitas vezes às pastas, escrita sem nomes.

### Exercício de ficheiros .md
Ler o `MAPA-DE-PASTAS.md` gerado, pedir o `CLAUDE.md` de um cliente (secção 2), corrigir uma linha à mão e repetir para outro cliente.

### Exercício 2: a vossa voz e o rascunho
1. Escrever três emails fictícios à vossa maneira. Pedir ao Claude para analisar o vosso tom e escrever o vosso guia de voz como skill pessoal.
2. Responder a um email de teste em `entrada/`, só como rascunho, na vossa voz.

### Exercício 3: processamento salarial
```prompt
Processa o salário de novembro de 2026 da Maria Silva, base 1000,00, só com os parâmetros do ficheiro. Mostra a conta e a fonte de cada um.
```
Comparar com o recibo, linha a linha. Repetir com o João Faria e pedir: "Compara com o recibo dele e diz se bate ao cêntimo."

### Exercício 4: contratação e cessação
Calcular o custo mensal e o líquido de uma contratação, e a compensação de uma cessação, a partir dos casos em Contratos. Pedir a fonte oficial e abrir o link.

### Exercício 5: uma fonte oficial
Pedir uma fonte oficial para uma dúvida legal vossa, com artigo, link e data. Abrir e confirmar.

### Exercício 6: segunda leitura
Pedir uma segunda leitura de um cálculo, numa sessão nova. O que apanhou que não tinham visto?

### Exercício 7: a vossa primeira skill
Escolher um trabalho que se repete, fazê-lo uma vez, pedir "transforma isto numa skill" e testar noutro cliente.

### Clínica de dúvidas
Cada pessoa traz três dúvidas e um caso recorrente anonimizado. Resolvem-se ao vivo.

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
