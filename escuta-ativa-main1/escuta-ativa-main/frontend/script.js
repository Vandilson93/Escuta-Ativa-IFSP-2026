// criar a conta
const formCriar = document.querySelector("#form-criar");
if (formCriar) {
  formCriar.addEventListener("submit", async (e) => {
    e.preventDefault();

    const form = e.target;
    const dados = {
      nome: form.nome.value.trim(),
      email: form.email.value.trim(),
      senha: form.senha.value.trim()
    };

    try {
      const res = await fetch("http://localhost:3000/api/aluno/criar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados)
      });

      const resposta = await res.json();

      if (res.ok || resposta.success) {
        alert(resposta.message || "Conta criada com sucesso! Agora faça login.");
        window.location.href = "index.html"; // redireciona para login
      } else {
        alert(resposta.error || "Erro ao criar conta.");
      }

    } catch (err) {
      alert("Erro ao conectar com o servidor: " + err.message);
      console.error(err);
    }
  });
}

// login 
const formLogin = document.querySelector("#form-login");
if (formLogin) {
  formLogin.addEventListener("submit", async (e) => {
    e.preventDefault();

    const form = e.target;
    const dados = {
      email: form.email.value.trim(),
      senha: form.senha.value.trim()
    };

    try {
      const res = await fetch("http://localhost:3000/api/aluno/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados)
      });

      const resposta = await res.json();

      if (res.ok) {
        localStorage.setItem("usuarioLogado", JSON.stringify(resposta.usuario));
        const email = resposta.usuario.email;

        if (email.includes("@aluno.ifsp.edu.br")) {
          window.location.href = "perfil.html";
        } else if (email.includes("leni.piacezzi@ifsp.edu.br")) {
          window.location.href = "socio.html";
        } else if (email.includes("leandro.costa@ifsp.edu.br")) {
          window.location.href = "socio.html";
        } else {
          alert("Tipo de usuário desconhecido.");
        }
      } else {
        alert(resposta.error || "Erro ao fazer login.");
      }

    } catch (err) {
      alert("Erro ao conectar com o servidor: " + err.message);
      console.error(err);
    }
  });
}


//envio de mensagem
const formMensagem = document.querySelector("#mensagem");
const listaMensagens = document.querySelector("#lista-mensagens");

const listaVerde = document.getElementById("lista-mensagens-verde");
const listaAmarela = document.getElementById("lista-mensagens-amarela");
const listaVermelha = document.getElementById("lista-mensagens-vermelha");

if (formMensagem) {
  formMensagem.addEventListener("submit", async (e) => {
    e.preventDefault();

    const usuario = JSON.parse(localStorage.getItem("usuarioLogado"));
    if (!usuario) return alert("Usuário não logado.");

    const conteudo = e.target.mensagem.value.trim();
    if (!conteudo) return alert("Digite uma mensagem.");

    let destinatarioId;

    if (usuario.tipo === "aluno") {
      destinatarioId = 1; 
    } else {
      destinatarioId = localStorage.getItem("alunoRespondendo");
      if (!destinatarioId) return alert("Clique em uma mensagem do ALUNO antes de responder!");
    }

    const texto = conteudo.toLowerCase();
    let prioridade = "baixa";

    if (texto.includes("matar") || texto.includes("morrer") || texto.includes("suicidar")) {
      prioridade = "critica";
    } else if (texto.includes("não aguento mais") || texto.includes("triste") || texto.includes("depressão")) {
      prioridade = "alta";
    } else if (texto.includes("ansioso") || texto.includes("estressado") || texto.includes("cansado")) {
      prioridade = "baixa";
    }

    try {
      const res = await fetch("http://localhost:3000/api/mensagem/enviar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          remetenteId: usuario.id,
          remetenteTipo: usuario.tipo,
          destinatarioId,
          conteudo,
          prioridade
        })
      });

      const data = await res.json();
      if (res.ok) {
        e.target.mensagem.value = "";
        carregarMensagens();
      } else {
        alert(data.erro || "Erro ao enviar mensagem.");
      }

    } catch (err) {
      alert("Erro ao conectar com o servidor: " + err.message);
      console.error(err);
    }
  });
}


async function carregarMensagens() {
  const usuario = JSON.parse(localStorage.getItem("usuarioLogado"));
  if (!usuario) return;

  try {
    const res = await fetch(`http://localhost:3000/api/mensagem/listar/${usuario.id}`);
    const mensagens = await res.json();

    if (listaVerde) listaVerde.innerHTML = "";
    if (listaAmarela) listaAmarela.innerHTML = "";
    if (listaVermelha) listaVermelha.innerHTML = "";
    listaMensagens.innerHTML = "";

    mensagens.forEach(m => {
      const div = document.createElement("div");
      div.classList.add("mensagem");
      div.innerHTML = `<strong>${m.remetente_nome}:</strong> ${m.conteudo}`;

      if (usuario.tipo === "socio" && m.remetente_tipo === "aluno") {
        div.style.cursor = "pointer";
        div.addEventListener("click", () => {
          localStorage.setItem("alunoRespondendo", m.remetente_id);
          alert("Respondendo para: " + m.remetente_nome);
        });
      }

      if (m.remetente_tipo === "socio") {
        listaMensagens.appendChild(div);
        return;
      }

      if (!listaVerde || !listaAmarela || !listaVermelha) {
        listaMensagens.appendChild(div);
        return;
      }

      switch (m.prioridade) {
        case "baixa":
          listaVerde.appendChild(div);
          break;
        case "media":
          listaAmarela.appendChild(div);
          break;
        case "alta":
        case "critica":
          listaVermelha.appendChild(div);
          break;
        default:
          listaAmarela.appendChild(div);
      }
    });

  } catch (err) {
    console.error("Erro ao carregar mensagens:", err);
  }
}

carregarMensagens();
