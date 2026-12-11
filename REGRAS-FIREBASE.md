# Regras de segurança do banco (Firebase Realtime Database)

Arquivo das regras: `database.rules.json`. O `index.html` NÃO foi alterado.

## Caminhos do banco que o site lê e grava (conferido no código v137)

| Caminho | O que é | Quem lê | Quem grava |
|---|---|---|---|
| `acesso/<email com "," no lugar de ".">` | lista de e-mails liberados (valor `true`) | o dono lê a lista toda; cada pessoa lê só a própria linha (é assim que o site descobre se ela está liberada) | só o dono |
| `p/<chave>/<item>` (`ups`, `estinfo`, `artx`, `medidas`, `cores2`) | padrões de todos: estampas, mockups, cores, medidas | dono e liberados | dono e liberados |
| `p/imgs/<id>` | endereço (Cloudinary) das imagens de todos | dono e liberados | dono e liberados |
| `u/<uid>/ls/<chave>` | configurações guardadas de cada pessoa | só a própria pessoa | só a própria pessoa |
| `u/<uid>/i/<chave>/<id>` | peças salvas, linhas e padrões de cada pessoa | só a própria | só a própria |
| `u/<uid>/meus/<chave>/<id>` e `u/<uid>/meus/imgs/<id>` | cópia própria de um padrão que a pessoa mudou | só a própria | só a própria |
| `u/<uid>/fi/<id>` e `u/<uid>/fh/<id>` | fichas guardadas (dados e HTML) | só a própria | só a própria |
| `u/<uid>/ma/<id>` | mapas guardados | só a própria | só a própria |
| `u/<uid>/migrou` | marca de que os dados antigos já foram levados | só a própria | só a própria |

Tudo o que não está nesta tabela fica fechado (ninguém lê nem grava).

## Pontos de atenção (o que pode "trancar" o site)

1. **Cada pessoa precisa conseguir ler a própria linha em `acesso`** mesmo sem estar liberada, senão o site nunca consegue dizer "ainda não foi liberado". As regras permitem só essa linha.
2. **O e-mail precisa estar na lista exatamente como o Google informa**, em minúsculas e com "." trocado por "," (o próprio botão Acesso do site já faz isso). As regras também comparam em minúsculas.
3. **Conta com e-mail não verificado não entra** (contas Google comuns são verificadas).
4. **Se o banco tiver outros caminhos antigos** (ex.: dados do site antigo "estudio-santacosta"), eles deixam de poder ser lidos pelo site. Nada é apagado. Veja na aba **Dados** antes de publicar: devem existir só `acesso`, `p` e `u`. Se houver outro, me avise.
5. A "Biblioteca da equipe" (v117, ainda fora do ar) grava em `p/...`; já está coberta por estas regras.
6. Hoje o site não confere o formato do que grava em `p` e `u` (a regra só confere QUEM grava). Isso é intencional, para não quebrar nada que funciona.
7. Não há conflito entre a gravação atual do site e as regras: todos os 26 casos abaixo foram testados num simulador local, incluindo a gravação em vários caminhos de uma vez (`db.ref().update`) que o site usa.

## Como colar as regras (computador, Chrome)

1. Abra https://console.firebase.google.com e entre com jottap1605@gmail.com.
2. Clique no projeto **jottas-aline**.
3. No menu da esquerda: **Build** (Criação) → **Realtime Database**.
4. Clique na aba **Regras**.
5. **Antes de trocar, copie as regras atuais** (Ctrl+A, Ctrl+C na caixa) e cole num bloco de notas. Assim você volta atrás se precisar.
6. Apague tudo da caixa (Ctrl+A, Delete) e cole o conteúdo de `database.rules.json` (Ctrl+V).
7. **NÃO clique em Publicar ainda.** Faça o teste abaixo.

## Testar no Simulador de regras (antes de publicar)

Na mesma aba Regras, clique em **Simulador de regras** (Rules Playground).

Preencha sempre: **Tipo de simulação** = Leitura (ou Gravação), **Local** = o caminho, **Autenticado** = ligado, **Provedor** = Google, **UID** e **E-mail**. Clique em **Executar**. O resultado precisa ser "Simulated read/write allowed" (verde) ou "denied" (vermelho) como na tabela.

Primeiro, em **Dados**, confira o e-mail de um colega liberado e como ele aparece em `acesso` (ex.: `maria@gmail,com`). Use esse e-mail abaixo no lugar de maria@gmail.com.

| # | Tipo | Local | E-mail | UID | Esperado |
|---|---|---|---|---|---|
| 1 | Leitura | `/p` | maria@gmail.com (liberada) | `qualquer1` | **Permitido** |
| 2 | Gravação | `/p/artx/teste` | maria@gmail.com | `qualquer1` | **Permitido** |
| 3 | Leitura | `/u/qualquer1` | maria@gmail.com | `qualquer1` | **Permitido** |
| 4 | Leitura | `/u/outrouid` | maria@gmail.com | `qualquer1` | **Negado** |
| 5 | Gravação | `/acesso/xx@gmail,com` | maria@gmail.com | `qualquer1` | **Negado** |
| 6 | Leitura | `/p` | estranho@gmail.com (NÃO liberado) | `qualquer2` | **Negado** |
| 7 | Gravação | `/p/artx/teste` | estranho@gmail.com | `qualquer2` | **Negado** |
| 8 | Leitura | `/u/qualquer2` | estranho@gmail.com | `qualquer2` | **Negado** |
| 9 | Leitura | `/acesso/estranho@gmail,com` | estranho@gmail.com | `qualquer2` | **Permitido** (é assim que o site descobre que ele não está liberado) |
| 10 | Leitura | `/acesso` | jottap1605@gmail.com | `dono1` | **Permitido** |
| 11 | Gravação | `/acesso/novo@gmail,com` | jottap1605@gmail.com | `dono1` | **Permitido** |
| 12 | Leitura | `/p` | jottap1605@gmail.com | `dono1` | **Permitido** |

Dica: o Simulador de gravação pede também o "dado" (JSON). Use `true` para `/acesso/...` e `"teste"` (com aspas) para os outros. Se algum teste que deveria ser **Permitido** vier **Negado**, NÃO publique: me mande a imagem.

O Simulador também mostra qual linha da regra negou, o que ajuda a achar o problema.

## Publicar e conferir

1. Se os 12 testes deram o esperado, clique em **Publicar**.
2. Abra o Jotta's Aline no Chrome (https://jottap1605.github.io/JOTTASALINE/), entre com a sua conta e confira que as peças, estampas e mockups aparecem. Faça um **Salvar** qualquer.
3. Peça a uma pessoa liberada para entrar e conferir o mesmo.
4. **Se algo travar** ("Não consegui falar com a nuvem"): volte à aba Regras, cole as regras antigas que você guardou no passo 5 e clique em Publicar. Tudo volta ao que era.

Importante: o site também guarda uma cópia no computador, então nada se perde se as regras errarem; o pior caso é o site mostrar erro de nuvem até você voltar as regras antigas.
