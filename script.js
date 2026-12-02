/* Elementos da página */
const campoSenha = document.getElementById("campo-senha");
const botaoVisibilidade = document.getElementById("botao-visibilidade");
const iconeOlho = document.getElementById("icone-olho");
const iconeOlhoFechado = document.getElementById("icone-olho-fechado");
const botaoAleatoria = document.getElementById("botao-aleatoria");
const botaoCopiar = document.getElementById("botao-copiar");
const mensagemCopia = document.getElementById("mensagem-copia");
const barraForca = document.getElementById("barra-forca");
const barraPreenchimento = document.getElementById("barra-preenchimento");
const textoForca = document.getElementById("texto-forca");
const textoPontos = document.getElementById("texto-pontos");
const listaCriterios = document.getElementById("lista-criterios");
const formularioSugestoes = document.getElementById("formulario-sugestoes");
const campoPalavra = document.getElementById("campo-palavra");
const erroPalavra = document.getElementById("erro-palavra");
const listaSugestoes = document.getElementById("lista-sugestoes");

/* Critérios de avaliação */
const criterios = [
  { id: "tamanho", texto: "Mínimo de 8 caracteres", teste: (senha) => senha.length >= 8 },
  { id: "maiuscula", texto: "Letra maiúscula", teste: (senha) => /\p{Lu}/u.test(senha) },
  { id: "minuscula", texto: "Letra minúscula", teste: (senha) => /\p{Ll}/u.test(senha) },
  { id: "numero", texto: "Número", teste: (senha) => /\p{N}/u.test(senha) },
  { id: "simbolo", texto: "Símbolo (ex: ! @ # $)", teste: (senha) => /[^\p{L}\p{N}]/u.test(senha) }
];

const niveis = {
  fraca: { nome: "Fraca", classe: "fraca" },
  media: { nome: "Média", classe: "media" },
  forte: { nome: "Forte", classe: "forte" }
};

/* Verificador de força */
function avaliarSenha(senha) {
  const resultados = criterios.map((criterio) => ({
    id: criterio.id,
    cumprido: criterio.teste(senha)
  }));
  const pontos = resultados.filter((resultado) => resultado.cumprido).length;
  return { pontos, nivel: classificarPontos(pontos), resultados };
}

function classificarPontos(pontos) {
  if (pontos <= 2) return niveis.fraca;
  if (pontos <= 4) return niveis.media;
  return niveis.forte;
}

/* Barra e lista de critérios */
function criarListaCriterios() {
  criterios.forEach((criterio) => {
    const item = document.createElement("li");
    item.className = "criterio";
    item.dataset.criterio = criterio.id;
    item.innerHTML = `<span class="criterio-marcador" aria-hidden="true">✓</span><span>${criterio.texto}</span>`;
    listaCriterios.appendChild(item);
  });
}

function atualizarInterface() {
  const senha = campoSenha.value;
  const avaliacao = avaliarSenha(senha);

  avaliacao.resultados.forEach((resultado) => {
    const item = listaCriterios.querySelector(`[data-criterio="${resultado.id}"]`);
    item.classList.toggle("cumprido", resultado.cumprido);
    item.setAttribute("aria-label", `${item.textContent.slice(1)}: ${resultado.cumprido ? "cumprido" : "não cumprido"}`);
  });

  barraPreenchimento.classList.remove("fraca", "media", "forte");
  textoForca.className = "";
  barraForca.setAttribute("aria-valuenow", avaliacao.pontos);

  if (senha.length === 0) {
    barraPreenchimento.style.width = "0";
    textoForca.textContent = "—";
    textoPontos.textContent = "";
    return;
  }

  barraPreenchimento.style.width = `${(avaliacao.pontos / criterios.length) * 100}%`;
  barraPreenchimento.classList.add(avaliacao.nivel.classe);
  textoForca.textContent = avaliacao.nivel.nome;
  textoForca.classList.add(`${avaliacao.nivel.classe}-texto`);
  textoPontos.textContent = `(${avaliacao.pontos}/${criterios.length} pontos)`;
}

