# Regras de segurança do banco (Firebase Realtime Database)

Arquivo das regras: `database.rules.json`. Ele não muda o site: só vale depois de colado no painel do Firebase.
Revisto para a v149 (17/12/2026): software por empresa. Revisto para a v167 (27/12/2026): planos com limite de acessos travado no banco. Se o site ganhar um caminho novo no banco, as regras precisam ser revistas.

## Quem pode o quê (v149)

E-mail nas chaves: minúsculo, com `,` no lugar de `.`. "Admin" = jottap1605@gmail.com (ou quem estiver em `super`).

| Caminho | O que é | Quem lê | Quem grava |
|---|---|---|---|
| `super/<email>` | administradores gerais | cada pessoa só a própria linha | ninguém pelo site (só no painel) |
| `usuarios/<email>` | de que empresa a pessoa é | a própria pessoa; admin | admin; a responsável da empresa inclui/tira e-mails **só da própria empresa** e não pega e-mail de outra empresa |
| `empresasLista/<id>` | lista de empresas (nome, responsável) | admin | admin; a responsável muda só o nome |
| `empresas/<id>/info` | cadastro, logo, lojas, cartela, escritas prontas, tipografia | quem é da empresa; admin | responsável; admin |
| `empresas/<id>/membros/<email>` | pessoas e o que podem (dona, editor, membro) | quem é da empresa; admin | responsável (não muda a si mesma); admin |
| `empresas/<id>/plano` | plano da empresa (tipo, acessos, vagas a1, a2…) — v167 | quem é da empresa; admin | **só o admin** |
| `empresas/<id>/vaga/<email>` e `empresas/<id>/slot/<vaga>` | que vaga cada pessoa ocupa — v167 | quem é da empresa; admin | responsável; admin. Vaga só existe se estiver no plano; vaga ocupada não troca de dono nem é solta enquanto a pessoa estiver na empresa; com plano, ninguém entra em `membros` sem vaga. Assim a empresa nunca passa do limite, mesmo burlando a tela |
| `empresas/<id>/perfis/<email>` | nome e foto de cada pessoa | quem é da empresa; admin | a própria pessoa; admin |
| `empresas/<id>/p/<chave>/<item>` | padrões da empresa: mockups, estampas, cores, medidas, imagens | quem é da empresa; admin | **criar item novo**: quem é da empresa. **Mudar ou apagar item que já existe**: responsável, editores e admin; quem criou o item também (v171) |
| `alfabetos/<id>` | alfabeto desenhado (imagem das letras) de uma empresa | só quem é da empresa dona do alfabeto; admin | admin |
| `trabalho/<id>/pc`, `fi`, `ma` — v171 | peças salvas, fichas e mapas da empresa | quem é da empresa (o admin **não**, se não for da empresa) | quem é da empresa; só a versão seguinte à que está na nuvem, assinada com o próprio e-mail e a hora do servidor; apagar deixa registro |
| `trabalho/<id>/fh`, `ft` — v171 | folha de cada ficha e fotos das fichas (cada foto uma vez) | quem é da empresa | folha só junto com a ficha; foto não é trocada |
| `trabalho/<id>/au` — v171 | quem criou cada padrão | quem é da empresa | quem está criando o item |
| `u/<uid>/...` | o que está aberto na tela de cada pessoa (`e/<empresa>`) e o trabalho de antes da v171 | só a própria pessoa | só a própria pessoa |
| `acesso`, `editores`, `p` | jeito antigo (antes da v149), fica como cópia de segurança | como antes | como antes |

Tudo fora desta tabela fica fechado. Sem login, ou com e-mail não verificado, não se lê nada.
Uma empresa nunca lê nem grava nada de outra.

Testado num Firebase de mentira (emulador local, `testes/regras-empresa.mjs`): 101 casos, todos como esperado (v171: +34 do trabalho por empresa). Com o site inteiro e duas pessoas: `testes/duas-pessoas.py`.

## Ordem para colocar no ar

1. Colar estas regras no painel (Realtime Database → Regras). Guardar antes as regras atuais num bloco de notas: é assim que se volta atrás.
2. Publicar o site (v149).
3. O administrador abre o site primeiro: a Santacosta é criada na nuvem com tudo o que existe hoje (nada é apagado).
