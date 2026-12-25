# A Biblioteca de Fitas

Site do podcast de histórias de terror do Rodrigo Jr, em React compilado (projeto dele de verdade, não é vitrine fictícia). Refeito do zero em 17/12/2026 como uma estação: o topo era um estúdio em WebGL (desde 25/12/2026 é a foto de uma fita), as fitas tocam numa barra fixa e a cabine (`#/cabine`) grava e publica. Desde 25/12/2026 a cabine é um estúdio: gravar, importar, linha do tempo com três trilhas (Narração, Música de fundo, Efeitos sonoros), mesa de volumes, exportar a mixagem em MP3 e uma biblioteca de sons que fica só no navegador do dono. Desde 25/12/2026 o site abre com a foto de uma TV em chuvisco (animada, com chiado que o visitante pode desligar) e tem um painel: menu (Início, Episódios, Arquivos, Sobre), busca e página da fita com abas. Chega aqui já compilado: `index.html` carrega o programa, o estilo e as fontes de `assets/` (arquivos compilados, não edite à mão). A fonte fica no repositório privado `mil-e-uma-linhas-conteudo`, em `vitrines-fonte/biblioteca-fitas/`, e `node publicar.mjs` compila e copia para cá. As fitas com voz moram no Supabase (banco e áudios; regras em `servidor/banco.sql`, na fonte): áudio de fita no ar no balde público `fitas`, áudio de rascunho no balde privado `rascunhos`. Em `.github/workflows/` ficam os testes automáticos e a visita que mantém o Supabase acordado. A fita 000 fica em `fitas/`. A página de erro está em `404.html` e `404.css`, as licenças em `licencas/`, os testes em `tests/site.cjs` e a vistoria em `docs/`. Veja o `README.md`.

## Regras de trabalho

- Responda em português do Brasil, sem travessões, e chame o dono de Rodrigo Jr.
- Altere só o que foi pedido. Publicar ou fazer merge no `main` depende de pedido dele.
- Toda função criada ou alterada precisa funcionar também no celular. Teste a versão mobile, não só a de computador (`node tests/site.cjs` com o site servido na pasta acima).
- Ao criar ou alterar o site, explique como ele funciona.
- Ao terminar uma alteração, entregue a mensagem de commit em dois blocos rotulados: "Título" (até 50 caracteres) e "Descrição" (estendida, com exatamente o que foi feito).
- Entregue arquivos soltos, nunca em `.zip`.
- O repositório é público: não coloque senhas, chaves secretas nem dados pessoais em arquivos versionados.
- Sem CDN, sem fonte externa, sem analytics, sem script ou estilo inline: a Content-Security-Policy do `index.html` é restritiva e deve continuar assim. O único endereço de fora liberado é o do servidor da estação.
- A chave do Supabase que aparece no programa é a pública. A chave secreta nunca entra em arquivo.
- Todo efeito precisa ter versão parada: a página funciona inteira sem WebGL, no celular e com "reduzir movimento". Som só depois de um toque do visitante, sempre com botão de desligar.
- As fotos da TV, da fita do topo e do estojo das capas foram geradas por IA no GetLayers (nota em `licencas/fotos-nota.txt`). Ao trocar, mantenha o tamanho e confira o lugar da tela da TV em `.tv` e `.tv-tela`, no estilo da fonte.
- Os sons da biblioteca da cabine (pack pago do Rodrigo Jr) e o projeto em andamento ficam no IndexedDB do navegador dele. Nunca coloque arquivo do pack neste repositório nem no servidor.
- As histórias são do Rodrigo Jr. Não invente história nem publique texto ou áudio dele sem pedido. O teste usa servidor simulado: não grave fita de teste no servidor de verdade.
- O rodapé leva a assinatura M1L! | RTJ com o RTJ vivo (`img/marca/`). Não redesenhe as duas marcas.
