/* ============ Carpinnelly Cell — dados e funções comuns ============ */

// ---------- CATÁLOGO (mude os preços aqui) ----------
const MEMORIAS = [
  { id: "256", nome: "256 GB", extra: 0 },
  { id: "512", nome: "512 GB", extra: 1500 },
  { id: "1tb", nome: "1 TB",   extra: 4500 },
  { id: "2tb", nome: "2 TB",   extra: 9000 },
];

const PRODUTOS = {
  duo: {
    id: "duo",
    nome: "iPhone Duo",
    precoBase: 18450,
    modelos: null,
    cores: [
      { id: "branco",  nome: "Branco-estrela", hex: "#f1f1ee" },
      { id: "noturno", nome: "Céu noturno",    hex: "#2f3b4b" },
    ],
    capa: "img/duo-aberto.jpg",
    galeria: [
      { src: "img/duo-cores.jpg" },
      { src: "img/duo-aberto.jpg" },
      { src: "img/duo-costas.jpg" },
    ],
    resumoCard: "Dobrável: abre e vira tela grande.",
    destaques: [
      ["📱", "Duas telas: 7,6 polegadas aberta e 5,4 polegadas por fora."],
      ["🛡️", "Corpo forte, feito de titânio e vidro cerâmico."],
      ["📷", "Duas câmeras de 48 MP que tiram fotos bonitas sozinhas."],
      ["⚡", "Chip A20 Pro, rápido para jogos e inteligência artificial."],
      ["🔋", "Bateria dupla: até 44 horas de vídeo na tela externa."],
    ],
  },
  pro18: {
    id: "pro18",
    nome: "iPhone 18 Pro e iPhone 18 Pro Max",
    precoBase: 9650,
    modelos: [
      { id: "pro",    nome: "iPhone 18 Pro",     tela: "Tela de 6,3 polegadas", preco: 9650 },
      { id: "promax", nome: "iPhone 18 Pro Max", tela: "Tela de 6,9 polegadas", preco: 10300 },
    ],
    cores: [
      // faixa = onde a cor aparece na foto "pro-cameras.jpg" (em % da altura) | mini = foto pequena da sacola
      { id: "vinho",  nome: "Vinho",         hex: "#6b1230", faixa: [24.3, 45.8], mini: "img/mini-pro-vinho.jpg" },
      { id: "azul",   nome: "Azul-glacial",  hex: "#9cbcf0", faixa: [68.9, 100],  mini: "img/mini-pro-azul.jpg" },
      { id: "prata",  nome: "Prata",         hex: "#dedfe1", faixa: [45.8, 68.9], mini: "img/mini-pro-prata.jpg" },
      { id: "preto",  nome: "Preto",         hex: "#25262a", faixa: [0, 24.3],    mini: "img/mini-pro-preto.jpg" },
    ],
    capa: "img/pro-cores.jpg",
    galeria: [
      { src: "img/pro-cores.jpg" },
      { src: "img/pro-azul.jpg" },
      { src: "img/pro-brilho.jpg", cover: true },
    ],
    resumoCard: "Escolha entre o Pro e o Pro Max.",
    destaques: [
      ["📏", "Dois tamanhos: Pro com tela de 6,3 e Pro Max com tela de 6,9 polegadas."],
      ["📷", "Sistema com três câmeras na parte de trás."],
      ["🎨", "Quatro cores: vinho, azul-glacial, prata e preto."],
      ["💾", "Escolha a memória: de 256 GB até 2 TB."],
      ["🔋", "O Pro Max tem tela maior e bateria que dura ainda mais."],
    ],
  },
};

// ---------- FUNÇÕES ÚTEIS ----------
const dinheiro = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const guardar = (k, v) => { try { localStorage.setItem("cc_" + k, JSON.stringify(v)); } catch (e) {} };
const ler = (k, padrao) => { try { const v = localStorage.getItem("cc_" + k); return v ? JSON.parse(v) : padrao; } catch (e) { return padrao; } };
const apagar = (k) => { try { localStorage.removeItem("cc_" + k); } catch (e) {} };
const soNumeros = (t) => (t || "").replace(/\D/g, "");

