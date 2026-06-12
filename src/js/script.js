const modal = document.getElementById("modal");
const modalTitulo = document.getElementById("modalTitulo");
const modalCorpo = document.getElementById("modalCorpo");
const fecharModal = document.getElementById("fecharModal");

/* =========================
   USUÁRIOS FIXOS
========================= */

const usuarios = [
    {
        id: 1,
        nome: "Ana Lima",
        email: "cliente@pascal.com",
        senha: "123",
        tipo: "cliente"
    },

    {
        id: 2,
        nome: "Carlos Ferreira",
        email: "profissional@pascal.com",
        senha: "123",
        tipo: "professor"
    },

    {
        id: 3,
        nome: "Escola Pascal",
        email: "educacional@pascal.com",
        senha: "123",
        tipo: "educacional"
    }
];

/* =========================
   MODAIS
========================= */

const conteudosModal = {

    login: {
        titulo: "Entrar",

        corpo: `
            <div style="
                background: #21262d;
                border: 1px solid #30363d;
                padding: 15px;
                border-radius: 10px;
                margin-bottom: 20px;
                color: #e6edf3;
            ">

                <h4 style="
                    color:#00c8a0;
                    margin-bottom:10px;
                ">
                    Usuários para teste
                </h4>

                <p>Cliente:</p>
                <small>cliente@pascal.com | 123</small>

                <br><br>

                <p>Educacional:</p>
                <small>educacional@pascal.com | 123</small>

            </div>

            <div class="modal-campo">
                <label>E-mail</label>
                <input
                    type="email"
                    id="loginEmail"
                    placeholder="Digite seu e-mail"
                >
            </div>

            <div class="modal-campo">
                <label>Senha</label>
                <input
                    type="password"
                    id="loginSenha"
                    placeholder="Digite sua senha"
                >
            </div>

            <button
                class="modal-botao"
                onclick="validarLogin()"
            >
                Entrar
            </button>
        `
    },

    register: {
        titulo: "Cadastro Desativado",

        corpo: `
            <p>
                Esta versão utiliza apenas usuários de demonstração.
            </p>

            <br>

            <p>
                Utilize um dos acessos disponíveis na tela de login.
            </p>
        `
    },

    profissional: {
        titulo: "Plano Profissional",

        corpo: `
            <p>
                Ideal para instrutores e criadores de cursos.
            </p>

            <ul class="modal-lista">
                <li>Publicação de cursos</li>
                <li>Gestão de alunos</li>
                <li>Dashboard profissional</li>
                <li>Certificados</li>
            </ul>

            <button class="modal-botao">
                Comprar Plano
            </button>
        `
    },

    empresarial: {
        titulo: "Plano Empresarial",

        corpo: `
            <p>
                Plataforma para treinamento corporativo.
            </p>

            <ul class="modal-lista">
                <li>Gestão de colaboradores</li>
                <li>Relatórios</li>
                <li>Treinamentos internos</li>
                <li>Suporte dedicado</li>
            </ul>

            <button class="modal-botao">
                Falar com Comercial
            </button>
        `
    },

    educacional: {
        titulo: "Plano Educacional",

        corpo: `
            <p>
                Plataforma para instituições de ensino.
            </p>

            <ul class="modal-lista">
                <li>Gestão de turmas</li>
                <li>Gestão de alunos</li>
                <li>Biblioteca de cursos</li>
                <li>Painel educacional</li>
            </ul>

            <button class="modal-botao">
                Solicitar Contato
            </button>
        `
    },

    profile: {
        titulo: "Meu Perfil",
        corpo: `
            <div class="modal-campo">
                <label>Nome:</label>
                <p>Usuário Pascal</p>
            </div>
            <div class="modal-campo">
                <label>E-mail:</label>
                <p>usuario@pascal.com</p>
            </div>
            <button class="modal-botao" onclick="logout()">
                Sair
            </button>
        `
    }
};

/* =========================
   MODAL
========================= */

function abrirModal(tipo) {

    const conteudo = conteudosModal[tipo];

    if (!conteudo) return;

    modalTitulo.innerHTML = conteudo.titulo;
    modalCorpo.innerHTML = conteudo.corpo;

    modal.classList.add("ativo");
}

function fecharModalAberto() {
    modal.classList.remove("ativo");
}

/* =========================
   LOGIN
========================= */

function validarLogin() {

    const email = document
        .getElementById("loginEmail")
        .value
        .trim();

    const senha = document
        .getElementById("loginSenha")
        .value
        .trim();

    const usuario = usuarios.find(
        usuario =>
            usuario.email === email &&
            usuario.senha === senha
    );

    if (!usuario) {

        alert(
            "E-mail ou senha inválidos."
        );

        return;
    }

    localStorage.setItem(
        "usuarioLogado",
        JSON.stringify(usuario)
    );

    const destino = usuario.email === "cliente@pascal.com"
        ? "src/pages/user.html"
        : "src/pages/adminstrative.html";

    window.location.href = destino;
}

/* =========================
   EVENTOS
========================= */

document
    .querySelectorAll("[data-modal]")
    .forEach(elemento => {

        elemento.addEventListener(
            "click",
            function (evento) {

                evento.preventDefault();

                abrirModal(
                    this.dataset.modal
                );
            }
        );
    });

fecharModal.addEventListener(
    "click",
    fecharModalAberto
);

modal.addEventListener(
    "click",
    function (evento) {

        if (evento.target === modal) {
            fecharModalAberto();
        }
    }
);

function logout() {
    fecharModalAberto();
    alert("Você saiu com sucesso.");
    window.location.href = "../../index.html";
}