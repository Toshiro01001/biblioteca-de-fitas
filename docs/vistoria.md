# Vistoria de segurança: A Biblioteca de Fitas

Data: 19/11/2026. Escopo: a página compilada inteira (`index.html`, `404.html`, `404.css`, `assets/`, `fitas/`, `fonts/`, `img/`), os testes e a fonte em React.

## O que foi conferido

- **Política de segurança de conteúdo (CSP)** em `index.html`: `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; media-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'`. Sem `unsafe-inline`, sem `unsafe-eval`, sem origem externa. A página 404 usa `script-src 'none'` e `connect-src 'none'`. O teste automático confere que o console fica limpo (qualquer bloqueio da CSP apareceria como erro).
- **Script e estilo inline:** nenhum `<script>` com código, nenhum `<style>` e nenhum atributo `style` escrito no HTML. As alturas e inclinações das lombadas são propriedades CSS postas pelo React pelo CSSOM, que a CSP permite.
- **Conteúdo dos contos:** o leitor (`texto.jsx`) monta parágrafos, títulos, divisórias, itálico e negrito pela árvore de elementos. Não há `innerHTML`, `dangerouslySetInnerHTML`, `eval`, `new Function` nem `document.write` na fonte. O nome do arquivo de cada fita só é aceito se bater com `^[\w-]+\.md$` e é sempre buscado dentro de `./fitas/`.
- **Nenhum envio de dados.** Não há formulário, `form-action 'none'`, e a página só pede arquivos do próprio endereço.
- **O que fica no navegador:** nada. Não há cookie, `localStorage`, `sessionStorage` nem IndexedDB.
- **Dependências em tempo de execução:** React, React DOM e Lenis, compiladas dentro de `assets/`, e quatro fontes livres (SIL OFL) servidas do próprio site. Licenças em `licencas/`. Sem CDN, sem fonte externa, sem analytics.
- **Links externos:** um só, para https://mileumalinhas.com.br (assinatura do rodapé).
- **Som:** sintetizado pelo navegador (WebAudio) e só começa depois que a pessoa aperta uma tecla. Não há arquivo de áudio nem pedido de microfone.
- **Dados pessoais e segredos:** nenhuma senha, chave, token, e-mail, telefone ou CPF no repositório (busca feita por texto em todos os arquivos versionados). As histórias são ficção.

## Riscos residuais

- O GitHub Pages não permite cabeçalhos HTTP próprios, então a CSP vai em `<meta>`. Ela não cobre `frame-ancestors`: o site poderia ser aberto dentro de um quadro de outro site. Risco baixo: não há login nem dado sensível.
- Os contos serão texto do próprio dono do site. Se um dia forem aceitos textos de terceiros, o leitor continua seguro (nada vira HTML), mas será preciso revisar o conteúdo antes de publicar.
- O mesmo vale para os episódios em áudio: quando chegarem, `media-src 'self'` já os limita a arquivos do próprio site.

## Testes que sustentam esta vistoria

`node tests/site.cjs`: console limpo em 1280x900, iPhone 13, 320 px, com "reduzir movimento" e sem WebGL; sem rolagem horizontal nem texto cortado; estante, ficha, leitura da fita 000, fita inexistente, gravador e página 404.

## Raio-X ProfitizeBuild (19/11/2026, site no ar)

Nota geral 73/100: velocidade 72, celular 100, SEO 86, Pixel 11, privacidade 79. A primeira tela aparece em 1,1 s no 4G, sem salto de layout, com HTTPS, bom contraste, botões fáceis de tocar e nenhuma chave secreta exposta.

Pontos apontados e decisão:

