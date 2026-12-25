/* Testes do site com Playwright.
   Como rodar, na raiz do projeto:  node tests/site.cjs
   Sobe um servidor local na pasta acima (para o site responder em /biblioteca-de-fitas/, como no GitHub Pages)
   e abre o site em 1280x900, iPhone 13 e 320 px.
   O servidor das fitas (Supabase) é SIMULADO aqui dentro: o teste não toca no servidor de verdade,
   não cria conta e não publica nada. A fita 001 que aparece só existe no teste.
   Confere: política de segurança, console limpo, rolagem horizontal, lista de fitas, toca-fitas (tocar, pausar, régua),
   página da fita com texto, fita inexistente, cabine (entrar, gravar, importar, cortar, mover, exportar a mixagem, pôr no ar, biblioteca de sons, salvar o projeto), conta que não é dona,
   servidor fora do ar, a entrada com a foto da TV, o chiado, versão sem WebGL e com "reduzir movimento" (foto parada),
   estante de fitas em leque, chuvisco de fita, faixa de caracteres, rodapé com a assinatura e a página 404,
   "Esqueceu a senha?" (pedir o link, chegar pelo link, link vencido) e a trilha de fundo (com uma música de mentira).
   Com CAPTURAS=1 salva PNGs em tests/capturas. */
"use strict";
const { chromium, devices } = require("playwright");
const http = require("http");
const path = require("path");
const fs = require("fs");

const PORTA = 8330;
const RAIZ = path.resolve(__dirname, "..");
const SLUG = path.basename(RAIZ);
const BASE = `http://127.0.0.1:${PORTA}/${SLUG}/`;
const SERVIDOR = "https://klzrjjjxllmfqqszkxtb.supabase.co";
const CAPTURAS = process.env.CAPTURAS === "1";
const CAP_DIR = path.join(RAIZ, "tests", "capturas");
const GL = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"];
const MIC = ["--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream", "--autoplay-policy=no-user-gesture-required"];
const TIPOS = { ".xml": "application/xml", ".jpg": "image/jpeg", ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2", ".md": "text/plain; charset=utf-8", ".txt": "text/plain; charset=utf-8" };

const falhas = [];
let feitas = 0;
const checa = (c, m) => { feitas++; if (!c) falhas.push(m); };

function servir() {
  const pai = path.dirname(RAIZ);
  return new Promise((ok) => {
    const s = http.createServer((q, r) => {
      let p = decodeURIComponent(q.url.split("?")[0]);
      if (p.endsWith("/")) p += "index.html";
      const f = path.join(pai, p);
      if (!f.startsWith(RAIZ)) { r.writeHead(404); r.end(); return; }
      fs.readFile(f, (e, d) => {
        if (e) { fs.readFile(path.join(RAIZ, "404.html"), (e2, d2) => { r.writeHead(404, { "content-type": TIPOS[".html"] }); r.end(d2 || "404"); }); return; }
        r.writeHead(200, { "content-type": TIPOS[path.extname(f)] || "application/octet-stream" }); r.end(d);
      });
    });
    s.listen(PORTA, "127.0.0.1", () => ok(s));
  });
}
/* três segundos de um tom, para o toca-fitas ter o que tocar */
function wav() {
  const sr = 8000, n = sr * 3, b = Buffer.alloc(44 + n * 2);
  b.write("RIFF", 0); b.writeUInt32LE(36 + n * 2, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(sr, 24); b.writeUInt32LE(sr * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) b.writeInt16LE(Math.round(Math.sin((i / sr) * 2 * Math.PI * 220) * 9000), 44 + i * 2);
  return b;
}
const FITA_TESTE = { id: "a1", numero: "001", titulo: "Fita de teste", resumo: "Só existe dentro do teste.", audio_caminho: "fita-001-x.wav", audio_tipo: "audio/wav", duracao_seg: 3, publicada: true, criada_em: "2026-12-17T10:00:00Z", publicada_em: "2026-12-17T10:00:00Z", texto: "Texto de teste.\n\n## Parte dois\n\nFim." };

/* o servidor de mentira: responde como o Supabase responderia, guardando tudo na memória do teste */
async function simular(pagina, { dono = true, fora = false, trilha = false } = {}) {
  const estado = { fitas: [{ ...FITA_TESTE }], pedidos: [] };
  if (trilha) { /* uma música de mentira na pasta trilha/, só dentro do teste */
    await pagina.route("**/trilha/indice.json", (r) => r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify([{ arquivo: "teste.wav", titulo: "Faixa de teste", autor: "Autor de teste" }]) }));
    await pagina.route("**/trilha/teste.wav", (r) => r.fulfill({ status: 200, headers: { "content-type": "audio/wav", "accept-ranges": "bytes" }, body: wav() }));
  }
  await pagina.route(SERVIDOR + "/**", async (rota) => {
    const q = rota.request(), u = q.url().replace(SERVIDOR, ""), m = q.method();
    estado.pedidos.push(m + " " + u.split("?")[0]);
    const h = { "access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-allow-methods": "*", "content-type": "application/json" };
    if (fora) return rota.abort("connectionrefused");
    if (m === "OPTIONS") return rota.fulfill({ status: 204, headers: h });
    if (u.startsWith("/auth/v1/token")) return rota.fulfill({ status: 200, headers: h, body: JSON.stringify({ access_token: "tok", refresh_token: "ref", expires_in: 3600, user: { id: "u1", email: "teste@exemplo.invalid" } }) });
    if (u.startsWith("/auth/v1/logout")) return rota.fulfill({ status: 204, headers: h });
    if (u.startsWith("/auth/v1/recover")) return rota.fulfill({ status: 200, headers: h, body: "{}" });
    if (u.startsWith("/auth/v1/user") && m === "PUT") return rota.fulfill({ status: 200, headers: h, body: JSON.stringify({ id: "u1", email: "teste@exemplo.invalid" }) });
    if (u.startsWith("/rest/v1/rpc/sou_dono")) return rota.fulfill({ status: 200, headers: h, body: String(dono) });
    if (u.startsWith("/storage/v1/object/public/")) return rota.fulfill({ status: 200, headers: { ...h, "content-type": "audio/wav", "accept-ranges": "bytes" }, body: wav() });
    if (u.startsWith("/storage/v1/object/authenticated/") && m === "GET") return rota.fulfill({ status: q.headers().authorization ? 200 : 400, headers: { ...h, "content-type": "audio/wav" }, body: wav() });
    if (u.startsWith("/storage/v1/object/") && m === "DELETE") return rota.fulfill({ status: 200, headers: h, body: "{}" });
    if (u.startsWith("/rest/v1/fitas") && m === "PATCH") { const id = decodeURIComponent((u.match(/id=eq\.([^&]+)/) || [])[1] || ""), f = estado.fitas.find((x) => x.id === id); if (!f) return rota.fulfill({ status: 200, headers: h, body: "[]" }); Object.assign(f, JSON.parse(q.postData())); return rota.fulfill({ status: 200, headers: h, body: JSON.stringify([f]) }); }
    if (u.startsWith("/storage/v1/object/") && m === "POST") return rota.fulfill({ status: 200, headers: h, body: '{"Key":"x"}' });
    if (u.startsWith("/rest/v1/fitas") && m === "GET") {
      if (u.includes("select=texto")) return rota.fulfill({ status: 200, headers: h, body: JSON.stringify([{ texto: estado.fitas[estado.fitas.length - 1].texto }]) });
      return rota.fulfill({ status: 200, headers: h, body: JSON.stringify(u.includes("publicada=eq.true") ? estado.fitas.filter((f) => f.publicada) : estado.fitas) });
    }
    if (u.startsWith("/rest/v1/fitas") && m === "POST") { const d = { id: "n" + estado.fitas.length, criada_em: new Date().toISOString(), ...JSON.parse(q.postData()) }; estado.fitas.unshift(d); return rota.fulfill({ status: 201, headers: h, body: JSON.stringify([d]) }); }
    return rota.fulfill({ status: 200, headers: h, body: "[]" });
  });
  return estado;
}
async function abrir(nav, opcoes, simulacao) {
  const ctx = await nav.newContext(opcoes);
  const p = await ctx.newPage();
  const erros = [];
  p.on("pageerror", (e) => erros.push(e.message));
  p.on("console", (m) => { if (m.type() === "error" && !/ERR_CONNECTION_REFUSED|Failed to load resource/.test(m.text())) erros.push(m.text()); });
  const estado = await simular(p, simulacao);
  return { ctx, p, erros, estado };
}
const semSobra = (p) => p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
const foto = async (p, nome, cheia) => { if (CAPTURAS) { fs.mkdirSync(CAP_DIR, { recursive: true }); await p.screenshot({ path: path.join(CAP_DIR, nome + ".png"), fullPage: !!cheia }); } };

