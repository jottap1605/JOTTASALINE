# Regras de segurança do banco (Firebase Realtime Database)

Arquivo das regras: `database.rules.json`. Ele não muda o site: só vale depois de colado no painel do Firebase.
Conferido no código da v146 (17/12/2026). Se o site ganhar um caminho novo no banco, as regras precisam ser revistas.

## Quem pode o quê

| Caminho | O que é | Quem lê | Quem grava |
|---|---|---|---|
| `acesso/<email com , no lugar de .>` | e-mails liberados (`true`) | a dona lê a lista; cada pessoa lê só a própria linha | só a dona |
| `editores/<email>` | quem pode "Tornar padrão para todos" (v142) | a dona lê a lista; cada pessoa lê só a própria linha | só a dona |
| `p/<chave>/<item>` | biblioteca de todos: mockups, estampas, cores, medidas, padrões, imagens | dona e liberados | **criar item novo**: dona e liberados. **Mudar ou apagar item que já existe**: só dona e editores |
| `u/<uid>/...` | dados de cada pessoa: peças, fichas, mapas, cópias próprias, configurações | só a própria pessoa (liberada) | só a própria pessoa (liberada) |

Tudo fora desta tabela fica fechado. Sem login, ou com e-mail não verificado, não se lê nada.

Diferença para a proposta antiga (#53): ela não conhecia `editores` (a lista de editores pararia de funcionar) e deixava qualquer liberado mudar ou apagar a biblioteca de todos.

Testado num Firebase de mentira (emulador local): 36 casos, todos como esperado.

## Como colar (computador, Chrome)

1. Abra https://console.firebase.google.com com jottap1605@gmail.com e clique no projeto **jottas-aline**.
2. Menu da esquerda: **Realtime Database** → aba **Regras**.
3. **Guarde as regras atuais**: Ctrl+A, Ctrl+C na caixa e cole num bloco de notas. É assim que se volta atrás.
4. Na aba **Dados**, confira que no primeiro nível só existem `acesso`, `editores`, `p` e `u`. Se houver outro nome, pare e avise.
5. Volte em **Regras**, apague tudo e cole o conteúdo de `database.rules.json`.
6. Antes de publicar, use o **Simulador de regras** (Rules Playground) com os testes abaixo. Autenticado = ligado, Provedor = Google.

| # | Tipo | Local | E-mail | UID | Esperado |
|---|---|---|---|---|---|
| 1 | Leitura | `/p` | jottap1605@gmail.com | `dono1` | Permitido |
| 2 | Leitura | `/acesso` | jottap1605@gmail.com | `dono1` | Permitido |
| 3 | Leitura | `/p` | e-mail de alguém liberado | `qualquer1` | Permitido |
| 4 | Leitura | `/u/qualquer1` | o mesmo liberado | `qualquer1` | Permitido |
| 5 | Leitura | `/u/outrouid` | o mesmo liberado | `qualquer1` | Negado |
| 6 | Leitura | `/p` | estranho@gmail.com | `qualquer2` | Negado |
| 7 | Leitura | `/acesso/estranho@gmail,com` | estranho@gmail.com | `qualquer2` | Permitido |

Se algum der diferente, não publique: mande um print.

7. Clique em **Publicar**. Abra o site, entre, confira que peças, estampas e mockups aparecem e faça um Salvar. Peça a uma pessoa liberada para fazer o mesmo.
8. **Se algo travar**: volte em Regras, cole as regras guardadas no passo 3 e clique em Publicar. O site guarda uma cópia no computador, então nada se perde.