- **Pixel da Meta, Google Analytics:** não instalados de propósito. O site não tem anúncio e a política de segurança bloqueia script de fora. Entram só se o dono pedir (exigiria política de privacidade e ajuste da CSP).
- **Política de privacidade, termos de uso, CNPJ:** não se aplicam por enquanto, porque o site não coleta dado, não vende e não tem formulário. Voltam a valer se isso mudar.
- **JavaScript ocupa 1,4 s no carregamento (médio):** pendente. É a medição em celular simulado, sem placa de vídeo, e o WebGL só liga depois do `load`. Possível melhora: carregar a cena e o som sob demanda.
- **Sem imagem de compartilhamento (og:image) e sem sitemap:** pendentes, a pedido do dono.
- **github.io, redirecionamento http para https e dados estruturados:** o endereço é do GitHub Pages (o https já abre); o domínio próprio fica para quando o dono quiser.

## Terror (19/11/2026)

Efeitos novos: névoa, poeira, falha da TV, sombra, título que corrompe, estática na leitura e som sintetizado. Sem biblioteca nova, sem arquivo de áudio, sem requisição externa, sem script ou estilo inline; a política de segurança (CSP) ficou igual. A estática usa uma imagem `data:` já permitida em `img-src`. Tudo tem versão parada (sem WebGL, "reduzir movimento"). O som só começa depois do toque em "Ligar o gravador". Testes passaram em 1280x900, iPhone 13, 320 px, com "reduzir movimento" e sem WebGL.

## Som da interface (19/11/2026)

Biblioteca nova: `uisfx` 0.4.0 (MIT, licença em `licencas/uisfx-MIT.txt`), compilada dentro do site; os sons são sintetizados no navegador, sem arquivo de áudio e sem requisição externa. A política de segurança (CSP) ficou igual. O áudio só é criado depois de um gesto do usuário e o som começa desligado. A preferência (ligado e volume) fica só no `localStorage` do aparelho, sem dado pessoal. Testes passaram em 1280x900, iPhone 13 e 320 px.

## Sons de cena (19/11/2026)

Quatro arquivos MP3 de cerca de 300 KB no total, em `sons/`, servidos do próprio site: a política de segurança (CSP) não mudou (`media-src 'self'`). Sem requisição externa, sem dado pessoal. Nada é baixado antes de o Som ser ligado e os sons "de fundo" só tocam depois de um gesto do usuário. Licenças: magedu CC BY 4.0, grcekh CC0, newlocknew CC BY-NC 4.0 (uso não comercial), com crédito no rodapé e em `licencas/sons-freesound.txt`. Testes passaram em 1280x900, iPhone 13 e 320 px.

## Reforma com a criação premium (09/12/2026)

Escopo: a parede de TVs do topo, o vidro por cima da página, a letra à mão, o rodapé em retícula e a retirada dos quatro sons de arquivo.

| Item | Situação | O que foi visto |
| --- | --- | --- |
| Política de segurança (CSP) | Bom | Não mudou. Nenhum script nem estilo dentro do HTML. O componente do rodapé vinha com uma `<style>` criada por script; o estilo foi levado para o arquivo de estilo, para a política continuar fechada. |
| Endereços de fora | Bom | Nenhum novo. O three.js, a fonte de letra à mão e as fotos da parede são servidos do próprio site. O único link externo continua sendo o da assinatura. |
| Código de terceiros | Atenção | Entrou o three.js 0.170.0 (licença MIT), carregado só depois que a página abriu, e a fonte Covered By Your Grace (SIL OFL). As licenças estão em `licencas/`. |
| Arquivos de áudio | Melhorou | Saíram os quatro sons do Freesound, a pasta `sons/` e a licença deles. Um desses sons era só para uso não comercial; essa restrição deixou de existir. O site não tem mais arquivo de áudio. |
| Dados no navegador | Bom | `biblioteca-fitas:som` (interruptor e volume) e a nova `biblioteca-fitas:cena` (aparelho lento prefere a foto, por 7 dias). Nada pessoal. |
| Texto tratado como texto | Bom | O título da fita vai para a tela da TV por desenho em canvas e para a etiqueta pelo React. Nada vira HTML. |
| Componentes de terceiros | Bom | Do GetLayers veio a composição do template Codescan e os estilos Kumo e Hale & Hone, reescritos para este site. Do ProfitizeBuild veio o Halftone Wordmark Footer. A fonte desses componentes não está neste repositório; aqui só chega a página compilada. |
| Modelo 3D do Codescan | Não usado | O arquivo do modelo de TV não pôde ser baixado para o ambiente de trabalho. As TVs foram desenhadas em código, o que também deixou a página mais leve. |