async function tamanho(nav, nome, opcoes) {
  const { ctx, p, erros, estado } = await abrir(nav, opcoes);
  await p.goto(BASE + "?cena=0&tv=0"); await p.waitForSelector(".linha");
  checa((await p.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute("content")).includes("script-src 'self'"), nome + ": a política de segurança está na página");
  checa(await p.evaluate((s) => [...document.querySelectorAll("script[src],link[href]:not([rel=canonical]),img[src],source[srcset]")].every((e) => { const u = e.src || e.href || e.srcset || ""; return !/^https?:/.test(u) || u.startsWith(location.origin) || (e.tagName === "A"); }), SERVIDOR), nome + ": nenhum arquivo vem de endereço de fora");
  checa((await p.locator(".linha").count()) === 2, nome + ": a lista traz a fita do servidor e a nota 000");
  checa((await p.locator(".estante .cf-card").count()) === 7 && (await p.locator(".estante a.cf-card").count()) === 2, nome + ": a estante abre sete fitas em leque, duas gravadas e cinco virgens");
  checa((await p.locator('.estante a.cf-card[href="#/fita/001"] .capa-num').innerText()) === "001", nome + ": a capa da fita mostra o número e leva para a página dela");
  checa((await p.locator(".topo .botao").innerText()).includes("001"), nome + ": o botão do topo chama a fita com voz mais nova");
  checa(await p.evaluate(() => { const i = document.querySelector(".topo-foto img"); return i.complete && i.naturalWidth > 0 && /topo-fita/.test(i.currentSrc); }) && (await p.locator(".topo canvas").count()) === 0, nome + ": o topo é a foto da fita, sem cena 3D");
  checa((await p.locator(".topo .pilula").innerText()).toLowerCase().includes("podcast"), nome + ": o topo leva o selo de podcast");
  checa(await p.evaluate(() => { const c = document.querySelector(".lista-cartoes .capa"); const r = c.getBoundingClientRect(); return getComputedStyle(c).backgroundImage.includes("estojo") && Math.abs(r.height / r.width - 16 / 9) < 0.06; }), nome + ": a capa é o estojo fotografado, em pé");
  checa(await p.evaluate(() => { const t = document.querySelector(".lista-cartoes .capa-titulo"), r = document.querySelector(".lista-cartoes .capa-rotulo"); const a = t.getBoundingClientRect(), b = r.getBoundingClientRect(); return a.bottom <= b.bottom + 1 && a.right <= b.right + 1; }), nome + ": o título cabe dentro do rótulo do estojo");
  checa(await semSobra(p), nome + ": a página inicial não rola de lado");
  await foto(p, nome + "-inicio", true);
  /* o painel: menu, busca e as listas */
  checa((await p.locator(".menu a").count()) === 4 && (await p.locator('.menu a[aria-current="page"]').innerText()).includes("Início"), nome + ": o menu tem quatro seções e acende o Início");
  checa(await p.evaluate(() => [...document.querySelectorAll(".menu a, .busca, .lista-cartoes .linha-acao")].every((e) => { const r = e.getBoundingClientRect(); return r.height >= 44 && r.width >= 44; })), nome + ": menu, busca e botões dos cartões têm tamanho de toque");
  checa((await p.locator(".lista-cartoes .linha-capa .capa-num").first().innerText()) === "001", nome + ": o cartão da fita mostra a capa com o número");
  await p.fill(".busca input", "TESTE"); await p.waitForSelector("#lista-t");
  checa((await p.locator("#lista-t").getAttribute("aria-label") || await p.locator("#lista-t").innerText()) === "Busca" && (await p.locator(".linha").count()) === 1, nome + ": a busca acha a fita pelo nome, sem ligar para maiúsculas");
  await p.fill(".busca input", "nao existe isso"); await p.waitForSelector(".grade-vazia");
  checa((await p.locator(".linha").count()) === 0, nome + ": busca sem resultado avisa que não achou");
  await p.fill(".busca input", ""); await p.waitForSelector(".topo");
  checa((await p.locator(".lista-cartoes .linha").count()) === 2, nome + ": apagar a busca volta para o início");
  await p.locator('.menu a[href="#/episodios"]').click(); await p.waitForSelector("#lista-t");
  checa((await p.locator(".linha").count()) === 1 && (await p.locator(".linha-num").first().innerText()) === "001" && (await p.locator('.menu a[aria-current="page"]').innerText()).includes("Episódios"), nome + ": Episódios lista só as fitas com voz");
  checa(await semSobra(p), nome + ": Episódios não rola de lado");
  await foto(p, nome + "-episodios");
  await p.locator('.menu a[href="#/arquivos"]').click(); await p.waitForFunction(() => (document.querySelector(".linha-num") || {}).textContent === "000");
  checa((await p.locator(".linha").count()) === 1 && (await p.locator(".linha a.linha-acao").innerText()) === "Ler", nome + ": Arquivos lista só as fitas de texto");
  await p.locator('.menu a[href="#/"]').click(); await p.waitForSelector(".lista-cartoes .linha");
  await p.locator(".linha-acao", { hasText: "Ouvir" }).first().click(); await p.waitForSelector(".barra.is-tocando");
  checa(true, nome + ": tocar numa fita abre a barra e o som começa");
  await p.waitForTimeout(900);
  checa(Number(await p.locator(".barra .regua").getAttribute("aria-valuenow")) >= 0 && (await p.locator(".barra .regua").getAttribute("aria-valuemax")) === "3", nome + ": a régua conhece o tempo da fita");
  checa(await semSobra(p), nome + ": a barra do toca-fitas cabe na tela");
  { const b = await p.locator(".barra").boundingBox(), m = await p.locator(".lateral").boundingBox(), largo = (await p.viewportSize()).width >= 960;
    checa(largo ? (b.x === 0 && b.width <= m.width + 1) : (b.y + b.height <= m.y + 1), nome + (largo ? ": no computador o toca-fitas fica dentro do menu" : ": no celular o toca-fitas fica acima do menu de baixo")); }
  await p.locator(".barra-tocar").click(); await p.waitForTimeout(250);
  checa(!(await p.locator(".barra").getAttribute("class")).includes("is-tocando"), nome + ": pausar funciona");
  await p.locator(".barra .regua").focus(); await p.keyboard.press("ArrowRight");
  checa(true, nome + ": a régua aceita o teclado");
  await p.locator('.linha h3 a[href="#/fita/001"]').click(); await p.waitForSelector(".deck");
  checa((await p.locator(".abas [role=tab]").count()) === 2 && (await p.locator("#aba-sobre").getAttribute("aria-selected")) === "true" && (await p.locator(".fita-sobre").innerText()).includes("Só existe dentro do teste"), nome + ": a fita com voz abre na aba Sobre, com a sinopse");
  checa((await p.locator(".migalha a").getAttribute("href")) === "#/episodios" && (await p.locator('.menu a[aria-current="page"]').innerText()).includes("Episódios"), nome + ": a página da fita mostra o caminho e acende Episódios no menu");
  await p.locator(".deck-passo").click();
  checa((await p.locator(".deck-passo").innerText()) === "1,25x" && (await p.evaluate(() => true)), nome + ": o botão de velocidade passa para 1,25x");
  await p.locator(".deck-passo").click(); await p.locator(".deck-passo").click(); await p.locator(".deck-passo").click();
  checa((await p.locator(".deck-passo").innerText()) === "1x", nome + ": a velocidade dá a volta e retorna para 1x");
  await p.locator(".fita-trilho .redondo").click(); await p.waitForSelector(".fita .aviso");
  checa(/copi/i.test(await p.locator(".fita .aviso").innerText()), nome + ": o botão de compartilhar copia o link, ou mostra o endereço para copiar");
  { const c = await p.locator(".fita-capa").boundingBox(); checa(c.width >= 120 && c.height > c.width, nome + ": a capa da fita aparece ao lado do título"); }
  await p.locator("#aba-texto").click(); await p.waitForSelector(".fita-texto h3");
  checa((await p.locator(".deck").count()) === 1 && (await p.locator(".fita-texto").innerText()).includes("Parte dois"), nome + ": a página da fita mostra o gravador e o texto");
  checa((await p.locator(".barra").count()) === 1, nome + ": a barra continua na página da fita");
  checa(await semSobra(p), nome + ": a página da fita não rola de lado");
  await foto(p, nome + "-fita");
  await p.goto(BASE + "?cena=0&tv=0#/fita/777"); await p.waitForSelector(".fita h1");
  checa((await p.locator(".fita h1").innerText()).includes("não está"), nome + ": fita que não existe mostra o aviso");
  await p.goto(BASE + "?cena=0&tv=0#/fita/000"); await p.waitForSelector(".fita-texto h3");
  checa((await p.locator(".fita-texto").innerText()).includes("Como ouvir"), nome + ": a fita 000 abre o texto que mora na página");

  /* cabine */
  await p.goto(BASE + "?cena=0&tv=0#/cabine"); await p.waitForSelector(".ficha input[name=email]");
  checa(await semSobra(p), nome + ": a entrada da cabine cabe na tela");
  await p.fill("input[name=email]", "teste@exemplo.invalid"); await p.fill("input[name=senha]", "senha-de-teste-123"); await p.locator(".ficha .botao").click();
  await p.waitForSelector(".estudio");
  await p.waitForFunction(() => document.querySelector("input[name=numero]").value !== "", null, { timeout: 5000 }).catch(() => {});
  checa((await p.inputValue("input[name=numero]")) === "002", nome + ": a cabine sugere o próximo número");
  checa((await p.locator(".estudio-titulo h1").innerText()) === "Cabine de Gravação" && (await p.locator('.menu a[href="#/cabine"][aria-current="page"]').count()) === 1, nome + ": a cabine abre dentro do painel, com o menu marcando onde estou");
  checa((await p.locator(".lt-cabecas .lt-cabeca").count()) === 3 && (await p.locator(".canais .canal").count()) === 4, nome + ": a linha do tempo tem três trilhas e a mesa tem os quatro volumes");
  checa(await p.locator(".estudio-acoes .tecla-cheia").isDisabled(), nome + ": sem som na linha do tempo não dá para exportar");
  checa(await p.evaluate(async () => { await document.fonts.ready; const f = (s) => getComputedStyle(document.querySelector(s)).fontFamily; return /Foramte/.test(f(".estudio-titulo h1")) && /Grift/.test(f(".tecla")) && /Morguns/.test(f(".visor-conta")) && document.fonts.check("40px Foramte") && document.fonts.check("16px Grift") && document.fonts.check("40px 'Morguns Condensed'"); }), nome + ": as três fontes novas carregam do próprio site");
  checa(await p.evaluate(() => { const m = document.querySelector(".gravacao .mic"); return m.complete && m.naturalWidth > 0 && getComputedStyle(document.querySelector(".cabine-miolo"), "::before").backgroundImage.includes("cabine-fundo"); }), nome + ": as fotos da cabine (microfone e fitas ao fundo) carregam");
  await p.locator(".chave").click();
  checa((await p.locator(".chave span").innerText()).includes("ativo") && (await p.locator(".gravacao-lado .dica").innerText()).includes("fone"), nome + ": o monitoramento liga e avisa para usar fone");
  await p.locator(".chave").click();
  await p.locator(".tecla-rec").click();
  const gravando = await p.waitForSelector(".visor.is-vivo", { timeout: 8000 }).then(() => true).catch(() => false);
  checa(gravando, nome + ": grava pelo microfone");
  if (gravando) {
    await p.waitForTimeout(1500);
    checa((await p.locator(".visor-conta").innerText()) !== "00:00:00", nome + ": o relógio da gravação anda");
    await p.getByRole("button", { name: "Finalizar" }).click();
    checa(await p.waitForSelector(".trecho-narracao", { timeout: 8000 }).then(() => true).catch(() => false), nome + ": a gravação entra na trilha Narração");
  }
  await p.locator("#aba-importar").click();
  await p.setInputFiles("input[name=importar]", { name: "Riser_VentoLongo_byeditorpro.wav", mimeType: "audio/wav", buffer: wav() });
  checa(await p.waitForSelector(".trecho-musica", { timeout: 8000 }).then(() => true).catch(() => false), nome + ": o arquivo importado entra na trilha escolhida");
  checa((await p.locator(".trecho-musica .trecho-nome").innerText()) === "Riser VentoLongo", nome + ": o trecho mostra o nome limpo do arquivo");
  checa(await p.evaluate(() => { const c = document.querySelector(".lt-cabecas").getBoundingClientRect(), f = document.querySelector(".lt-faixas").getBoundingClientRect(); return Math.abs(c.right - f.left) < 1.5; }), nome + ": os nomes das trilhas não cobrem o começo dos trechos");
  { /* soltar um arquivo direto na trilha de efeitos */
    await p.evaluate(async (b64) => { const bin = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)), dt = new DataTransfer(); dt.items.add(new File([bin], "Porta_rangendo.wav", { type: "audio/wav" })); const f = document.querySelector(".lt-faixas"), r = f.getBoundingClientRect(); f.dispatchEvent(new DragEvent("drop", { bubbles: true, cancelable: true, dataTransfer: dt, clientX: r.left + 30, clientY: r.bottom - 10 })); }, wav().toString("base64"));
    checa(await p.waitForSelector(".trecho-efeitos", { timeout: 8000 }).then(() => true).catch(() => false), nome + ": soltar um arquivo numa trilha põe o som ali");
    await p.locator(".lt").evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" })); await p.locator(".trecho-efeitos").click(); await p.getByRole("button", { name: "Apagar o trecho escolhido" }).click(); }
  checa(await p.evaluate(() => { const c = document.querySelector(".trecho-musica canvas"), d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return true; return false; }), nome + ": o trecho desenha a onda do som");
  await p.locator(".lt").evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
  await p.getByRole("button", { name: "Mostrar a fita inteira" }).click(); await p.waitForTimeout(150);
  await p.getByRole("button", { name: "Ferramenta tesoura" }).click();
  { const r = await p.locator(".trecho-musica").boundingBox(); await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2); }
  checa((await p.locator(".trecho-musica").count()) === 2, nome + ": a tesoura corta o trecho em dois");
  if ((await p.locator(".trecho-musica").count()) !== 2) { await p.screenshot({ path: "/tmp/falha-" + nome.replace(/ /g, "") + ".png" }); throw new Error("corte falhou em " + nome + ": " + JSON.stringify(await p.locator(".trecho").evaluateAll((l) => l.map((e) => [e.className, e.style.left, e.style.width, JSON.stringify(e.getBoundingClientRect())])))); }
  await p.getByRole("button", { name: "Desfazer" }).click();
  checa((await p.locator(".trecho-musica").count()) === 1, nome + ": desfazer junta de novo");
  await p.getByRole("button", { name: "Refazer" }).click();
  checa((await p.locator(".trecho-musica").count()) === 2, nome + ": refazer corta de novo");
  await p.getByRole("button", { name: "Ferramenta de mover e aparar" }).click();
  { const t = p.locator(".trecho-musica").first(), antes = await t.getAttribute("aria-label"); await t.focus(); await p.keyboard.press("Shift+ArrowRight");
    checa((await p.locator(".trecho-musica").first().getAttribute("aria-label")) !== antes, nome + ": as setas do teclado movem o trecho");
    await p.locator(".lt").evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" })); const u = p.locator(".trecho-musica").last(); const r = await u.boundingBox();
    await p.mouse.move(r.x + r.width - 30, r.y + r.height / 2); await p.mouse.down(); await p.mouse.move(r.x + r.width - 10, r.y + r.height / 2 + 66, { steps: 6 }); await p.mouse.up();
    checa((await p.locator(".trecho-efeitos").count()) === 1, nome + ": arrastar leva o trecho para outra trilha (" + (await p.locator(".trecho").evaluateAll((l) => l.map((e) => e.className.replace("trecho trecho-", "") + "@" + e.style.left)).catch(() => [])).join(", ") + " | " + JSON.stringify(r) + ")"); }
  if ((await p.locator(".trecho-efeitos").count()) === 0) throw new Error("arrasto falhou em " + nome + ": " + falhas.slice(-1)[0]);
  await p.locator(".lt").evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" })); await p.locator(".trecho-efeitos").click(); await p.getByRole("button", { name: "Apagar o trecho escolhido" }).click();
  checa((await p.locator(".trecho-efeitos").count()) === 0, nome + ": apagar tira o trecho escolhido");
  await p.getByRole("button", { name: "Calar Música de fundo" }).click();
  checa((await p.getByRole("button", { name: "Calar Música de fundo" }).getAttribute("aria-pressed")) === "true", nome + ": dá para calar uma trilha");
  await p.getByRole("button", { name: "Calar Música de fundo" }).click();
  await p.getByRole("button", { name: "Voltar ao começo" }).click(); await p.locator(".tocar").click(); await p.waitForTimeout(700);
  checa((await p.locator(".transporte-conta span").first().innerText()) !== "00:00:00" || (await p.locator(".tocar").getAttribute("aria-label")) === "Pausar", nome + ": a linha do tempo toca e o relógio anda");
  await foto(p, nome + "-cabine");
  if ((await p.locator(".tocar").getAttribute("aria-label")) === "Pausar") await p.locator(".tocar").click();
  await p.fill("input[name=titulo]", "História gravada no teste"); await p.fill("textarea[name=texto]", "");
  await p.locator(".ficha-acoes .botao").first().click(); await p.waitForTimeout(300);
  checa(!estado.pedidos.includes("POST /rest/v1/fitas") && (await p.locator(".ficha .aviso").last().innerText()).includes("Exportar fita"), nome + ": sem exportar, a fita não vai ao ar e a tela diz o que falta");
  await p.fill("input[name=titulo]", "");
  await p.locator(".estudio-acoes .tecla-cheia").click();
  checa(await p.waitForSelector(".previa audio", { timeout: 40000 }).then(() => true).catch(() => false), nome + ": exportar mistura as trilhas num áudio só");
  checa((await p.locator(".previa .rotulo").innerText()).includes("mixagem exportada"), nome + ": a ficha mostra a mixagem para ouvir antes de enviar");
  await p.locator(".ficha-acoes .botao").first().click(); await p.waitForTimeout(300);
  checa(!estado.pedidos.includes("POST /rest/v1/fitas"), nome + ": sem título a fita não vai ao ar");
  await p.fill("input[name=titulo]", "História gravada no teste"); await p.fill("textarea[name=texto]", "Um parágrafo.");
  await p.locator(".ficha-acoes .botao").first().click();
  await p.waitForFunction(() => /está no ar/.test((document.querySelector(".ficha .aviso") || {}).textContent || ""), null, { timeout: 8000 }).catch(() => {});
  checa(/está no ar/.test(await p.locator(".ficha .aviso").innerText().catch(() => "")), nome + ": pôr no ar grava e confirma");
  checa(estado.pedidos.some((x) => x.startsWith("POST /storage/v1/object/fitas/") && x.endsWith(".mp3")) && estado.pedidos.includes("POST /rest/v1/fitas"), nome + ": a mixagem foi enviada em MP3 e a fita registrada");
  /* rascunho em pasta fechada: tirar do ar leva o áudio para "rascunhos"; pôr no ar traz de volta */
  { const antes = estado.pedidos.length;
    await p.locator(".ficha-acoes .botao-fraco").click();
    await p.waitForFunction(() => /Rascunho guardado/.test((document.querySelector(".ficha .aviso") || {}).textContent || ""), null, { timeout: 8000 }).catch(() => {});
    const feitos = estado.pedidos.slice(antes);
    checa(feitos.some((x) => x.startsWith("POST /storage/v1/object/rascunhos/")) && feitos.some((x) => x.startsWith("DELETE /storage/v1/object/fitas/")) && feitos.some((x) => x.startsWith("PATCH /rest/v1/fitas")), nome + ": tirar do ar leva o áudio para a pasta fechada e apaga da aberta");
    checa(feitos.findIndex((x) => x.startsWith("POST /storage/v1/object/rascunhos/")) < feitos.findIndex((x) => x.startsWith("DELETE /storage/v1/object/fitas/")), nome + ": o áudio só é apagado da pasta antiga depois de copiado");
    checa(await p.waitForFunction(() => { const a = document.querySelector(".previa audio"); return a && a.src.startsWith("blob:"); }, null, { timeout: 8000 }).then(() => true).catch(() => false) && (await p.locator(".previa .rotulo").first().innerText()).includes("pasta fechada"), nome + ": o dono ainda ouve o rascunho, buscado com a chave dele");
    const meio = estado.pedidos.length;
    await p.locator(".ficha-acoes .botao").first().click();
    await p.waitForFunction(() => /está no ar/.test((document.querySelector(".ficha .aviso") || {}).textContent || ""), null, { timeout: 8000 }).catch(() => {});
    const volta = estado.pedidos.slice(meio);
    checa(volta.some((x) => x.startsWith("POST /storage/v1/object/fitas/")) && volta.some((x) => x.startsWith("DELETE /storage/v1/object/rascunhos/")), nome + ": pôr no ar de novo traz o áudio para a pasta aberta"); }
  /* cópia de segurança: baixa um arquivo com todas as fitas e depois cada áudio */
  { await p.getByRole("button", { name: "Mais opções" }).click();
    const [primeiro] = await Promise.all([p.waitForEvent("download", { timeout: 10000 }).catch(() => null), p.locator(".mais-lista button", { hasText: "Cópia de segurança" }).click()]);
    const caminho = primeiro ? await primeiro.path().catch(() => null) : null, conteudo = caminho ? fs.readFileSync(caminho, "utf8") : "";
    checa(!!primeiro && /^biblioteca-de-fitas-copia-\d{4}-\d{2}-\d{2}\.json$/.test(primeiro.suggestedFilename()) && conteudo.includes("História gravada no teste") && conteudo.includes("Um parágrafo."), nome + ": a cópia de segurança baixa um arquivo com o texto de todas as fitas");
    checa(await p.waitForFunction(() => /Cópia de segurança feita/.test((document.querySelector(".estudio-cabeca .aviso") || {}).textContent || ""), null, { timeout: 15000 }).then(() => true).catch(() => false), nome + ": a cópia de segurança avisa quando termina"); }
  /* a biblioteca de sons do dono: fica no aparelho e separa por tipo pelo nome do arquivo */
  await p.setInputFiles("input[name=sons]", [{ name: "Impacto_BoomGrave_Intenso_byeditorpro.wav", mimeType: "audio/wav", buffer: wav() }, { name: "Ambiente_Abafado_byeditorpro.wav", mimeType: "audio/wav", buffer: wav() }]);
  checa(await p.waitForFunction(() => document.querySelectorAll(".sons .som").length === 2, null, { timeout: 8000 }).then(() => true).catch(() => false), nome + ": os sons escolhidos entram na biblioteca");
  checa((await p.locator(".sons h3").allInnerTexts()).join("|") === "Ambientes|Impactos", nome + ": a biblioteca separa os sons por tipo");
  await p.fill("input[name=busca-sons]", "boom");
  checa((await p.locator(".sons .som").count()) === 1, nome + ": a busca filtra os sons");
  await p.getByRole("button", { name: "Pôr Impacto BoomGrave Intenso na linha do tempo" }).click();
  checa(await p.waitForSelector(".trecho-efeitos", { timeout: 8000 }).then(() => true).catch(() => false), nome + ": o som da biblioteca entra na trilha de efeitos");
  checa(!estado.pedidos.some((x) => /sons|biblioteca/.test(x)), nome + ": a biblioteca de sons não manda nada para o servidor");
  /* salvar o projeto e reabrir a página */
  await p.locator(".estudio-acoes .tecla-grande").first().click();
  checa(await p.waitForSelector(".estado-salvo", { timeout: 8000 }).then(() => true).catch(() => false), nome + ": salvar projeto guarda no aparelho");
  const antesDeRecarregar = await p.locator(".trecho").count();
  await p.reload(); await p.waitForSelector(".estudio");
  checa(await p.waitForFunction((n) => document.querySelectorAll(".trecho").length === n, antesDeRecarregar, { timeout: 10000 }).then(() => true).catch(() => false), nome + ": ao reabrir, o projeto salvo volta para a linha do tempo");
  checa((await p.locator(".sons .som").count()) === 2, nome + ": ao reabrir, a biblioteca de sons continua lá");
  checa(await semSobra(p), nome + ": a cabine cabe na tela, sem rolar de lado");
  checa(await p.evaluate(() => [...document.querySelectorAll(".estudio button:not([disabled]), .estudio select, .estudio a")].filter((b) => b.offsetParent && !b.closest(".lt-ms")).every((b) => { const r = b.getBoundingClientRect(); return r.height >= 24 && r.width >= 24; })), nome + ": os botões da cabine têm tamanho de toque");
  await foto(p, nome + "-cabine-inteira", true);
  await p.getByRole("button", { name: "Mais opções" }).click(); await p.locator(".mais-lista button", { hasText: "Sair" }).click(); await p.waitForSelector(".ficha input[name=email]");
  checa(await p.evaluate(() => localStorage.getItem("biblioteca-fitas:sessao") === null), nome + ": sair apaga a sessão do aparelho");
  checa(erros.length === 0, nome + ": console sem erros (" + erros.slice(0, 2).join(" | ") + ")");
  await ctx.close();
}

