
const formulario = document.getElementById("formLogin");

if (formulario) {

    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        // Pega os dados digitados
        const email = document.getElementById("email")
            .value.trim().toLowerCase();

        const senha = document.getElementById("senha").value;

        // Recupera os usuários cadastrados
        let usuarios = [];

        try {

            const dadosSalvos = localStorage.getItem("usuarios");

            usuarios = dadosSalvos ? JSON.parse(dadosSalvos) : [];

            if (!Array.isArray(usuarios)) {
                usuarios = [];
            }

        } catch (erro) {

            console.error("Erro ao ler usuários:", erro);

            alert("Erro ao acessar os usuários cadastrados!");

            return;
        }

        // Verifica se existem usuários cadastrados
        if (usuarios.length === 0) {

            alert("Nenhum usuário cadastrado. Faça seu cadastro primeiro!");

            return;
        }

        // Procura o usuário pelo e-mail
        const usuarioEncontrado = usuarios.find(usuario => {

            return usuario.email &&
                   usuario.email.trim().toLowerCase() === email &&
                   usuario.senha === senha;

        });

        // Verifica se encontrou
        if (!usuarioEncontrado) {

            console.log("E-mail digitado:", email);
            console.log("Usuários cadastrados:", usuarios);

            alert("E-mail ou senha incorretos!");

            return;
        }

        // Salva os dados do usuário logado
        const usuarioLogado = {

            nome: usuarioEncontrado.nome,

            email: usuarioEncontrado.email,

            usuario: usuarioEncontrado.usuario || usuarioEncontrado.email,

            foto: usuarioEncontrado.foto || null

        };

        localStorage.setItem(
            "usuarioLogado",
            JSON.stringify(usuarioLogado)
        );

        alert("Login realizado com sucesso! 💙");

        window.location.href = "index2.html";

    });

}