Testes: `node tests/site.cjs` passou inteiro em 1280x900, iPhone 13, 320 px, com "reduzir movimento", sem WebGL, na parede de TVs forçada (1366 px e iPhone 13), na fita inexistente e na página 404. O teste roda em placa de vídeo simulada, então a fluidez em aparelho de verdade precisa ser vista pelo dono.

Pendências: o Raio-X fica para depois da publicação; a página 404 ainda não tem o vidro nem a letra à mão.

## Estação refeita do zero (17/12/2026)

Escopo: o site inteiro foi refeito como estação de podcast, com servidor (Supabase), área com login (cabine), gravação pelo microfone e envio de áudio. É a primeira vez que este site conversa com um endereço de fora e guarda dado de conta.

| Item | Situação | O que foi visto |
| --- | --- | --- |
| Política de segurança (CSP) | Atenção | Continua sem script nem estilo dentro do HTML. Mudou em dois pontos: `connect-src` e `media-src` agora aceitam o endereço do servidor da estação, e `media-src` aceita `blob:` para ouvir a gravação antes de enviar. Nenhum outro endereço foi liberado. |
| Chave no código | Bom | A chave que aparece no programa é a chave pública do Supabase, feita para ficar no navegador. A chave secreta do servidor não está neste repositório nem em nenhum arquivo. |
| Quem lê | Bom | Visitante sem conta lê só as fitas marcadas como "no ar". Rascunho não aparece para ninguém além do dono. |
| Quem grava | Bom | Criar, alterar, apagar fita e enviar áudio só funcionam para a conta que está na lista de donos. Essa lista fica num esquema do banco que a internet não enxerga. Testado: visitante sem conta não lê a lista, não chama a função de checagem e não tem permissão de escrita. |
| Erro corrigido no mesmo dia | Corrigido | A primeira regra de leitura chamava a função de checagem também para o visitante sem conta, que não tem permissão para ela. A lista daria erro para o público. A regra foi separada em duas (visitante e conta) antes de qualquer publicação. |
| Aviso do Supabase | Aceito | O verificador do Supabase aponta que a função `sou_dono()` roda com permissão elevada e pode ser chamada por conta logada. É de propósito: ela só responde "sim" ou "não" sobre a própria conta que pergunta. |
| Cadastro aberto | Atenção | Qualquer pessoa consegue criar uma conta pela tela da cabine. A conta nova não grava nada, mas o ideal é o dono desligar o cadastro no painel do Supabase depois de criar a conta dele. |
| Senha | Bom | A senha é digitada pelo dono e vai direto para o Supabase, por HTTPS. A página não guarda a senha. Mínimo de 10 caracteres na criação. |
| Sessão no aparelho | Atenção | A sessão da cabine fica em `biblioteca-fitas:sessao`, no armazenamento do navegador, até tocar em "Sair". Em computador compartilhado, sair ao terminar. |
| Áudio enviado | Bom | Só formatos de áudio, até 50 MB por arquivo, com nome de arquivo gerado pela página. O limite também é cobrado pelo servidor. |
| Texto tratado como texto | Bom | Título, resumo e texto da história entram na tela como texto, nunca como HTML. Uma fita não consegue rodar código na página. |
| Microfone | Bom | Só é pedido quando o dono toca em "Gravar pelo microfone". A gravação fica na memória da aba até ser enviada. |
| Código de terceiros | Atenção | Entraram `@react-spring/web` e `spring-text-engine` 0.1.5 (os dois MIT) para a animação dos títulos. Saíram `lenis`, `uisfx` e duas fontes. O three.js continua. |
| Componentes de terceiros | Bom | Do ProfitizeBuild: "Tipos" (faixa de caracteres) e "Halftone Wordmark Footer". Do GetLayers: a animação de texto "Blur In". A fonte desses componentes não está neste repositório; aqui só chega a página compilada. |
| Plano grátis do servidor | Atenção | 1 GB para os áudios, 50 MB por arquivo, 5 GB de tráfego por mês, e o projeto é pausado depois de uma semana sem uso. Pausado, a lista some e fica só a fita 000. |