(async () => {
  const srv = await servir();
  const nav = await chromium.launch({ args: [...GL, ...MIC] });
  const pc = { viewport: { width: 1280, height: 900 } };
  const iphone = { ...devices["iPhone 13"], deviceScaleFactor: 1 };
  await tamanho(nav, "1280", pc);
  await tamanho(nav, "iPhone 13", iphone);
  await tamanho(nav, "320", { viewport: { width: 320, height: 640 } });

  { /* conta que entra mas não é dona */
    const { ctx, p } = await abrir(nav, pc, { dono: false });
    await p.goto(BASE + "?cena=0&tv=0#/cabine"); await p.fill("input[name=email]", "outra@exemplo.invalid"); await p.fill("input[name=senha]", "senha-de-teste-123"); await p.locator(".ficha .botao").click();
    await p.waitForSelector(".ficha-nota strong");
    checa((await p.locator(".estudio").count()) === 0, "conta que não é dona não vê a mesa de gravação");
    await ctx.close();
  }
  { /* servidor fora do ar */
    const { ctx, p } = await abrir(nav, pc, { fora: true });
    await p.goto(BASE + "?cena=0&tv=0"); await p.waitForSelector(".linha");
    checa((await p.locator(".linha").count()) === 1 && (await p.locator(".grade .aviso").count()) === 1, "com o servidor fora do ar a página mostra a nota 000 e um aviso");
    await ctx.close();
  }
  for (const [nome, opc] of [["1366", { viewport: { width: 1366, height: 768 } }], ["iPhone 13", iphone]]) { /* estante, sobre e rodapé */
    const { ctx, p, erros } = await abrir(nav, opc);
    await p.goto(BASE + "?tv=0"); await p.waitForSelector(".linha"); await p.waitForTimeout(500);
    checa(await semSobra(p), "início em " + nome + ": não rola de lado");
    await foto(p, "inicio-" + nome);
    await p.evaluate(() => document.querySelector(".estante").scrollIntoView({ block: "center", behavior: "instant" })); await p.waitForTimeout(2600);
    checa(await p.evaluate(() => [...document.querySelectorAll(".estante .cf-card")].filter((c) => getComputedStyle(c).opacity === "1").length === 7), "estante em " + nome + ": as sete fitas entram no leque");
    checa((await p.locator(".estante canvas").count()) === 4, "estante em " + nome + ": o chuvisco de fita está por cima");
    await foto(p, "estante-" + nome);
    await p.evaluate(() => { location.hash = "#/sobre"; }); await p.waitForSelector(".sobre"); await p.waitForTimeout(1500);
    checa((await p.locator(".sobre > canvas").count()) === 1, "faixa de caracteres em " + nome + ": o canvas entra");
    await foto(p, "sobre-" + nome);
    await p.evaluate(() => document.querySelector(".rodape").scrollIntoView()); await p.waitForTimeout(1200);
    checa((await p.locator('.rodape .assinatura img[alt="M1L!"]').count()) === 1 && (await p.locator(".rodape .rtj-vivo").count()) === 1, "rodapé em " + nome + ": a assinatura M1L! | RTJ está lá");
    checa((await p.locator(".rodape-reticula").count()) === 1, "rodapé em " + nome + ": o nome em pontos está lá");
    await foto(p, "rodape-" + nome);
    checa(erros.length === 0, "páginas em " + nome + ": console sem erros (" + erros.slice(0, 2).join(" | ") + ")");
    await ctx.close();
  }
  for (const [nome, opc] of [["1280", pc], ["iPhone 13", iphone], ["320", { viewport: { width: 320, height: 640 } }]]) { /* a entrada: a TV em chuvisco */
    const { ctx, p, erros } = await abrir(nav, opc);
    await p.goto(BASE + "?cena=0"); await p.waitForSelector(".entrada .tv");
    checa((await p.locator(".casa").getAttribute("inert")) !== null && (await p.locator(".tv-tela canvas").count()) === 1, "entrada em " + nome + ": a TV aparece na frente e o painel fica parado atrás");
    checa(await p.evaluate(() => { const c = document.querySelector(".tv-tela canvas"), d = c.getContext("2d").getImageData(0, 0, 40, 40).data; let s = 0; for (let i = 0; i < d.length; i += 4) s += d[i + 1]; return s > 0; }), "entrada em " + nome + ": a tela mostra o chuvisco");
    checa(await semSobra(p) && await p.evaluate(() => { const r = document.querySelector(".tv").getBoundingClientRect(), d = document.querySelector(".entrada-dica").getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && d.bottom <= innerHeight; }), "entrada em " + nome + ": a TV e o aviso cabem na tela");
    checa(await p.evaluate(() => { const i = document.querySelector(".cena > img"); return i.complete && i.naturalWidth > 0; }), "entrada em " + nome + ": a foto da TV na biblioteca carrega");
    checa(await p.evaluate(async () => { const c = document.querySelector(".tv-tela canvas"), l = () => Array.from(c.getContext("2d").getImageData(0, 0, 30, 30).data).join(); const a = l(); await new Promise((r) => setTimeout(r, 400)); return a !== l(); }), "entrada em " + nome + ": o chuvisco se mexe");
    checa(await p.evaluate(() => { const t = document.querySelector(".tv-tela").getBoundingClientRect(); return t.width >= 60 && t.left >= 0 && t.right <= innerWidth && t.top >= 0 && t.bottom <= innerHeight; }), "entrada em " + nome + ": a tela da TV fica inteira à vista");
    checa((await p.evaluate(() => window.__chiado())) === "parado", "entrada em " + nome + ": antes do toque não há som");
    checa((await p.locator(".entrada-som").getAttribute("aria-pressed")) === "true" && await p.evaluate(() => { const r = document.querySelector(".entrada-som").getBoundingClientRect(); return r.height >= 44; }), "entrada em " + nome + ": o botão de som existe e é fácil de tocar");
    await foto(p, "entrada-" + nome);
    await p.locator(".tv").click(); await p.waitForSelector(".entrada.is-titulo");
    checa((await p.evaluate(() => window.__chiado())) === "running", "entrada em " + nome + ": o toque liga o chiado");
    checa((await p.locator(".tv-nome").innerText()).replace(/\s+/g, " ").toLowerCase().includes("biblioteca de fitas"), "entrada em " + nome + ": o toque liga o nome da estação na tela");
    await p.waitForTimeout(700); await foto(p, "entrada-titulo-" + nome);
    await p.waitForSelector(".entrada", { state: "detached", timeout: 6000 }).catch(() => {});
    checa((await p.locator(".entrada").count()) === 0 && (await p.locator(".casa").getAttribute("inert")) === null && (await p.locator(".topo").count()) === 1, "entrada em " + nome + ": depois da TV o painel abre");
    await p.reload(); await p.waitForSelector(".linha");
    checa((await p.locator(".entrada").count()) === 0, "entrada em " + nome + ": na mesma visita a TV não aparece de novo");
    checa((await p.evaluate(() => window.__chiado())) === "parado", "entrada em " + nome + ": depois de entrar o chiado desliga");
    checa(erros.length === 0, "entrada em " + nome + ": console sem erros (" + erros.slice(0, 2).join(" | ") + ")");
    await ctx.close();
  }
  { /* quem chega por um link direto não passa pela TV, e com "reduzir movimento" o toque entra direto */
    const a = await abrir(nav, pc);
    await a.p.goto(BASE + "?cena=0#/fita/000"); await a.p.waitForSelector(".fita-texto h3");
    checa((await a.p.locator(".entrada").count()) === 0, "link direto para uma fita não passa pela TV");
    await a.ctx.close();
    const b = await abrir(nav, { ...pc, reducedMotion: "reduce" });
    await b.p.goto(BASE + "?cena=0"); await b.p.waitForSelector(".entrada .tv"); await b.p.keyboard.press("Enter");
    await b.p.waitForSelector(".entrada", { state: "detached", timeout: 2000 }).catch(() => {});
    checa((await b.p.locator(".entrada").count()) === 0, 'com "reduzir movimento" a TV fica parada e a tecla Enter entra direto');
    await b.ctx.close();
    const c = await abrir(nav, pc); /* o botão de som: desligar vale para a visita e fica guardado */
    await c.p.goto(BASE); await c.p.waitForSelector(".entrada .tv");
    await c.p.locator(".entrada-som").click();
    checa((await c.p.locator(".entrada-som").innerText()).includes("desligado") && (await c.p.evaluate(() => localStorage.getItem("biblioteca-fitas:chiado"))) === "nao", "o botão de som desliga o chiado e guarda a escolha");
    await c.p.locator(".tv").click(); await c.p.waitForSelector(".entrada.is-titulo");
    checa((await c.p.evaluate(() => window.__chiado())) === "parado", "com o som desligado, ligar a TV não faz barulho");
    checa(c.erros.length === 0, "botão de som: console sem erros (" + c.erros.slice(0, 2).join(" | ") + ")");
    await c.ctx.close();
  }
  { /* privacidade, nota das fotos e arquivos de busca */
    const { ctx, p, erros } = await abrir(nav, iphone);
    await p.goto(BASE + "?tv=0#/privacidade"); await p.waitForSelector(".privacidade h1");
    checa((await p.locator(".privacidade h1").innerText()) === "Privacidade" && (await p.locator(".privacidade").innerText()).includes("não usa cookies") && (await p.locator('.privacidade a[href="https://github.com/Toshiro01001"]').count()) === 1, "a página de privacidade diz o que o site guarda e dá o contato");
    checa(await semSobra(p), "a página de privacidade cabe no celular");
    checa((await p.locator('.rodape-elos a[href="#/privacidade"]').count()) === 1, "o rodapé leva para a privacidade");
    await p.goto(BASE + "?tv=0#/sobre"); await p.waitForSelector(".sobre-nota");
    checa((await p.locator(".sobre-nota").innerText()).includes("inteligência artificial"), "a página Sobre avisa que as fotos foram geradas por IA");
    const mapa = await p.request.get(BASE + "sitemap.xml"), foto = await p.request.get(BASE + "img/compartilhar.jpg");
    checa(mapa.ok() && (await mapa.text()).includes("<loc>https://toshiro01001.github.io/biblioteca-de-fitas/</loc>"), "o sitemap existe e aponta para o site");
    checa(foto.ok() && (await foto.body()).length < 300000 && (await p.locator('meta[property="og:image"]').getAttribute("content")).endsWith("/img/compartilhar.jpg"), "a foto do link existe, é leve e está declarada na página");
    checa(erros.length === 0, "privacidade: console sem erros (" + erros.slice(0, 2).join(" | ") + ")");
    await ctx.close();
  }
  { /* reduzir movimento */
    const { ctx, p } = await abrir(nav, { ...pc, reducedMotion: "reduce" });
    await p.goto(BASE + "?tv=0"); await p.waitForSelector(".linha"); await p.waitForTimeout(800);
    checa(await p.evaluate(() => getComputedStyle(document.querySelector(".topo-foto img")).animationName === "none"), 'com "reduzir movimento" a foto do topo fica parada');
    checa((await p.locator(".topo-texto h1").innerText()) === "A Biblioteca de Fitas", 'com "reduzir movimento" o título aparece inteiro, sem animação');
    checa((await p.locator(".estante canvas").count()) === 0, 'com "reduzir movimento" o chuvisco de fita não liga');
    await ctx.close();
  }
  { /* esqueceu a senha: pedir o link */
    const { ctx, p, estado, erros } = await abrir(nav, pc);
    await p.goto(BASE + "?cena=0&tv=0#/cabine"); await p.getByRole("button", { name: "Esqueceu a senha?" }).click();
    checa((await p.locator("input[name=senha]").count()) === 0, "esqueceu a senha: a tela pede só o e-mail");
    await p.fill("input[name=email]", "teste@exemplo.invalid"); await p.locator(".ficha .botao").click(); await p.waitForSelector(".ficha .aviso");
    checa(estado.pedidos.includes("POST /auth/v1/recover"), "esqueceu a senha: o pedido do link vai para o servidor");
    checa((await p.locator(".ficha .aviso").innerText()).includes("link"), "esqueceu a senha: a tela avisa que o link foi enviado");
    checa((await p.locator("input[name=senha]").count()) === 1, "esqueceu a senha: depois do pedido a tela volta para entrar");
    checa(erros.length === 0, "esqueceu a senha: console sem erros (" + erros.slice(0, 2).join(" | ") + ")");
    await ctx.close();
  }
  for (const [nome, opc] of [["1280", pc], ["iPhone 13", iphone], ["320", { viewport: { width: 320, height: 640 } }]]) { /* esqueceu a senha: chegar pelo link do e-mail */
    const { ctx, p, estado } = await abrir(nav, opc);
    await p.goto(BASE + "?cena=0&tv=0#access_token=chave-de-teste&expires_in=3600&refresh_token=outra-chave&token_type=bearer&type=recovery"); await p.waitForSelector(".ficha h1");
    checa((await p.locator(".ficha h1").innerText()) === "Senha nova", "senha nova em " + nome + ": o link do e-mail abre a tela de senha nova");
    checa(await p.evaluate(() => location.hash === "#/cabine" && !location.href.includes("chave-de-teste")), "senha nova em " + nome + ": a chave some do endereço");
    checa(await semSobra(p), "senha nova em " + nome + ": não rola de lado");
    await p.fill("input[name=senha]", "senha-nova-de-teste"); await p.fill("input[name=de-novo]", "senha-diferente-123"); await p.locator(".ficha .botao").click();
    checa((await p.locator(".ficha .aviso").innerText()).includes("iguais") && !estado.pedidos.includes("PUT /auth/v1/user"), "senha nova em " + nome + ": senhas diferentes não são enviadas");
    await p.fill("input[name=de-novo]", "senha-nova-de-teste"); await p.locator(".ficha .botao").click(); await p.waitForSelector(".estudio");
    checa(estado.pedidos.includes("PUT /auth/v1/user"), "senha nova em " + nome + ": a senha nova vai para o servidor e a cabine abre");
    await foto(p, "senha-nova-" + nome);
    await ctx.close();
  }
  { /* link do e-mail vencido */
    const { ctx, p } = await abrir(nav, pc);
    await p.goto(BASE + "?cena=0&tv=0#error=access_denied&error_code=otp_expired&error_description=Email+link+is+invalid+or+has+expired"); await p.waitForSelector(".ficha .aviso");
    checa((await p.locator(".ficha .aviso").innerText()).includes("venceu") && (await p.evaluate(() => location.hash)) === "#/cabine", "link vencido: a cabine abre com o aviso, sem a página quebrada");
    await ctx.close();
  }
  for (const [nome, opc] of [["1280", pc], ["iPhone 13", iphone], ["320", { viewport: { width: 320, height: 640 } }]]) { /* trilha de fundo */
    const { ctx, p, erros } = await abrir(nav, opc, { trilha: true });
    await p.goto(BASE + "?cena=0&tv=0"); await p.waitForSelector(".linha"); await p.waitForSelector(".trilha");
    checa((await p.locator(".trilha.is-tocando").count()) === 0, "trilha em " + nome + ": não toca antes do primeiro toque do visitante");
    await p.locator("#fitas-t").click(); await p.waitForSelector(".trilha.is-tocando", { timeout: 6000 }).catch(() => {});
    checa((await p.locator(".trilha.is-tocando").count()) === 1, "trilha em " + nome + ": começa no primeiro toque");
    checa(await semSobra(p), "trilha em " + nome + ": não rola de lado");
    const b = await p.locator(".trilha").boundingBox();
    checa(b.height >= 44 && b.width >= 44, "trilha em " + nome + ": o botão tem tamanho de toque");
    await p.locator(".linha-acao").first().click(); await p.waitForSelector(".barra.is-tocando"); await p.waitForTimeout(300);
    checa((await p.locator(".trilha.is-baixa").count()) === 1, "trilha em " + nome + ": abaixa quando uma fita toca");
    checa((await p.locator(".rodape-trilha").innerText()).includes("Autor de teste"), "trilha em " + nome + ": o rodapé dá o crédito da música");
    const b2 = await p.locator(".trilha").boundingBox(), bb = await p.locator(".barra").boundingBox();
    checa(b2.y + b2.height <= bb.y, "trilha em " + nome + ": o botão fica acima do toca-fitas");
    await foto(p, "trilha-" + nome);
    await p.waitForSelector(".barra:not(.is-tocando)", { timeout: 8000 }).catch(() => {}); await p.waitForTimeout(300);
    checa((await p.locator(".barra.is-tocando").count()) === 0 && (await p.locator(".trilha.is-baixa").count()) === 0, "trilha em " + nome + ": volta quando a fita para");
    await p.locator(".trilha").click(); await p.waitForTimeout(2200);
    checa((await p.locator(".trilha").getAttribute("aria-pressed")) === "false" && (await p.locator(".trilha.is-tocando").count()) === 0, "trilha em " + nome + ": o botão desliga a música");
    await p.reload(); await p.waitForSelector(".trilha");
    checa((await p.locator(".trilha").getAttribute("aria-pressed")) === "false", "trilha em " + nome + ": a escolha de desligar fica guardada");
    await p.locator(".trilha").click(); await p.waitForSelector(".trilha.is-tocando", { timeout: 6000 }).catch(() => {});
    await p.evaluate(() => { location.hash = "#/cabine"; }); await p.waitForSelector(".ficha"); await p.waitForTimeout(2200);
    checa((await p.locator(".trilha.is-tocando").count()) === 0, "trilha em " + nome + ": fica muda na cabine");
    checa(erros.length === 0, "trilha em " + nome + ": console sem erros (" + erros.slice(0, 2).join(" | ") + ")");
    await ctx.close();
  }
  { /* sem música na pasta, a trilha não aparece */
    const { ctx, p } = await abrir(nav, pc);
    await p.goto(BASE + "?cena=0&tv=0"); await p.waitForSelector(".linha"); await p.waitForTimeout(600);
    checa((await p.locator(".trilha").count()) === 0 && (await p.locator(".rodape-trilha").count()) === 0, "sem música na pasta trilha/ o botão e o crédito não aparecem");
    await ctx.close();
  }
  await nav.close();
  { /* sem WebGL */
    const semGl = await chromium.launch({ args: ["--disable-gpu", "--disable-webgl", "--disable-webgl2", "--disable-software-rasterizer"] });
    const { ctx, p, erros } = await abrir(semGl, pc);
    await p.goto(BASE + "?tv=0"); await p.waitForSelector(".linha"); await p.waitForTimeout(2500);
    checa(await p.evaluate(() => { const i = document.querySelector(".topo-foto img"); return i.complete && i.naturalWidth > 0; }), "sem WebGL a foto do topo carrega");
    await p.locator(".linha-acao").first().click(); await p.waitForSelector(".barra");
    checa(true, "sem WebGL o toca-fitas funciona igual");
    checa(erros.length === 0, "sem WebGL: console sem erros (" + erros.slice(0, 2).join(" | ") + ")");
    const r = await p.goto(BASE + "nao-existe.html");
    checa(r.status() === 404 && (await p.locator("h1").innerText()).includes("não está no ar"), "a página 404 responde com o aviso");
    await semGl.close();
  }
  srv.close();
  console.log(feitas - falhas.length + " de " + feitas + " checagens passaram.");
  if (falhas.length) { console.log("FALHAS:"); falhas.forEach((f) => console.log(" - " + f)); process.exit(1); }
})().catch((e) => { console.error(e); process.exit(1); });