function definirSenha(senha) {
  campoSenha.value = senha;
  atualizarInterface();
  campoSenha.classList.remove("campo-destacado");
  void campoSenha.offsetWidth;
  campoSenha.classList.add("campo-destacado");
}

/* Utilitários de aleatoriedade */
const letrasMaiusculas = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const letrasMinusculas = "abcdefghijkmnpqrstuvwxyz";
const numeros = "23456789";
const simbolos = "!@#$%&*?-_+=";

function inteiroAleatorio(maximo) {
  const valores = new Uint32Array(1);
  crypto.getRandomValues(valores);
  return valores[0] % maximo;
}

function escolherAleatorio(lista) {
  return lista[inteiroAleatorio(lista.length)];
}

function sequenciaAleatoria(conjunto, tamanho) {
  return Array.from({ length: tamanho }, () => escolherAleatorio(conjunto)).join("");
}

function embaralhar(texto) {
  const caracteres = [...texto];
  for (let i = caracteres.length - 1; i > 0; i--) {
    const j = inteiroAleatorio(i + 1);
    [caracteres[i], caracteres[j]] = [caracteres[j], caracteres[i]];
  }
  return caracteres.join("");
}

/* Sugestão de senhas */
const substituicoes = { a: "@", o: "0", e: "3", i: "1", s: "$" };

const animais = ["Tigre", "Lobo", "Gato", "Coruja", "Panda", "Tubarao", "Falcao", "Raposa", "Urso", "Leao", "Pinguim", "Dragao"];
const verbos = ["Ama", "Come", "Pula", "Voa", "Canta", "Danca", "Corre", "Sonha", "Chuta", "Desenha"];
const coisas = ["Pizza", "Lua", "Cafe", "Foguete", "Violao", "Chuva", "Bola", "Trovao", "Estrela", "Pipoca", "Guitarra", "Cometa"];

function numeroAleatorio(digitos) {
  return sequenciaAleatoria("0123456789", digitos);
}

function substituirCaracteres(palavra) {
  return [...palavra]
    .map((letra) => substituicoes[letra.toLowerCase()] ?? letra)
    .join("");
}

function capitalizar(palavra) {
  return palavra.charAt(0).toUpperCase() + palavra.slice(1).toLowerCase();
}

function limparPalavra(palavra) {
  return palavra
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^A-Za-z0-9]/g, "");
}

const modelosDeSugestao = [
  (nome) =>
    nome + escolherAleatorio(verbos) + escolherAleatorio(coisas) + escolherAleatorio(simbolos) + numeroAleatorio(2),
  (nome) =>
    escolherAleatorio(animais) + "." + nome + "." + escolherAleatorio(coisas) + escolherAleatorio(simbolos) + numeroAleatorio(3),
  (nome) =>
    substituirCaracteres(nome) + escolherAleatorio(simbolos) + escolherAleatorio(animais) + numeroAleatorio(4),
  (nome) =>
    escolherAleatorio(coisas) + escolherAleatorio(simbolos) + nome.toLowerCase() + escolherAleatorio(simbolos) + escolherAleatorio(animais) + numeroAleatorio(2),
  (nome) =>
    nome.charAt(0) + escolherAleatorio(animais) + escolherAleatorio(verbos) + escolherAleatorio(coisas) + escolherAleatorio(simbolos) + numeroAleatorio(3)
];

function gerarSugestoes(palavraBase) {
  const nome = capitalizar(limparPalavra(palavraBase));
  return modelosDeSugestao.map((modelo) => modelo(nome));
}