Testes: `node tests/site.cjs` passou nas 99 checagens, em 1280x900, iPhone 13 e 320 px, com o servidor simulado. O teste com o servidor de verdade (criar a conta, gravar e publicar uma fita real) ainda precisa ser feito pelo dono, porque o ambiente de construção não alcança o endereço do Supabase.

Pendências: Raio-X depois da publicação; fontes do Inverse; liberar a conta do dono; desligar o cadastro aberto; decidir o que fazer com a pausa do plano grátis.

### Retoque de 17/12/2026: fitas, paleta e mais dois componentes

| Item | Situação | O que foi visto |
| --- | --- | --- |
| Política de segurança (CSP) | Bom | Não mudou. O Card Fan Carousel vinha com uma `<style>` dentro do componente; o CSS foi levado para o arquivo de estilo, para a política continuar fechada. As fotos de exemplo do componente (Unsplash) não entraram: cada cartão é desenhado em código. |
| Código de terceiros | Atenção | Entrou o GSAP 3.15.0. A licença dele não é MIT: é a "Standard no charge license" da GreenSock/Webflow, que libera o uso gratuito, inclusive comercial, com restrições próprias. O aviso está em `licencas/gsap-licenca-padrao.txt`. Entrou também o motor da ferramenta Grain, do GetLayers, copiado sem alteração. |
| Peso da página | Atenção | O programa principal passou de cerca de 57 KB para cerca de 118 KB comprimidos, por causa do GSAP e do react-spring. O chuvisco (13 KB) e o estúdio 3D (130 KB) só são baixados depois que a página já apareceu. |
| Movimento | Bom | Com "reduzir movimento" o chuvisco não liga, os títulos aparecem parados e o topo fica na foto. |
| Estante | Bom | As fitas virgens são só desenho: não são links, não têm história e ficam escondidas de leitor de tela. |

Testes: 110 checagens passaram, com servidor simulado.

### Fonte dos títulos trocada (17/12/2026, noite)

| Item | Situação | O que foi visto |
| --- | --- | --- |
| Fontes | Bom | Os títulos passaram de IM Fell DW Pica para Swarsh Daisy (Regular e Italic). Os dois arquivos são servidos do próprio site, só com os sinais do português (18 KB e 17 KB). Nenhum endereço de fora entrou e a política de segurança não mudou. |
| Licença | Atenção | A Swarsh Daisy veio do pack de fontes do Inverse for Designers. O uso foi liberado pelo criador do Inverse, não pelo autor da fonte. Se o autor reclamar, a fonte é trocada. Nota em `licencas/swarsh-daisy-nota.txt`. |
| Página de erro | Bom | A 404 apontava para um arquivo de fonte que não existia e caía na fonte do aparelho. Agora usa a mesma fonte dos títulos. |

Testes: 110 checagens passaram, com servidor simulado.

### Texturas do Inverse (17/12/2026, noite)

| Item | Situação | O que foi visto |
| --- | --- | --- |
| Arquivos | Bom | Entraram três imagens, todas servidas do próprio site: falha de rastreio entre as seções (10 KB), fita virgem (6 KB) e poeira das capas gravadas (10 KB). Os originais, de até 50 MB, não estão no repositório. |
| Política de segurança | Bom | Não mudou: as imagens são carregadas pelo arquivo de estilo, sem endereço de fora. |
| Leitor de tela | Bom | As duas faixas de rastreio são só enfeite e ficam escondidas de leitor de tela. |
| Licença | Atenção | As texturas vieram do pack do Inverse sem arquivo de licença junto. Vale a mesma regra das fontes: se o autor reclamar, a imagem é trocada. |