// ---------- SACOLA ----------
const Sacola = {
  itens() { return ler("sacola", []); },
  salvar(l) { guardar("sacola", l); this.atualizarContador(); },
  adicionar(item) {
    const l = this.itens();
    // mesmo produto/cor/memória: soma a quantidade
    const igual = l.find((i) => i.modelo === item.modelo && i.cor === item.cor && i.memoria === item.memoria);
    if (igual) igual.qtd += 1; else l.push({ ...item, uid: Date.now() + Math.random(), qtd: 1, selecionado: true });
    this.salvar(l);
  },
  remover(uid) { this.salvar(this.itens().filter((i) => i.uid !== uid)); },
  mudar(uid, campos) { this.salvar(this.itens().map((i) => (i.uid === uid ? { ...i, ...campos } : i))); },
  selecionados() { return this.itens().filter((i) => i.selecionado); },
  subtotal(l = this.selecionados()) { return l.reduce((s, i) => s + i.preco * i.qtd, 0); },
  quantidade() { return this.itens().reduce((s, i) => s + i.qtd, 0); },
  atualizarContador() { $$(".contador-sacola").forEach((e) => (e.textContent = this.quantidade())); },
};

// ---------- CABEÇALHO, RODAPÉ E IMAGENS FLUTUANTES ----------
function montarCabecalho(etapa) {
  // etapa: 1 Escolher, 2 Personalizar, 3 Sacola, 4 Pagar
  const nomes = ["Escolher", "Personalizar", "Sacola", "Pagar"];
  const passos = nomes
    .map((n, i) => `<div data-n="${i + 1}" class="${i + 1 < etapa ? "feito" : i + 1 === etapa ? "atual" : ""}">${n}</div>`)
    .join("");
  document.body.insertAdjacentHTML(
    "afterbegin",
    `<header class="topo"><div class="topo-in">
        <a class="logo" href="index.html">Carpinnelly <span>Cell</span></a>
        <a class="sacola-link" href="sacola.html">🛍️ <span class="txt">Minha sacola</span> <b class="contador-sacola">0</b></a>
     </div></header>${etapa ? `<div class="passos">${passos}</div>` : ""}`
  );
  Sacola.atualizarContador();
}

function montarRodape() {
  document.body.insertAdjacentHTML(
    "beforeend",
    `<footer class="rodape-site"><b>Carpinnelly Cell</b><br>
     Site experimental, só para teste: nenhum pagamento real é feito e nenhum dado é enviado ou guardado.<br>
     Frete grátis na primeira compra.</footer><div class="toast" id="toast"></div>`
  );
}

function avisar(texto) {
  const t = $("#toast");
  t.textContent = texto;
  t.classList.add("on");
  setTimeout(() => t.classList.remove("on"), 2200);
}

function montarFlutuantes(modo) {
  // modo "alto" = home (mais visível) | padrão = páginas de formulário (mais discreto)
  if (modo === "baixo") document.body.classList.add("baixo");
  const imgs = [
    ["flutua-laranja-camera.jpg", "6%", "-4%", "460px", "-3deg", "4deg", "16s", "0s", "24px", "-40px"],
    ["flutua-azul.jpg", "58%", "-8%", "520px", "2deg", "-4deg", "19s", "-4s", "-30px", "-26px"],
    ["flutua-prata.jpg", "4%", "52%", "480px", "-4deg", "3deg", "17s", "-8s", "26px", "-30px"],
    ["flutua-tela.jpg", "62%", "46%", "520px", "3deg", "-2deg", "21s", "-2s", "-20px", "-44px"],
    ["flutua-cores.jpg", "-10%", "26%", "480px", "-2deg", "3deg", "23s", "-11s", "30px", "-24px"],
    ["flutua-laranja.jpg", "70%", "78%", "430px", "4deg", "-3deg", "18s", "-6s", "-24px", "-34px"],
    ["flutua-ios.jpg", "-6%", "82%", "520px", "-3deg", "2deg", "22s", "-9s", "20px", "-30px"],
  ];
  const camada = document.createElement("div");
  camada.id = "flutuantes";
  camada.innerHTML = imgs
    .map(
      ([f, x, y, w, r0, r1, t, d, dx, dy]) =>
        `<img src="img/${f}" alt="" style="left:${x};top:${y};width:${w};--r0:${r0};--r1:${r1};--t:${t};--d:${d};--dx:${dx};--dy:${dy}" data-v="${(Math.random() * 0.25 + 0.05).toFixed(2)}">`
    )
    .join("");
  document.body.prepend(camada);
  // efeito: as imagens se mexem um pouquinho quando a pessoa rola a página
  let esperando = false;
  window.addEventListener("scroll", () => {
    if (esperando) return;
    esperando = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      camada.style.transform = `translateY(${-y * 0.06}px)`;
      esperando = false;
    });
  }, { passive: true });
}

// ---------- ESTADO DO PAGAMENTO ----------
const Pedido = {
  ler() { return ler("pedido", null); },
  salvar(p) { guardar("pedido", p); },
  limpar() { apagar("pedido"); },
};

// Número do pedido aleatório
const numeroPedido = () => "CC-" + Math.floor(100000 + Math.random() * 900000);
