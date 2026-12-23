(() => {
"use strict";
const Q = window.QUIZ, V = window.VERSAO || "B";
const CFG = {
  A: { tag: "Teste gratuito · 1 minuto",
       capa: "Existe uma promessa de Deus esperando por você, e talvez algo esteja <em>impedindo</em> que ela chegue.",
       sub: "Descubra qual personagem da Bíblia viveu exatamente o que você está vivendo, e o que está travando a sua saúde, a sua família ou a sua vida financeira.",
       btn: "🔥 Descobrir minha promessa", alerta: true, contato: "obrigatorio", timer: true, medidor: true, trava: true, valores: true, ctas: 6 },
  B: { tag: "Gratuito · 1 minuto",
       capa: "Deus tem uma palavra para a <em>fase</em> que você está vivendo.",
       sub: "Descubra qual personagem da Bíblia passou pelo que você está passando, e a promessa que Deus deixou para você.",
       btn: "🙏 Descobrir minha promessa", alerta: false, contato: "opcional", timer: false, medidor: false, trava: false, valores: false, ctas: 3 },
  C: { tag: "Gratuito · 1 minuto",
       capa: "Descubra quem na Bíblia viveu o que você vive, e faça a sua <em>primeira oração</em> com essa história hoje.",
       sub: "Em 1 minuto você descobre o seu personagem. Logo depois, você já ora o Dia 1, de graça.",
       btn: "🙏 Começar agora", alerta: false, contato: "depois", timer: false, medidor: false, trava: false, valores: false, ctas: 2 }
}[V];

const S = { v: V };
const $ = (s, r = document) => r.querySelector(s);
const app = $("#app");
const nome = () => S.nome || "";
const fill = t => String(t).replace(/\{nome\}/g, nome());
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// ---------- Pixel ----------
const ev = (n, p) => { try { fbq("trackCustom", n, Object.assign({ versao: V }, p || {})); } catch (e) {} };
const evStd = (n, p) => { try { fbq("track", n, p || {}); } catch (e) {} };

// ---------- Música ----------
const mus = new Audio("/assets/audio/fundo.mp3"); mus.loop = true; mus.volume = .22;
let musOn = true;
const musBtn = document.createElement("button"); musBtn.className = "mus"; musBtn.textContent = "🔊"; musBtn.title = "Música";
musBtn.onclick = () => { musOn = !musOn; musBtn.textContent = musOn ? "🔊" : "🔇"; musOn ? mus.play().catch(() => {}) : mus.pause(); };
document.body.appendChild(musBtn);
const startMusic = () => { if (musOn) mus.play().catch(() => {}); };

// ---------- Narração (voz do aparelho) ----------
let voz = null;
const pickVoice = () => { const vs = speechSynthesis.getVoices().filter(v => /pt(-|_)BR/i.test(v.lang)); voz = vs.find(v => /Luciana|Francisca|Thalita|Google/i.test(v.name)) || vs[0] || null; };
if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
let audioVoz = null;
function pararVoz(btn) { if (audioVoz) { audioVoz.pause(); audioVoz = null; } if ("speechSynthesis" in window) speechSynthesis.cancel(); document.querySelectorAll(".play.playing").forEach(b => { b.classList.remove("playing"); b.querySelector(".pb").textContent = "▶"; }); mus.volume = .22; }
function narrar(btn, texto) {
  const tr = btn.closest(".playwrap").querySelector(".transc"); tr.style.display = "block";
  if (btn.classList.contains("playing")) return pararVoz();
  pararVoz(); btn.classList.add("playing"); btn.querySelector(".pb").textContent = "❚❚"; mus.volume = .07; startMusic(); ev("Mensagem_Play");
  const fim = () => pararVoz();
  const voz_device = () => { if (!("speechSynthesis" in window)) return fim(); const u = new SpeechSynthesisUtterance(texto); u.lang = "pt-BR"; u.rate = .9; if (voz) u.voice = voz; u.onend = u.onerror = fim; speechSynthesis.speak(u); };
  if (btn.dataset.src) { audioVoz = new Audio(btn.dataset.src); audioVoz.onended = fim; audioVoz.onerror = () => { audioVoz = null; voz_device(); }; audioVoz.play().catch(() => { audioVoz = null; voz_device(); }); }
  else voz_device();
}
const player = (titulo, texto) => `<div class="playwrap"><button class="play" data-play><span class="pb">▶</span><span>${titulo}<div class="wave">${"<i></i>".repeat(18)}</div></span></button><div class="transc">“${esc(texto)}”</div></div>`;
document.addEventListener("click", e => { const b = e.target.closest("[data-play]"); if (b) narrar(b, b.dataset.txt || S._msg); });

// ---------- Estrelas ----------
(() => { const c = $("#stars"), x = c.getContext("2d"); let W, H, st = [];
  const rs = () => { W = c.width = innerWidth; H = c.height = innerHeight; st = Array.from({ length: 70 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.6 + .3, s: Math.random() * .3 + .05, a: Math.random() })); };
  rs(); addEventListener("resize", rs);
  (function f() { x.clearRect(0, 0, W, H); for (const s of st) { s.y -= s.s; if (s.y < 0) s.y = H; s.a += .02; x.globalAlpha = .35 + .35 * Math.sin(s.a); x.fillStyle = "#f3d68a"; x.beginPath(); x.arc(s.x, s.y, s.r, 0, 7); x.fill(); } requestAnimationFrame(f); })();
})();

// ---------- Navegação ----------
const FLUXO = ["capa", "nome", "data", "salmo", "area", "dor", "tempo", "tentativa", "oracao", "carregando", "contato", "resultado"];
let idx = 0;
function go(nomeTela) { idx = FLUXO.indexOf(nomeTela); render(); }
function next() { idx++; if (FLUXO[idx] === "contato" && CFG.contato === "depois") idx++; render(); }
function render() {
  const t = FLUXO[idx]; $("#bar").style.width = Math.min(100, idx / (FLUXO.length - 1) * 100) + "%";
  app.innerHTML = `<div class="s on">${T[t]()}</div>`; scrollTo(0, 0);
  if (A[t]) A[t](); ev("Tela_" + t);
}
const opts = (lista, key) => lista.map((o, i) => `<button class="opt" data-k="${key}" data-i="${i}"><span class="e">${o.emoji}</span>${esc(o.label)}</button>`).join("");
app.addEventListener("click", e => {
  const b = e.target.closest(".opt"); if (!b) return;
  const k = b.dataset.k, i = +b.dataset.i;
  if (k === "area") S.area = Object.keys(Q.areas)[i];
  if (k === "dor") S.dor = Q.dores[S.area][i];
  if (k === "tempo") S.tempo = Q.tempo[i];
  if (k === "tent") S.tent = (Q.tentativas[S.area] || Q.tentativas.padrao)[i];
  if (k === "oracao") S.oracao = Q.oracao[i];
  ev("Resposta_" + k, { resposta: b.innerText.trim(), area: S.area }); next();
});

// ---------- Telas ----------
const T = {
  capa: () => `<div class="ico">✦</div><span class="tag">${CFG.tag}</span><h1>${CFG.capa}</h1><p>${CFG.sub}</p>
    <button class="btn pulse" id="go">${CFG.btn}</button>
    <p style="font-size:13px;margin-top:10px">⭐ Mais de 145 mil pessoas acompanham o @sobreencorajar</p>
    <div class="selos"><span>✓ Gratuito</span><span>✓ 100% privado</span><span>🔒 Sem julgamentos</span></div>`,
  nome: () => `<div class="ico">🕯️</div><h2>Antes de começar, como você gostaria de ser chamado(a)?</h2>
    <label class="lbl">Seu primeiro nome</label><input class="in" id="nm" maxlength="30" autocomplete="given-name" placeholder="Seu primeiro nome">
    <button class="btn" id="go" disabled>Continuar →</button><p class="hint">Usamos o seu nome só para personalizar o seu resultado.</p>`,
  data: () => `<div class="ico">🌙</div><h2>${esc(nome())}, qual a sua data de nascimento?</h2>
    <p>Deus conhece cada dia da sua vida desde o primeiro. Vamos ver o que a sua data revela.</p>
    <label class="lbl">Data de nascimento</label><input class="in" id="dt" inputmode="numeric" maxlength="10" placeholder="DD/MM/AAAA" autocomplete="bday">
    <p class="hint" id="dh">Digite só os números. Exemplo: 12051975</p><button class="btn" id="go" disabled>Continuar →</button>`,
  salmo: () => { const n = S.nasc, hoje = new Date();
    const dias = Math.floor((hoje - n) / 864e5), sem = n.toLocaleDateString("pt-BR", { weekday: "long" });
    let idade = hoje.getFullYear() - n.getFullYear(); if (hoje < new Date(hoje.getFullYear(), n.getMonth(), n.getDate())) idade--;
    S.idade = idade; S.salmo = Math.min(150, idade + 1);
    return `<span class="tag">O que a sua data revela</span><h2>${esc(nome())}, você nasceu numa <em>${sem}</em>.</h2>
    <div class="card gold"><p style="margin:0">Desde aquele dia, Deus já te acompanhou por</p><div class="big">${dias.toLocaleString("pt-BR")}</div><p style="margin:0">dias. Em nenhum deles você esteve sozinho(a).</p></div>
    <div class="card"><p style="margin:0 0 6px">Você está vivendo o seu <b style="color:var(--gold2)">${idade + 1}º ano de vida</b>. Existe uma tradição antiga entre o povo de Deus de ler, durante o ano, o Salmo com o número do ano que se está vivendo.</p>
    <div class="big" style="font-size:40px">Salmo ${S.salmo}</div><p style="margin:0;font-size:13px">Esse é o seu Salmo deste ano. Ele vai aparecer de novo no seu resultado.</p></div>
    <button class="btn" id="go">Continuar →</button>`; },
  area: () => `<span class="tag">O que pesa hoje</span><h2>${esc(nome())}, em qual área da sua vida você mais precisa de Deus agora?</h2>${opts(Object.values(Q.areas), "area")}`,
  dor: () => `<span class="tag">O que dói</span><h2>${esc(fill(Q.areas[S.area].titulo))}</h2>${opts(Q.dores[S.area], "dor")}`,
  tempo: () => `<h2>Há quanto tempo você carrega isso?</h2>${opts(Q.tempo, "tempo")}`,
  tentativa: () => `<h2>O que você já tentou até agora?</h2>${opts(Q.tentativas[S.area] || Q.tentativas.padrao, "tent")}`,
  oracao: () => `<h2>E a sua vida de oração hoje, ${esc(nome())}?</h2>${opts(Q.oracao, "oracao")}`,
  carregando: () => `<div class="load"><div class="orb"></div><h2 id="ll">Buscando na Palavra quem viveu o que ${esc(nome())} vive…</h2>
    <div class="pbar"><i id="pb"></i></div><p id="pp">0%</p><div class="alerta" id="al">⚠️ Atenção: encontramos sinais de um peso que você vem carregando sozinho(a) há muito tempo.</div>
    <p class="hint">Isso leva alguns segundos. Vale a pena.</p></div>`,
  contato: () => `<div class="ico">✨</div><h2>${esc(nome())}, o seu resultado está pronto. Para onde enviamos uma cópia?</h2>
    <p>Você vê o resultado na próxima tela e recebe uma cópia para guardar.</p>
    <label class="lbl">E-mail</label><input class="in" id="em" type="email" placeholder="voce@email.com" autocomplete="email">
    <label class="lbl">WhatsApp</label><input class="in" id="wa" inputmode="tel" placeholder="(00) 00000-0000" autocomplete="tel">
    <label class="chk"><input type="checkbox" id="ok" checked> Aceito receber o meu resultado e mensagens do Sobre Encorajar. Posso sair quando quiser.</label>
    <button class="btn" id="go" ${CFG.contato === "obrigatorio" ? "disabled" : ""}>🙏 Ver meu resultado agora</button>
    ${CFG.contato === "opcional" ? '<button class="link" id="pular">Ver sem informar</button>' : ""}
    <p class="hint">Seus dados estão seguros e não serão compartilhados.</p>`,
  resultado: () => resultado()
};

// ---------- Ações das telas ----------
const A = {
  capa: () => $("#go").onclick = () => { startMusic(); ev("Quiz_Inicio"); next(); },
  nome: () => { const i = $("#nm"), b = $("#go"); i.focus(); i.oninput = () => b.disabled = i.value.trim().length < 2;
    const ok = () => { if (b.disabled) return; S.nome = i.value.trim().split(" ")[0].replace(/^./, c => c.toUpperCase()); next(); };
    b.onclick = ok; i.onkeydown = e => e.key === "Enter" && ok(); },
  data: () => { const i = $("#dt"), b = $("#go"), h = $("#dh"); i.focus();
    const ler = () => { const n = i.value.replace(/\D/g, ""); if (n.length !== 8) return null; const d = +n.slice(0, 2), m = +n.slice(2, 4), a = +n.slice(4);
      const dt = new Date(a, m - 1, d); return (a >= 1910 && dt <= new Date() && dt.getDate() === d && dt.getMonth() === m - 1) ? dt : null; };
    i.oninput = () => { const n = i.value.replace(/\D/g, "").slice(0, 8); i.value = n.length > 4 ? `${n.slice(0, 2)}/${n.slice(2, 4)}/${n.slice(4)}` : n.length > 2 ? `${n.slice(0, 2)}/${n.slice(2)}` : n;
      const v = ler(); b.disabled = !v; h.textContent = n.length === 8 && !v ? "Essa data não existe. Confira o dia, o mês e o ano." : "Digite só os números. Exemplo: 12051975";
      if (v) { S.nasc = v; setTimeout(next, 450); } };
    b.onclick = () => { const v = ler(); if (v) { S.nasc = v; next(); } }; },
  salmo: () => $("#go").onclick = next,
  carregando: () => {
    const linhas = [`Buscando na Palavra quem viveu o que ${nome()} vive…`, "Cruzando as suas respostas com as histórias da Bíblia…", "Separando a promessa de Deus para a sua fase…"];
    let p = 0, l = 0; const pb = $("#pb"), pp = $("#pp"), ll = $("#ll");
    const tick = setInterval(() => {
      if (CFG.alerta && p >= 87 && !S._pausou) { S._pausou = 1; $("#al").style.display = "block"; clearInterval(tick); setTimeout(() => { const t2 = setInterval(() => { p += 1; pb.style.width = p + "%"; pp.textContent = p + "%"; if (p >= 100) { clearInterval(t2); setTimeout(next, 500); } }, 90); }, 2200); return; }
      p += 1; pb.style.width = p + "%"; pp.textContent = p + "%";
      if (p % 34 === 0 && l < 2) { l++; ll.textContent = linhas[l]; }
      if (p >= 100) { clearInterval(tick); setTimeout(next, 500); }
    }, 60);
    calcular();
  },
  contato: () => { const em = $("#em"), wa = $("#wa"), b = $("#go");
    wa.oninput = () => { const n = wa.value.replace(/\D/g, "").slice(0, 11); wa.value = n.length > 6 ? `(${n.slice(0, 2)}) ${n.slice(2, 7)}-${n.slice(7)}` : n.length > 2 ? `(${n.slice(0, 2)}) ${n.slice(2)}` : n; val(); };
    const val = () => { if (CFG.contato === "obrigatorio") b.disabled = !(/\S+@\S+\.\S+/.test(em.value) && wa.value.replace(/\D/g, "").length >= 10 && $("#ok").checked); };
    em.oninput = val; $("#ok").onchange = val;
    b.onclick = () => { S.email = em.value.trim(); S.whats = wa.value.replace(/\D/g, ""); if (S.email || S.whats) lead("resultado"); next(); };
    const pj = $("#pular"); if (pj) pj.onclick = () => { ev("Contato_Pulou"); next(); }; },
  resultado: () => posResultado()
};

function lead(origem) {
  evStd("Lead", { content_name: S.p, content_category: S.area });
  const dados = { versao: V, origem, nome: S.nome, email: S.email || "", whatsapp: S.whats || "", nascimento: S.nasc && S.nasc.toLocaleDateString("pt-BR"), area: S.area, dor: S.dor && S.dor.label, personagem: S.p, utm: location.search, data: new Date().toISOString() };
  try { localStorage.setItem("se_lead", JSON.stringify(dados)); } catch (e) {}
  if (Q.leadWebhook) fetch(Q.leadWebhook, { method: "POST", mode: "no-cors", body: JSON.stringify(dados) }).catch(() => {});
}

function calcular() {
  S.p = S.dor.p; S.P = Q.personagens[S.p];
  S.nivel = Math.max(62, Math.min(94, Math.round(48 + S.dor.peso * 1.6 + S.tempo.peso * 1.3 + S.oracao.peso * .9)));
  S._msg = fill(S.P.mensagem);
}

// ---------- Resultado ----------
function checkoutUrl() {
  const u = new URL(Q.checkout); const qs = new URLSearchParams(location.search);
  qs.forEach((v, k) => k !== "modelo" && u.searchParams.set(k, v)); u.searchParams.set("utm_content", `${V}_${S.area}_${S.p}`); return u.toString();
}
const TEXTOS_CTA = ["Quero o meu plano de 30 dias", "Quero começar hoje, sem risco", "Quero viver isso também", "Garantir o meu plano agora", "Sim, eu quero voltar a orar", "🙏 Começar o Dia 1 hoje"];
let ctaN = 0;
const cta = (t) => { if (ctaN >= CFG.ctas) return ""; const txt = t || TEXTOS_CTA[ctaN]; ctaN++; return `<a class="btn grande pulse" data-cta href="${checkoutUrl()}">${txt}</a><p class="hint">🔒 Compra segura · ⚡ Acesso imediato</p>`; };
const areaNome = () => ({ saude: "saúde", familia: "família", financas: "vida financeira" }[S.area]);

function blocoPreco() {
  return `<div class="card gold price"><span class="badge">Preço de lançamento</span><div style="margin-top:10px"><s>De R$ ${Q.precoDe},00</s></div>
  <div class="v">R$ ${Q.precoPor},00</div><p style="margin:0;font-size:13px">Pagamento único · válido até ${Q.prazo}</p>${cta()}</div>`;
}
const SEMANAS = [
  ["Semana 1", "Voltar para perto de Deus", "Dias 1 a 7: reaprender a conversar com Deus, sem palavras difíceis, 5 minutos por dia."],
  ["Semana 2", "Paz no meio da ansiedade", "Dias 8 a 14: orações para o medo, a insônia e os pensamentos que não param."],
  ["Semana 3", "Minha casa e quem eu amo", "Dias 15 a 21: orar pela família, pelos filhos e pela saúde de quem você ama."],
  ["Semana 4", "Provisão e gratidão", "Dias 22 a 30: entregar o trabalho e o sustento a Deus e terminar agradecendo."]];
function blocoProduto() {
  const it = [
    ["📖", "30 devocionais diários", "Um por dia: versículo, reflexão e uma oração pronta. 5 minutos."],
    ["🗓️", "4 semanas com um caminho", "Do primeiro dia ao trigésimo, você sabe exatamente o que orar."],
    ["🕯️", "Orações para momentos de crise", "Para a madrugada, o medo, a ansiedade e a notícia difícil."],
    ["🏠", "Versículos para declarar sobre a sua casa", "Para ler em voz alta sobre a sua família."],
    ["📱", "No seu celular, na hora, para sempre", "Você recebe o acesso por e-mail logo depois do pagamento."]];
  const prev = `<div class="dia" style="margin:14px 0 0;padding:16px"><h3 style="font-size:22px">Dia 1 · ${esc(S.P.dia1.titulo)}</h3><p class="verse" style="font-size:18px">${esc(S.P.versiculo)}</p><span class="ref">${S.P.ref}</span></div>`;
  return `<h2>O que você recebe no <em>30 Dias de Oração com Deus</em></h2>
  <div class="livro"><img src="/assets/livro.webp" alt="Livro 30 Dias de Oração com Deus"><i class="brilho"></i></div>
  <p class="carlbl">Seus 30 dias com Deus, passo a passo</p>
  <div class="car" id="car">${SEMANAS.map(([n, t, d]) => `<div class="slide"><span class="sn">${n}</span><h3>${t}</h3><p>${d}</p></div>`).join("")}</div>
  <div class="dots" id="dots">${SEMANAS.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>
  ${it.map(([e, t, d]) => `<div class="ent"><span class="ic">${e}</span><div><b>${t}</b><small>${d}</small></div></div>`).join("")}
  ${CFG.trava ? `<p style="margin-top:16px">Veja como começa o seu plano, ${esc(nome())}:</p><div class="lock"><div class="blur">${prev}<div class="dia" style="padding:16px;margin-top:8px"><h3 style="font-size:22px">Dia 2 · Dia 3 · Dia 4…</h3><p>Oração do dia, reflexão e o que fazer hoje, um passo de cada vez até o Dia 30.</p></div></div><div class="lk">🔒<b style="font-size:16px;margin:6px 0">Liberado logo após a inscrição</b>Os 30 dias completos, no seu celular</div></div>` : `<p style="margin-top:16px">Uma prévia de como é por dentro:</p>${prev}`}`;
}
function ativarVideo() {
  const box = $("#vsl"); if (!box) return;
  const v = box.querySelector("video"), som = $("#som"), dn = $("#denovo"), vp = $("#vp"); let comSom = false, musTocava = false;
  const tocar = () => v.play().catch(() => {});
  new IntersectionObserver(es => es.forEach(e => { if (!comSom) e.isIntersecting ? tocar() : v.pause(); }), { threshold: .4 }).observe(box);
  v.addEventListener("ended", () => { if (!comSom) { v.currentTime = 0; tocar(); return; } dn.hidden = false; ev("Video_Fim", { personagem: S.p }); if (musTocava && musOn) mus.play().catch(() => {}); });
  v.addEventListener("timeupdate", () => { if (!comSom || !v.duration) return; const r = v.currentTime / v.duration; vp.style.width = (100 * (1 - Math.pow(1 - r, 2.2))) + "%"; });
  som.onclick = () => { comSom = true; som.hidden = true; v.muted = false; v.currentTime = 0; musTocava = !mus.paused; mus.pause(); tocar(); ev("Video_Som", { personagem: S.p }); };
  dn.onclick = () => { dn.hidden = true; v.currentTime = 0; mus.pause(); tocar(); };
  v.onclick = () => { if (!comSom) return som.onclick(); v.paused ? tocar() : v.pause(); };
}
function ativarCarrossel() {
  const c = $("#car"), d = $("#dots"); if (!c) return;
  const dots = [...d.children]; let i = 0, parado = false;
  c.addEventListener("scroll", () => { const n = Math.round(c.scrollLeft / c.clientWidth); dots.forEach((x, k) => x.classList.toggle("on", k === n)); i = n; }, { passive: true });
  c.addEventListener("touchstart", () => parado = true, { passive: true });
  setInterval(() => { if (parado || document.hidden) return; i = (i + 1) % dots.length; c.scrollTo({ left: i * c.clientWidth, behavior: "smooth" }); }, 3500);
}
function blocoGarantia() {
  return `<div class="card garantia"><img class="selo-img" src="/assets/selo-garantia.webp" alt="Garantia de 7 dias"><h2 style="font-size:24px">Risco zero para você</h2>
  <p>Comece hoje. Se nos primeiros 7 dias você sentir que não é para você, devolvemos 100% do valor. Sem perguntas.${V === "A" ? " O único risco é continuar como está." : ""}</p>${cta()}</div>`;
}
const EXEMPLOS = [
  { nome: "Nome da cliente", cidade: "Cidade - UF", texto: "Aqui entra o que a cliente escreveu sobre o plano, com as palavras dela. Exemplo de tamanho: duas ou três linhas contando como foram os primeiros dias de oração." },
  { nome: "Nome do cliente", cidade: "Cidade - UF", texto: "Segundo depoimento real. Copie o texto da mensagem que a pessoa mandou no WhatsApp ou no direct e peça a autorização dela para publicar." },
  { nome: "Nome da cliente", cidade: "Cidade - UF", texto: "Terceiro depoimento real. Quanto mais específico (qual dia, o que mudou), mais as pessoas confiam." }];
function blocoFeedback() {
  const modelo = /modelo/.test(location.search);
  const lista = (Q.depoimentos && Q.depoimentos.length) ? Q.depoimentos : (modelo ? EXEMPLOS : []);
  const cards = lista.map(d => `<div class="dep">${modelo && lista === EXEMPLOS ? '<span class="exemplo">EXEMPLO · troque por um real</span>' : ""}<div class="dh"><span class="av">${esc(d.nome.charAt(0))}</span><div><b>${esc(d.nome)}</b><small>${esc(d.cidade || "")}</small><div class="st">★★★★★</div></div></div><p>“${esc(d.texto)}”</p></div>`).join("");
  return `${cards ? `<section><h2>O que estão <em>dizendo</em></h2>${cards}</section>` : ""}<section id="fbsec" style="display:none"><h2>Conversas reais no <em>WhatsApp</em></h2><div class="fb" id="fbgrid"></div></section>`;
}
function carregarFeedbacks() {
  const g = $("#fbgrid"), sec = $("#fbsec"); if (!g) return;
  const modelo = /modelo/.test(location.search);
  for (let i = 1; i <= Q.feedbacks; i++) {
    const slot = document.createElement("div"); g.appendChild(slot);
    const im = new Image(); im.alt = "Mensagem de quem fez o plano"; im.src = `/assets/feedback/${i}.jpg`;
    im.onload = () => { slot.replaceWith(im); sec.style.display = ""; };
    im.onerror = () => { if (modelo) { slot.className = "fbph"; slot.innerHTML = `Print de feedback ${i}<br><br>/assets/feedback/${i}.jpg`; sec.style.display = ""; } else slot.remove(); };
  }
}
function blocoFAQ() {
  const f = [["Preciso ser de alguma igreja?", "Não. O plano é para qualquer pessoa que quer voltar a conversar com Deus, de qualquer igreja ou de nenhuma."],
    ["Sou ruim de tecnologia. Vou conseguir?", "Vai. Você recebe o acesso por e-mail e abre no celular, como uma mensagem. Linguagem simples, um dia de cada vez."],
    ["Quanto tempo por dia?", "Cerca de 5 minutos. Dá para fazer de manhã, no almoço ou antes de dormir."],
    ...(S.area === "saude" ? [["Isso substitui o meu tratamento?", "Não. A oração caminha junto com o cuidado médico. Continue o seu tratamento e as suas consultas, e leve a sua saúde a Deus todos os dias."]] : []),
    ["Como recebo?", "Logo depois do pagamento, você recebe no e-mail o acesso à área de membros. Acesso imediato."],
    ["E se eu não gostar?", "Você tem 7 dias de garantia. Pediu, devolvemos 100%."]];
  return `<h2>Perguntas frequentes</h2>${f.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}`;
}
function respostas() {
  const r = [`Você contou que vive isto: ${S.dor.label.toLowerCase()}`, `Isso não é de agora: ${S.tempo.label.toLowerCase()}`, `Você já tentou: ${S.tent.label.toLowerCase()}`, `Sobre a sua oração: ${S.oracao.label.toLowerCase()}`];
  return `<div class="card"><h2 style="font-size:22px;text-align:left">O que você me contou</h2><ul class="list${V === "A" ? " x" : ""}">${r.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
}

function resultado() {
  ctaN = 0; const P = S.P;
  const hero = `<span class="tag">Seu resultado</span><h1 style="font-size:28px">${esc(nome())}, quem viveu o que você vive foi</h1>
    <div class="hero"><img src="${P.img}" alt=""><div class="cap"><small>${areaNome()}</small><h2>${esc(P.titulo)}</h2></div></div>`;
  const historia = `<div class="card"><p style="text-align:left;margin:0;color:var(--ink)">${esc(P.historia)}</p></div>
    <div class="card gold"><p class="verse">${esc(P.versiculo)}</p><span class="ref">${P.ref}</span></div>`;
  const msg = `<p style="margin-top:18px">${esc(nome())}, ${esc(P.titulo.charAt(0).toLowerCase() + P.titulo.slice(1))} tem uma palavra para você:</p>
    <div class="vsl" id="vsl"><video playsinline muted autoplay preload="auto" poster="/assets/video/${S.p}.jpg" src="/assets/video/${S.p}.mp4"></video>
    <button class="som" id="som"><span class="si">🔊</span><b>Toque para ouvir</b><small>a mensagem para você</small></button>
    <button class="denovo" id="denovo" hidden>↺ Assistir de novo</button><div class="vprog"><i id="vp"></i></div></div>`;
  const quebra = `<div class="card"><div class="item"><span class="e">1</span><div><b>Como isso aparece em você</b><small>${esc(P.espelho)}.</small></div></div>
    <div class="item"><span class="e">2</span><div><b>Onde pesa mais</b><small>Na sua ${areaNome()}.</small></div></div>
    <div class="item"><span class="e">3</span><div><b>O seu Salmo deste ano</b><small>Salmo ${S.salmo}. Leia hoje, com calma.</small></div></div></div>`;
  const ponte = `<div class="card gold"><p style="margin:0;color:var(--ink)">Descobrir quem viveu a sua história foi o primeiro passo. Agora falta o principal: <b>voltar a conversar com Deus todos os dias</b>, como ${esc(P.nome)} fez. É isso que o <b>30 Dias de Oração com Deus</b> faz com você, em 5 minutos por dia.</p></div>`;
  const jornada = `<div class="card jorn"><h3>Sua jornada com os <em>30 Dias de Oração</em></h3>
    <svg viewBox="0 0 320 175" role="img" aria-label="Jornada de 30 dias"><defs><linearGradient id="jg" x1="0" x2="1"><stop offset="0" stop-color="#ff6b6b"/><stop offset=".5" stop-color="#f3c34d"/><stop offset="1" stop-color="#6fd39a"/></linearGradient></defs>
    <path d="M22 128 C60 122 85 116 112 109 S180 88 205 80 S270 52 298 40" fill="none" stroke="url(#jg)" stroke-width="5" stroke-linecap="round" class="jline"/>
    <circle cx="22" cy="128" r="9" fill="#ff6b6b"/><circle cx="112" cy="109" r="7" fill="#f3c34d"/><circle cx="205" cy="80" r="7" fill="#f3c34d"/><circle cx="298" cy="40" r="10" fill="#6fd39a"/>
    <text x="298" y="20" text-anchor="end" class="jfim">Em paz com Deus</text>
    <text x="22" y="162" text-anchor="start">Você hoje</text><text x="112" y="162" text-anchor="middle">Dia 7</text><text x="205" y="162" text-anchor="middle">Dia 15</text><text x="298" y="162" text-anchor="end">Dia 30</text></svg></div>`;
  const fecha = (t) => `<div style="margin-top:28px"><h2>${t}</h2><p>Acesso imediato no celular · 5 minutos por dia · Garantia de 7 dias.</p></div>`;

  if (V === "C") return `${hero}${historia}${msg}
    <div class="card gold" style="margin-top:22px"><h2 style="font-size:24px">Vamos orar juntos agora?</h2><p style="margin:0">É só 5 minutos. O Dia 1 é de graça, e foi feito para quem está vivendo o que você vive.</p>
    <button class="btn pulse" id="dia1">🙏 Orar o Dia 1 agora</button></div>`;

  const medidor = CFG.medidor ? `<div class="card"><div class="row"><b>Nível de peso espiritual: <span style="color:var(--red)">${S.nivel >= 70 ? "Alto" : "Médio"}</span></b><b style="color:var(--red);font-size:22px">${S.nivel}%</b></div><div class="meter"><i id="mt" style="left:0"></i></div><p class="hint" style="text-align:left">Calculado a partir do tempo, da dor e da sua vida de oração que você contou.</p></div>` : "";
  const timer = CFG.timer ? `<div class="timer">⏳ Seu resultado com condição especial <b id="tm">10:00</b> · R$ ${Q.precoPor}</div>` : "";

  if (V === "A") return `${timer}${hero}${blocoPreco()}${ponte}${msg}${medidor}${respostas()}${cta()}${quebra}${historia}${blocoProduto()}${cta()}${blocoGarantia()}${blocoFeedback()}${cta()}${blocoFAQ()}${fecha(`${esc(nome())}, ${esc(P.nome)} não desistiu. <em>Falta você.</em>`)}${jornada}${blocoPreco()}<p class="foot">© Sobre Encorajar · @sobreencorajar</p>`;
  return `${hero}${historia}${msg}${respostas()}${quebra}${ponte}${blocoProduto()}${blocoPreco()}${blocoGarantia()}${blocoFeedback()}${blocoFAQ()}${fecha(`${esc(nome())}, a mesma fidelidade que Deus teve com ${esc(P.nome)} está disponível para <em>você</em>.`)}${jornada}${cta("Quero começar hoje →")}<p class="foot">© Sobre Encorajar · @sobreencorajar</p>`;
}

function posResultado() {
  evStd("ViewContent", { content_name: "30 Dias de Oracao", value: Q.precoPor, currency: "BRL", content_category: S.p });
  document.querySelectorAll("[data-cta]").forEach(a => a.onclick = () => { evStd("InitiateCheckout", { value: Q.precoPor, currency: "BRL", content_name: S.p }); });
  const mt = $("#mt"); if (mt) setTimeout(() => mt.style.left = `calc(${S.nivel}% - 2px)`, 300);
  const tm = $("#tm"); if (tm) { const k = "se_timer"; let fim = +sessionStorage.getItem(k); if (!fim) { fim = Date.now() + 6e5; sessionStorage.setItem(k, fim); }
    const up = () => { const r = Math.max(0, fim - Date.now()); tm.textContent = r ? `${String(Math.floor(r / 6e4)).padStart(2, "0")}:${String(Math.floor(r / 1e3) % 60).padStart(2, "0")}` : `até ${Q.prazo}`; if (r) setTimeout(up, 1000); }; up(); }
  carregarFeedbacks(); ativarCarrossel(); ativarVideo();
  if (!$(".stick") && document.querySelector("[data-cta]")) {
    const st = document.createElement("a"); st.className = "stick"; st.href = checkoutUrl(); st.setAttribute("data-cta", "");
    st.innerHTML = `QUERO MEU PLANO AGORA <small>R$ ${Q.precoPor},00 · acesso imediato</small>`; document.body.appendChild(st);
    st.onclick = () => evStd("InitiateCheckout", { value: Q.precoPor, currency: "BRL", content_name: S.p, posicao: "fixo" });
    const chk = () => document.body.classList.toggle("tem-stick", scrollY > 700); addEventListener("scroll", chk, { passive: true }); chk();
  }
  const d1 = $("#dia1"); if (d1) d1.onclick = () => { ev("Dia1_Inicio"); telaDia1(); };
}

// ---------- Versão C: Dia 1 grátis ----------
function telaDia1() {
  const P = S.P, d = P.dia1, oracao = d.oracao.replace(/\(a\)/g, "");
  app.innerHTML = `<div class="s on"><span class="tag">Dia 1 de 30 · grátis</span><h2>${esc(d.titulo)}</h2>
  <div class="dia"><p class="verse">${esc(P.versiculo)}</p><span class="ref">${P.ref}</span>
  <div class="bx"><b>Reflexão</b>${esc(nome())}, ${esc(/^(Ela|O|A) /.test(d.reflexao) ? d.reflexao.charAt(0).toLowerCase() + d.reflexao.slice(1) : d.reflexao)}</div>
  <div class="bx"><b>Ore comigo</b>${esc(d.oracao)}</div>
  <div class="bx"><b>Para hoje</b>${esc(d.paraHoje)}</div></div>
  ${player("Ouvir a oração do Dia 1", oracao).replace("data-play", `data-play data-txt="${esc(oracao)}" data-src="/assets/voz/${S.p}-oracao.mp3?v=2"`)}
  <button class="btn pulse" id="fim">✅ Concluí o Dia 1</button></div>`;
  scrollTo(0, 0); $("#bar").style.width = "100%";
  $("#fim").onclick = () => { ev("Dia1_Concluido"); telaVendaC(); };
}
function telaVendaC() {
  ctaN = 0;
  app.innerHTML = `<div class="s on"><span class="tag">Dia 1 concluído ✓</span><h2>${esc(nome())}, você acabou de dar o primeiro passo.</h2>
  <p>Como você está se sentindo agora?</p><div class="emo"><button>🙂</button><button>😢</button><button>🙏</button><button>😌</button></div>
  <div class="card"><div class="row"><b>Seu progresso</b><b style="color:var(--green)">1 de 30</b></div><div class="prog">${Array.from({ length: 30 }, (_, i) => `<i class="${i ? "" : "ok"}"></i>`).join("")}</div>
  <p style="margin:6px 0 0;text-align:left">Esse foi o Dia 1. Os outros 29 dias seguem o mesmo jeito: 5 minutos, um versículo, uma reflexão e uma oração pronta. É assim que ${esc(S.P.nome)} reconstruiu a vida: um dia de cada vez com Deus.</p></div>
  ${blocoProduto()}${blocoPreco()}${blocoGarantia()}${blocoFeedback()}
  <div class="card" id="wbox"><h2 style="font-size:22px">Ainda não está pronto(a)?</h2><p>Deixe o seu WhatsApp e receba o Dia 2 amanhã, de graça.</p>
  <input class="in" id="wa2" inputmode="tel" placeholder="(00) 00000-0000"><label class="chk"><input type="checkbox" id="ok2" checked> Aceito receber mensagens do Sobre Encorajar. Posso sair quando quiser.</label>
  <button class="btn" id="w2" style="background:#1d2547;color:var(--gold2);box-shadow:none;border:1px solid var(--gold)">Quero receber o Dia 2</button></div>
  ${blocoFAQ()}<p class="foot">© Sobre Encorajar · @sobreencorajar</p></div>`;
  scrollTo(0, 0);
  app.querySelectorAll(".emo button").forEach(b => b.onclick = () => { app.querySelectorAll(".emo button").forEach(x => x.classList.remove("on")); b.classList.add("on"); ev("Dia1_Sentimento", { s: b.textContent }); });
  $("#w2").onclick = () => { const n = $("#wa2").value.replace(/\D/g, ""); if (n.length < 10 || !$("#ok2").checked) { $("#wa2").focus(); return; } S.whats = n; lead("dia2"); $("#wbox").innerHTML = `<h2 style="font-size:22px">Combinado, ${esc(nome())} 🙏</h2><p style="margin:0">Amanhã o Dia 2 chega no seu WhatsApp.</p>`; };
  posResultado();
}

render();
})();