Testes: 110 checagens passaram, com servidor simulado.

### Três acertos de acabamento (17/12/2026, noite)

- Título animado: o par "fi" e o par "fl" usam a letra dupla da própria fonte, para o "f" não ficar afastado. O leitor de tela continua lendo o texto original.
- Capas das fitas virgens: a textura ficou mais clara e a tira de fita adesiva subiu para não passar por cima do rótulo.
- Estúdio 3D: a pilha de fitas foi afastada do link "Como a estação funciona". As duas fotos paradas do topo foram refeitas.

Nada disso muda a segurança. Testes: 110 checagens passaram, com servidor simulado.

### Senha esquecida e música de fundo (17/12/2026, noite)

| Item | Situação | O que foi visto |
| --- | --- | --- |
| Senha esquecida | Bom | O pedido vai para o servidor da estação, que manda o e-mail. A tela responde igual para e-mail que existe e que não existe, para ninguém descobrir quem tem conta. A senha nova pede pelo menos 10 caracteres, escrita duas vezes. |
| Chave do link | Bom | O link do e-mail volta para a página com uma chave de uso único depois do "#". A página lê a chave uma vez e apaga do endereço na hora, para ela não ficar no histórico nem ser copiada junto com o link. |
| Link vencido | Bom | Em vez de uma página quebrada, a cabine abre com o aviso de que o link venceu. |
| Painel do servidor | Pendente | O endereço do site precisa estar cadastrado no painel do Supabase (Site URL e Redirect URLs). Enquanto estiver o endereço de fábrica, o link do e-mail cai em `localhost:3000`. O cadastro aberto também continua ligado. |
| Música de fundo | Bom | As músicas saem do próprio site, da pasta `trilha/`. Nenhum endereço de fora entrou e a política de segurança não mudou. Nome de arquivo fora do padrão é ignorado. |
| Guardado no aparelho | Bom | Uma chave nova, `biblioteca-fitas:trilha`, guarda só se a pessoa desligou a música. |
| Licença das músicas | Pendente | A pasta está vazia. As músicas pedidas são do compositor Myuu (uma delas é versão de música de outro autor). Só entram depois de conferida a licença e de o arquivo vir de fonte oficial. |

Testes: 168 checagens passaram, com servidor simulado e uma música de mentira.

## 25/12/2026: painel novo (menu, busca, TV de entrada e página da fita)

O que mudou e o que eu conferi:

- **Nenhum endereço novo de fora.** A política de segurança do `index.html` continua igual: só a própria página e o servidor da estação. A TV de entrada é desenhada aqui mesmo (um quadro pequeno de chuvisco), sem vídeo, sem imagem de fora e sem WebGL.
- **O que fica guardado no navegador.** Uma marca nova, `biblioteca-fitas:entrou`, na memória da visita (`sessionStorage`): diz só que a pessoa já passou pela TV, e some ao fechar a aba. Nada de dado pessoal.
- **Busca.** Roda dentro da página, sobre a lista de fitas que já foi carregada. O que a pessoa digita não vai para servidor nenhum e não fica guardado.
- **Compartilhar.** O botão copia o endereço da fita para a área de transferência. Se o navegador não deixar, o endereço aparece escrito na tela para copiar à mão.
- **Velocidade da voz.** Só muda a velocidade do toca-fitas naquela visita. Não guarda nada.
- **Texto das fitas.** Continua entrando como texto puro: uma fita não consegue rodar código na página.
- **Cabine.** Não mudou. Continua fora do painel, com a mesma entrada e as mesmas regras do servidor.

Testes: `node tests/site.cjs`, 239 de 239 checagens, em 1280 px, iPhone 13 e 320 px, com servidor simulado (nenhuma fita de teste foi gravada no servidor de verdade).