function exibirSugestoes(sugestoes) {
  listaSugestoes.innerHTML = "";

  sugestoes.forEach((sugestao) => {
    const avaliacao = avaliarSenha(sugestao);
    const porcentagem = (avaliacao.pontos / criterios.length) * 100;

    const item = document.createElement("li");
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "sugestao";
    botao.title = "Usar esta senha";
    botao.setAttribute("aria-label", `Usar a senha ${sugestao}, força ${avaliacao.nivel.nome}`);

    const textoSenha = document.createElement("span");
    textoSenha.className = "sugestao-senha";
    textoSenha.textContent = sugestao;

    const forca = document.createElement("span");
    forca.className = "sugestao-forca";
    forca.innerHTML = `
      <span class="etiqueta ${avaliacao.nivel.classe}">${avaliacao.nivel.nome}</span>
      <span class="mini-barra"><span class="${avaliacao.nivel.classe}" style="width: ${porcentagem}%"></span></span>
    `;

    botao.append(textoSenha, forca);
    botao.addEventListener("click", () => {
      definirSenha(sugestao);
      campoSenha.scrollIntoView({ behavior: "smooth", block: "center" });
      campoSenha.focus({ preventScroll: true });
    });

    item.appendChild(botao);
    listaSugestoes.appendChild(item);
  });
}

function aoGerarSugestoes(evento) {
  evento.preventDefault();
  const palavra = campoPalavra.value.trim();

  if (!limparPalavra(palavra)) {
    erroPalavra.textContent = "Digite uma palavra base com letras ou números.";
    listaSugestoes.innerHTML = "";
    campoPalavra.focus();
    return;
  }

  erroPalavra.textContent = "";
  exibirSugestoes(gerarSugestoes(palavra));
}

/* Extras */
function alternarVisibilidade() {
  const estaOculta = campoSenha.type === "password";
  campoSenha.type = estaOculta ? "text" : "password";
  iconeOlho.toggleAttribute("hidden", !estaOculta);
  iconeOlhoFechado.toggleAttribute("hidden", estaOculta);
  botaoVisibilidade.classList.toggle("ativo", estaOculta);
  const rotulo = estaOculta ? "Esconder senha" : "Mostrar senha";
  botaoVisibilidade.setAttribute("aria-label", rotulo);
  botaoVisibilidade.title = rotulo;
}

function gerarSenhaAleatoria(tamanho = 16) {
  const todos = letrasMaiusculas + letrasMinusculas + numeros + simbolos;
  const obrigatorios =
    escolherAleatorio(letrasMaiusculas) +
    escolherAleatorio(letrasMinusculas) +
    escolherAleatorio(numeros) +
    escolherAleatorio(simbolos);
  return embaralhar(obrigatorios + sequenciaAleatoria(todos, tamanho - obrigatorios.length));
}

let temporizadorMensagem;

function mostrarMensagemCopia(texto, ehErro = false) {
  mensagemCopia.textContent = texto;
  mensagemCopia.classList.toggle("erro-copia", ehErro);
  clearTimeout(temporizadorMensagem);
  temporizadorMensagem = setTimeout(() => {
    mensagemCopia.textContent = "";
  }, 2500);
}

function copiarComAlternativa(texto) {
  const areaTemporaria = document.createElement("textarea");
  areaTemporaria.value = texto;
  areaTemporaria.setAttribute("readonly", "");
  areaTemporaria.style.position = "fixed";
  areaTemporaria.style.opacity = "0";
  document.body.appendChild(areaTemporaria);
  areaTemporaria.select();
  const copiou = document.execCommand("copy");
  document.body.removeChild(areaTemporaria);
  return copiou;
}

async function copiarSenha() {
  const senha = campoSenha.value;

  if (!senha) {
    mostrarMensagemCopia("Não há senha para copiar.", true);
    return;
  }

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(senha);
    } else if (!copiarComAlternativa(senha)) {
      throw new Error("Falha ao copiar");
    }
    mostrarMensagemCopia("Senha copiada para a área de transferência!");
  } catch {
    mostrarMensagemCopia("Não foi possível copiar a senha.", true);
  }
}

/* Inicialização */
criarListaCriterios();
atualizarInterface();

campoSenha.addEventListener("input", atualizarInterface);
botaoVisibilidade.addEventListener("click", alternarVisibilidade);
botaoAleatoria.addEventListener("click", () => definirSenha(gerarSenhaAleatoria()));
botaoCopiar.addEventListener("click", copiarSenha);
formularioSugestoes.addEventListener("submit", aoGerarSugestoes);
