# A Biblioteca de Fitas

Oi, eu sou o Rodrigo Jr, da [Mil e Uma Linhas!](https://mileumalinhas.com.br). Este é o site do meu podcast de histórias de terror. Diferente das vitrines de demonstração que eu faço para mostrar a clientes, este é um **projeto meu de verdade**. As histórias são ficção.

Endereço: https://toshiro01001.github.io/biblioteca-de-fitas/

## O que o site é

Uma estação de rádio que só toca de madrugada, em preto fosco, verde acinzentado e um toque de roxo. Cada história é uma fita numerada: algumas têm voz e tocam aqui mesmo, outras são só texto. No topo há um estúdio vazio, com um gravador de rolo, a luz NO AR acesa e uma porta no fundo. De vez em quando a imagem falha.

## O painel (desde 25/12/2026)

O desenho segue o mockup que eu fiz: menu ao lado, busca em cima e a fita em destaque.

- **A TV de entrada.** Quem chega pela página inicial vê uma TV em chuvisco. Tocar na tela liga o nome da estação e abre o site. Aparece uma vez por visita; quem chega por um link direto de fita não passa por ela.
- **O menu.** Início, Episódios (as fitas com voz), Arquivos (as fitas só de texto) e Sobre. No computador fica na coluna da esquerda; no celular vira quatro botões no pé da tela.
- **A busca.** Procura pelo nome, pelo número ou pela sinopse da fita, sem ligar para maiúsculas nem acentos.
- **A entrada.** A foto de uma TV de tubo ligada numa biblioteca escura. O chuvisco da tela é animado de verdade, a luz no chão pisca junto e a cena se mexe de leve com o mouse. O primeiro toque liga o chiado (feito na hora, sem arquivo de som), e o botão "som ligado" no canto desliga. Tocar na TV mostra o nome da estação e abre o painel.
- **O início.** No topo, a foto de uma fita com o selo "podcast", o nome, a chamada e o botão de ouvir. Embaixo vêm as últimas fitas em cartões e a estante em leque. As capas são a foto de um estojo de fita, com o número e o título escritos no rótulo.
- **A Cabine de Gravação** (`#/cabine`, só para o dono). Um estúdio dentro do navegador: gravar pelo microfone (com pausar e finalizar), importar áudio, montar a fita numa linha do tempo de três trilhas (Narração, Música de fundo e Efeitos sonoros), ajustar os volumes e exportar tudo misturado em MP3. A ficha da fita, logo abaixo, põe no ar. "Salvar projeto" e a biblioteca de sons ficam guardados só no aparelho de quem grava.
- **Privacidade** (`#/privacidade`). O que o site guarda e o que não guarda. Resumo: nada de quem visita, sem cookies e sem contador de visitas.
- **A página da fita.** Capa, título, botão de ouvir, voltar 15 s, avançar 30 s, velocidade (1x, 1,25x, 1,5x e 0,75x) e a régua do tempo. Duas abas: Sobre (a sinopse) e Texto (a história escrita). O botão redondo copia o link.
- **O toca-fitas.** No computador fica no pé do menu; no celular, logo acima dos botões.

Só entra o que existe de verdade: não há coleção, comentário, número de episódio nem ouvinte inventado.

## Como ouvir, em passos

1. Abra o site e desça até **As fitas**. As fitas ficam abertas em leque, como numa estante: as gravadas no meio, as virgens guardando lugar.
2. Toque em **Ouvir**. Uma barra aparece embaixo da tela, com o botão de pausar, o tempo e a régua.
3. A barra continua ali enquanto você passeia pela página. Os botões −15 e +30 voltam e avançam a história.
4. Toque no título de uma fita para abrir a página dela. O texto da história aparece abaixo do gravador, quando ela tem texto.
5. O endereço de uma fita é `#/fita/001`. Número que não existe mostra um aviso.

## A cabine (só para quem grava)

Em `#/cabine` fica a área do dono da estação. Ali eu entro com e-mail e senha, gravo pelo microfone ou anexo um arquivo, escrevo o título e o texto e toco em **Pôr no ar**. A fita aparece na lista na mesma hora. Também dá para guardar rascunho, tirar do ar e apagar.

Qualquer pessoa consegue abrir a tela da cabine, mas só a conta liberada no servidor grava. A trava fica no servidor, não na página.

## Capturas

| Computador | Celular |
|---|---|
| ![O estúdio no computador](docs/capa-desktop.webp) | ![O estúdio no celular](docs/capa-celular.webp) |
| ![A página de uma fita, com o gravador e a barra](docs/fita-desktop.webp) | ![A página de uma fita no celular](docs/fita-celular.webp) |
| ![A estante de fitas em leque](docs/estante-desktop.webp) | ![A estante no celular](docs/estante-celular.webp) |
| ![A falha de rastreio que separa as seções](docs/rastreio-desktop.webp) | |
| ![O botão da trilha de fundo, acima do toca-fitas](docs/trilha-desktop.webp) | ![A trilha no celular](docs/trilha-celular.webp) |
| ![A cabine de gravação](docs/cabine-desktop.webp) | |
| ![A faixa de caracteres](docs/caracteres-desktop.webp) | |
| ![O rodapé com o nome em pontos](docs/rodape-desktop.webp) | |

A fita 001 que aparece nas capturas é de teste e não existe no site.

## Como funciona por dentro

- **Página:** React, compilada. `index.html` carrega o programa, o estilo e as fontes de `assets/`. Esses arquivos são gerados: não edite à mão. A fonte fica num repositório privado e um comando compila e copia para cá.
- **Servidor das fitas:** Supabase (banco e arquivos de áudio). A página lê a lista de fitas que estão no ar e toca o áudio direto de lá. A chave que aparece no código é pública de propósito: quem protege os dados são as regras do banco.
- **Fita 000:** mora na própria página (`fitas/`), então aparece mesmo se o servidor cair.
- **Fotos:** a TV na biblioteca, a fita do topo e o estojo das capas foram geradas por IA no GetLayers (nota em `licencas/fotos-nota.txt`). O estúdio 3D feito em código e o three.js saíram em 25/12/2026.
- **Estante em leque:** componente "Card Fan Carousel", do ProfitizeBuild, com GSAP. Cada cartão é a capa de uma fita, desenhada em código. Por cima passa o chuvisco "VHS tracking", da ferramenta Grain do GetLayers.
- **Faixa de caracteres:** componente "Tipos", do ProfitizeBuild, em WebGL2 puro.
- **Títulos:** animação "Blur In", do GetLayers, com a biblioteca `spring-text-engine`.
- **Rodapé:** o nome em pontos (Halftone Wordmark Footer, do ProfitizeBuild) e a assinatura M1L! | RTJ.

## O que fica guardado no seu aparelho

- `biblioteca-fitas:cena`: se o aparelho prefere a foto parada (por 7 dias). Nada pessoal.
- `biblioteca-fitas:sessao`: só para quem entra na cabine. Guarda a sessão até sair.

Quem só ouve não deixa dado nenhum.

## Testes

```
node tests/site.cjs
```

O teste sobe um servidor local, abre o site em 1280x900, iPhone 13 e 320 px e faz 110 checagens: lista, toca-fitas, página da fita, cabine (entrar, gravar pelo microfone, pôr no ar), conta que não é dona, servidor fora do ar, estúdio 3D, versão sem WebGL, "reduzir movimento", rodapé e página 404. O servidor das fitas é simulado dentro do teste: ele não toca no servidor de verdade.

## Licenças

As licenças das bibliotecas e das fontes que vão dentro da página estão em `licencas/`: React, react-spring, spring-text-engine, GSAP, lamejs e Literata.

As capas das fitas e a faixa que separa as seções usam três texturas do pack do Inverse for Designers, em versões reduzidas (nota em `licencas/texturas-inverse-nota.txt`).

As fontes do site vieram do pack do Inverse for Designers, assinatura minha: Foramte nos títulos, Grift nos botões e textos de tela, Morguns Condensed nos números e SA Yesenin na etiqueta da cabine. Elas não são de licença aberta: a nota está em `licencas/fontes-inverse-nota.txt` e os arquivos não devem ser copiados para outro projeto. O texto das histórias usa a Literata, de licença aberta.

## Segurança

A vistoria de segurança está em [`docs/vistoria.md`](docs/vistoria.md).

## Música de fundo

A estação pode tocar música de fundo enquanto a pessoa passeia pelo site. Hoje a pasta está vazia, então nada toca e o botão nem aparece.

Como funciona quando há música:

- A música só começa depois do primeiro toque ou clique na página. Nenhum navegador deixa um site começar a tocar sozinho.
- As faixas saem em ordem sorteada.
- Quando uma fita começa a tocar, a música abaixa. Quando a fita para, ela volta.
- O botão "trilha", no canto de baixo, liga e desliga. A escolha fica guardada no aparelho.
- Na cabine a música fica muda, para não vazar na gravação.

Para colocar uma música:

1. Ponha o arquivo (MP3, M4A, OGG ou WAV) na pasta `trilha/`.
2. Abra `trilha/indice.json` e acrescente uma linha com o nome do arquivo, o título e o autor:

```json
[
  { "arquivo": "nome-do-arquivo.mp3", "titulo": "Nome da música", "autor": "Nome do autor" }
]
```

O nome do autor aparece no rodapé, como crédito. Só coloque música que você pode usar: sua, de licença aberta ou com autorização do autor.

## Esqueci a senha da cabine

Na tela da cabine, toque em **Esqueceu a senha?**, escreva o e-mail da conta e toque em **Mandar o link**. O servidor envia um e-mail com um link que vale por 1 hora e só funciona uma vez. O link abre a tela **Senha nova**: escreva a senha duas vezes e a cabine abre.