Não conferido: fluidez em aparelho de verdade e o Raio-X do ProfitizeBuild, que roda depois de publicar.

## 25/12/2026 (segunda passada): fotos, chuvisco animado e chiado

O que mudou: a entrada passou a ser a foto de uma TV numa biblioteca, com o chuvisco animado por cima da tela; o topo do início virou a foto de uma fita; as capas viraram a foto de um estojo com o número escrito no rótulo; a TV ganhou som de chiado.

- **Som:** o chiado é feito na hora pelo navegador (ruído branco), sem arquivo de áudio e sem pedir nada à internet. Só começa depois do primeiro toque ou tecla, como os navegadores exigem. Há um botão "som ligado / som desligado" na entrada.
- **O que fica guardado no aparelho:** uma chave nova, `biblioteca-fitas:chiado` (`sim` ou `nao`), só com a escolha do som. Nenhum dado pessoal.
- **Rede e política de segurança:** nenhuma origem nova. As três fotos são servidas pelo próprio site (`img/` e `assets/`). A política de segurança do `index.html` não mudou.
- **Biblioteca 3D:** o three.js saiu da página junto com o estúdio antigo. A página ficou mais leve.
- **Fotos:** geradas por IA no GetLayers, sem pessoa, marca ou lugar de verdade. Nota em `licencas/fotos-nota.txt`.
- **Gancho de teste:** a página expõe `window.__chiado()`, que só responde se há som tocando. Não recebe nem devolve dado.
- **Testes:** 269 de 269, com servidor simulado, em 1280 px, iPhone 13 e 320 px, com "reduzir movimento" e sem WebGL.
- **Não conferido:** fluidez em aparelho de verdade, o volume do chiado em caixa de som real e o Raio-X desta versão.

## 25/12/2026 (terceira passada): a Cabine de Gravação virou estúdio

O que mudou: a cabine ganhou gravação com pausar e finalizar, importação de áudio, linha do tempo com três trilhas (mover, aparar, cortar, duplicar, apagar, desfazer), mesa de volumes, exportação da mixagem em MP3, biblioteca de sons e "Salvar projeto".

- **Quem entra:** nada mudou. A cabine continua atrás do login, e o servidor continua recusando gravação de quem não é o dono. O estúdio só é montado depois que o servidor confirma o dono.
- **O que vai para o servidor:** só o que já ia. O MP3 exportado sobe quando o dono toca em "Pôr no ar" ou "Guardar rascunho", pelo mesmo caminho e com os mesmos limites de antes (50 MB, tipos de áudio aceitos). Nenhuma tabela, pasta ou regra nova no Supabase.
- **O que fica só no aparelho do dono (IndexedDB `biblioteca-fitas-cabine`):** o projeto em andamento (os sons usados e a posição de cada trecho) e a biblioteca de sons. Nada disso é enviado. O teste confere que adicionar sons não gera pedido ao servidor.
- **Sons do pack:** são arquivos pagos, de uso do Rodrigo Jr. Não entram no repositório público nem no servidor; ele mesmo os adiciona pela tela.
- **Microfone:** pedido só quando ele toca em "Gravar"; é solto ao finalizar e ao sair da cabine.
- **Biblioteca nova na página:** lamejs (codificador de MP3, LGPL-3.0), carregado só na hora de exportar, servido do próprio site. Licença em `licencas/`.
- **Política de segurança:** sem mudança. Nenhuma origem nova, nenhum script ou estilo inline.
- **Texto para voz:** não foi ligado. Depende de serviço pago com chave secreta, que não pode ficar numa página pública.
- **Testes:** 350 de 350, com servidor simulado e microfone de mentira, em 1280 px, iPhone 13 e 320 px.
- **Não conferido:** o som de verdade (volume, qualidade do MP3 ao ouvido), gravação em iPhone real, projetos longos (acima de 20 minutos) e o Raio-X desta versão.

