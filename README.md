# A Biblioteca de Fitas

Oi, eu sou o Rodrigo Jr, da [Mil e Uma Linhas!](https://mileumalinhas.com.br). Este é o site dos meus contos de terror e do meu podcast. Diferente das vitrines de demonstração que eu faço para mostrar a clientes, este é um **projeto meu de verdade**. As histórias são ficção.

Endereço: https://toshiro01001.github.io/biblioteca-de-fitas/

## O que o site é

Uma biblioteca de fitas. Cada conto é uma fita numerada, guardada num porão cheio de TVs velhas e numa estante. Quem visita escolhe uma fita, lê o conto na tela e pode apertar as teclas de um gravador de verdade (de mentirinha) para ouvir o chiado da fita. Os episódios do podcast vão tocar nesse mesmo gravador quando chegarem.

Hoje a estante tem **uma fita só: a fita 000**, uma nota minha que explica como a biblioteca funciona. Os contos vêm depois.

## Como usar, em passos

1. Abra o site. No topo há uma parede de TVs em chuvisco. A tela acesa em âmbar guarda uma fita: aponte para ela (ou toque, no celular) e ela sai da parede com a etiqueta da fita. Um clique abre a história.
2. Toque em **Entrar no arquivo** para descer até a estante.
3. Toque numa lombada: a ficha ao lado mostra número, título, tipo e tempo de leitura. Em **Ler esta fita**, o conto abre numa página só de leitura, com um contador que gira de 000 a 999 conforme você lê.
4. Em **Voltar para a estante**, você volta onde estava.
5. Em **Ligar o gravador**, aperte tocar, avançar, rebobinar e parar. O chiado é feito pelo próprio navegador, sem arquivo de áudio.
6. Endereço de uma fita: `#/fita/000`. Número que não existe mostra o aviso "Esta fita não está na estante".

## Capturas

| Computador | Celular |
|---|---|
| ![A parede de TVs no computador](docs/capa-desktop.webp) | ![A parede de TVs no celular](docs/capa-celular.webp) |
| ![A estante e a ficha da fita](docs/estante-desktop.webp) | ![Leitura da fita 000](docs/leitura-desktop.webp) |
| ![O rodapé com o nome em pontos](docs/rodape-desktop.webp) | |

## A reforma (09/12/2026)

Eu refiz o visual do site com a criação premium da Mil e Uma Linhas!:

- **Topo:** saiu o porão com uma TV só e entrou uma parede de TVs empilhadas, com neblina e poeira no ar. A composição vem do template Codescan, do GetLayers. As TVs são desenhadas em código e o chuvisco é feito pela placa de vídeo, sem modelo 3D nem vídeo para baixar.
- **O vidro:** a página inteira é vista através de um tubo antigo, com linhas de varredura que sobem devagar e cantos arredondados (do estilo Kumo, do GetLayers).
- **A letra à mão:** as etiquetas das fitas, os riscos embaixo dos títulos, o círculo no número da ficha e as setas são feitos à mão, tortos de propósito (do estilo Hale & Hone, do GetLayers).
- **Rodapé:** o nome "fitas" aparece enorme, impresso em pontos de retícula. O mouse empurra os pontos e o clique solta uma onda (componente Halftone Wordmark Footer, do ProfitizeBuild).
- **Terror:** de tempos em tempos todas as telas perdem o sincronismo, o título treme e se separa em vermelho e azul, e na leitura o contador da fita pula para 666.

Com "reduzir movimento", sem WebGL ou em aparelho lento, o topo mostra uma foto parada da mesma parede e a página funciona inteira.

## Som da interface (19/11/2026)

Eu acrescentei sons discretos de interface com o pacote `uisfx`, personalidade `mechanical` (cliques secos de fita e relé). Há um interruptor **Som** na barra do topo e, no rodapé, o mesmo interruptor com volume. São sons feitos em código: o site não tem nenhum arquivo de áudio (os quatro sons de arquivo que existiam saíram em 09/12/2026). Ele começa **desligado**, não toca sozinho e a escolha fica salva no seu aparelho. Os sons marcam só ações que importam: escolher e abrir uma fita, voltar, próxima, rebobinar e as teclas do gravador. O som de teste do gravador continua separado: só toca quando se aperta Tocar.

## Como funciona por dentro

- **Uma página só, com duas telas.** A estante e a leitura são a mesma página. O endereço depois do `#` decide qual aparece: `#/` é a estante, `#/fita/000` é a leitura. Por isso o GitHub Pages não precisa de nada especial.
- **Os contos são arquivos de texto.** Cada fita tem um `.md` em `fitas/` e uma linha em `fitas/indice.json` (número, título, tipo, data, minutos e resumo). A página lê o índice, desenha a estante e, quando alguém abre uma fita, busca o `.md` dela.
- **Nada do conto vira HTML.** O leitor transforma o texto em parágrafos, títulos e itálicos pela árvore de elementos do React. Assim, mesmo um texto com símbolos estranhos não executa nada.
- **A cena do topo é WebGL2, com three.js.** As TVs, o chão, a neblina e a poeira são desenhados pela placa de vídeo. A cena só é baixada e ligada depois que a página terminou de carregar. Um fiscal mede a fluidez: se o aparelho engasga, ele primeiro tira o brilho e baixa a nitidez; se continuar, troca a cena por uma foto e lembra disso por 7 dias (chave `biblioteca-fitas:cena` no navegador). Sem WebGL ou com "reduzir movimento", a foto entra direto.
- **Cada fita ocupa uma tela.** A página lê `fitas/indice.json` e põe cada fita numa das TVs mais perto do meio, com o número e o título dela. As outras TVs ficam em chuvisco ou apagadas.
- **O som é sintetizado.** O chiado, o zumbido e o murmúrio do gravador são criados na hora pelo navegador (WebAudio). Não há gravação nem arquivo de áudio. Só toca quando a pessoa aperta a tecla.
- **Rolagem suave** com a biblioteca Lenis, desligada com "reduzir movimento".

## Identidade visual, em resumo

Um porão com uma parede de TVs num canal sem sinal e uma estante de fitas. Escuro de verdade. A estética de partida é o Cassette Futurism (aparelhos de fita dos anos 70 e 80), com o Industrial Gothic de apoio. Há dois pontos de cor: o âmbar da tela que guarda uma fita e o vermelho do LED de gravação.

- **Cores:** breu `#07080A`, porão `#0C0E11`, aço `#16191D`, creme de papel velho `#D8D0BD`, o âmbar do tubo `#E08A2C` e o vermelho do LED `#E0241B`.
- **Fontes:** IM Fell DW Pica e IM Fell DW Pica SC nos títulos e no letreiro (com desgaste de tinta velha), Literata no texto dos contos, Courier Prime nas etiquetas e no contador e Covered By Your Grace na letra à mão. Todas livres (SIL OFL) e dentro do próprio site.
- **Assinatura:** o rodapé leva a assinatura M1L! | RTJ, com o RTJ vivo.

## Segurança

A página só carrega coisas do próprio endereço (Content-Security-Policy restritiva), não tem script nem estilo escrito dentro do HTML, não envia nada para lugar nenhum e não tem cookie nem análise de visitas. No navegador ficam só duas escolhas suas: o interruptor de som e, em aparelho lento, a preferência pela foto parada. O relatório está em [`docs/vistoria.md`](docs/vistoria.md).

## Onde ficam os arquivos

- `index.html`, `404.html` e `404.css`: a página e o aviso de fita não encontrada.
- `assets/`: programa, estilo e fontes já compilados. **Não edite à mão.**
- `fitas/`: `indice.json` e um `.md` por conto.
- `fonts/`: as duas fontes da página 404.
- `img/marca/`: a assinatura M1L! | RTJ.
- `img/parede.webp` e `img/parede-celular.webp`: a foto parada da parede de TVs, tirada da própria cena.
- `licencas/`: licenças das bibliotecas e das fontes.
- `tests/site.cjs`: os testes (`node tests/site.cjs`).
- `docs/`: capturas e a vistoria de segurança.

A fonte do site (React) fica num repositório privado. Esta pasta recebe só a página já compilada.

## Para adicionar uma fita

1. Escrever o conto em `fitas/NNN.md` (texto simples, parágrafos separados por linha em branco; `##` para título, `---` para divisória, `> citação`, `*itálico*` e `**negrito**`).
2. Acrescentar uma linha em `fitas/indice.json` com `numero`, `titulo`, `tipo` (`conto`, `episodio` ou `nota`), `data`, `minutos`, `resumo` e `arquivo`.
3. Rodar `node tests/site.cjs` com o site servido e conferir a estante no computador e no celular.

## Testes

`node tests/site.cjs` sobe um servidor local e abre o site em 1280x900, iPhone 13 e 320 px. Confere o console, a rolagem horizontal, textos cortados, a estante e a ficha, a leitura da fita 000, a fita inexistente, as teclas do gravador, o rodapé em pontos, o vidro por cima, a parede de TVs em 3D (ligar, apontar para a tela da fita e abrir), a versão sem WebGL, o "reduzir movimento" e a página 404.
