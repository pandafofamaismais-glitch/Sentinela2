function obterUsuario() {
  try {
    return JSON.parse(localStorage.getItem("usuario"));
  } catch {
    return null;
  }
}

function obterHeaders() {
  const usuario = obterUsuario();

  return {
    "Content-Type": "application/json",
    tipo: usuario?.tipo || "",
    usuario: usuario?.usuario || ""
  };
}

async function apiFetch(url, opcoes = {}) {
  const cabecalhos = {
    ...obterHeaders(),
    ...(opcoes.headers || {})
  };

  if (opcoes.body instanceof FormData) {
    delete cabecalhos["Content-Type"];
  }

  const resposta = await fetch(url, {
    ...opcoes,
    headers: cabecalhos
  });

  if (!resposta.ok) {
    const dados = await resposta.json().catch(() => ({}));
    throw new Error(dados.erro || `Erro HTTP ${resposta.status}`);
  }

  if (resposta.status === 204) return null;

  return resposta.json();
}

function sair() {
  localStorage.removeItem("usuario");
  window.location.replace("index.html");
}

function voltarLogin() {
  window.location.href = "index.html";
}

function protegerPagina() {
  const usuario = obterUsuario();

  if (!usuario) {
    window.location.replace("index.html");
    return false;
  }

  return true;
}

function redirecionarUsuario(tipo) {
  const paginas = {
    administrador: "admin.html",
    atendimento: "atendimento.html",
    triagem: "triagem.html",
    medico: "medico.html",
    medicacoes: "medicacoes.html"
  };

  const pagina = paginas[String(tipo || "").toLowerCase()];

  if (pagina) {
    window.location.href = pagina;
  }
}

function mostrarUsuario(elementoId = "usuarioLogado") {
  const usuario = obterUsuario();
  const elemento = document.getElementById(elementoId);

  if (elemento && usuario) {
    elemento.textContent = usuario.nome || usuario.usuario;
  }
}