## 25/12/2026 (quarta passada): fontes novas e cabine mais perto do mockup

- **Fontes:** saíram Swarsh Daisy e Courier Prime. Entraram Foramte (títulos), Grift (tela), Morguns Condensed (números) e SA Yesenin (etiqueta, só maiúsculas e números), todas do pack do Inverse, servidas do próprio site. A Literata continua no texto das histórias. Nota em `licencas/fontes-inverse-nota.txt`. Ressalva antiga que continua valendo: a liberação veio do criador do Inverse, não do autor de cada fonte.
- **Fotos novas na cabine:** microfone, fitas ao fundo e etiqueta, geradas por IA no GetLayers, sem marca, pessoa ou lugar de verdade. Servidas do próprio site.
- **Monitoramento:** chave nova que deixa o dono se ouvir enquanto grava. Fica desligada por padrão e o som não sai do aparelho.
- **Soltar arquivos na linha do tempo:** os arquivos são lidos no navegador, como na importação. Nada é enviado.
- **Política de segurança:** sem mudança. Nenhuma origem nova.
- **Correção achada na vistoria:** o menu "Mais opções" ficava atrás dos painéis e, no celular, saía da tela. Corrigido e coberto por teste.
- **Testes:** 365 de 365.
- **Não conferido:** o som de verdade, aparelho real e o Raio-X desta versão.

## 25/12/2026 (quinta passada): vistoria pelas listas de lançamento e correções

Vistoria completa contra três listas de lançamento (segurança, LGPD e operação). Resultado: nenhuma falha grave, 6 pontos médios e 8 leves. O relatório em PDF foi entregue ao Rodrigo Jr. O que foi corrigido nesta passada:

- **Rascunho em pasta fechada.** Novo balde `rascunhos` no Supabase, privado, com as mesmas travas do balde `fitas` (só o dono envia, troca, apaga e ouve). O áudio de uma fita fora do ar fica nele. Ao pôr no ar ou tirar do ar, a cabine copia o áudio para a pasta certa e só depois apaga da antiga. Antes, o áudio de um rascunho podia ser aberto por quem tivesse o endereço exato.
- **Áudio trocado não sobra mais no servidor.** Ao enviar um áudio novo para uma fita que já tinha um, o antigo é apagado.
- **Cópia de segurança.** Botão na cabine que baixa um arquivo com o texto e os dados de todas as fitas e, em seguida, cada áudio. Vai para a pasta de downloads do aparelho; nada é enviado.
- **Página de privacidade** (`#/privacidade`), com link no rodapé: o que fica no aparelho, quem hospeda, o que a cabine guarda e o contato.
- **Aviso de IA** na página Sobre: as fotos foram geradas por inteligência artificial.
- **Busca e compartilhamento:** `sitemap.xml`, endereço canônico, imagem do link (1200 x 630) e `robots.txt` (este só passa a valer com domínio próprio, porque o site mora numa subpasta).
- **Ferramenta de construção:** Vite atualizado para a versão 8; `npm audit` com 0 alertas, inclusive nos pacotes de desenvolvimento. Saíram os pacotes three e Courier Prime, que não eram mais usados.
- **Testes sozinhos:** `.github/workflows/testes.yml` roda os testes a cada envio.
- **Visita automática:** `.github/workflows/acordar.yml` pede a lista de fitas ao Supabase duas vezes por semana, com a chave pública, para o projeto grátis não pausar.
- **Testes:** 390 de 390.

Continua com o Rodrigo Jr (painéis que só ele alcança): fechar o cadastro aberto no Supabase, ligar a proteção contra senha vazada, conferir os limites de tentativa de login e marcar "Enforce HTTPS" no GitHub Pages.

Não conferido: o caminho da pasta fechada contra o servidor de verdade (os testes usam servidor simulado; as regras do balde foram criadas e lidas pelo conector), e se a visita automática basta para o Supabase não pausar (é o método usual, mas a regra é dele).
