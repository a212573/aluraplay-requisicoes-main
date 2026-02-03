import { conectaApi } from "./conectaApi.js"
const formulario = document.querySelector("[data-formulario]")

async function criarVideo(evento) {
    evento.preventDefault()
    const imagem = document.querySelector("[data-imagem]").value
    const url = document.querySelector("[data-url]").value
    const titulo = document.querySelector("[data-titulo]").value
    const descricao = Math.floor(Math.random()*10).toString()
    try {
        await conectaApi.criarVideo(titulo, descricao, url, imagem)

        window.location.href = "../pages/envio-concluido.html"
    } catch (e) {
        // 1. Buscamos o conteúdo do arquivo HTML de conclusão
        fetch("../pages/envio-concluido.html")
            .then(response => response.text())
            .then(html => {
                // 2. Criamos um elemento temporário para manipular o HTML recebido
                const parser = new DOMParser();
                const doc = parser.parseFromString(html, 'text/html');

                // 3. Substituímos o conteúdo de sucesso pelo seu HTML de erro
                const container = doc.querySelector(".mensagem");
                if (container) {
                    container.innerHTML = `
                        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; width: 100%; text-align: center; color: #FF0000; font-family: 'Roboto', sans-serif;">
                            <img src="https://cdn-icons-png.flaticon.com/512/753/753345.png" 
                                 alt="Ícone de Erro" 
                                 style="width: 120px; height: 120px; margin-bottom: 20px;">
                            <h2 style="font-size: 2rem; font-weight: bold; margin: 0; text-transform: uppercase;">
                                ERRO: Não foi possível enviar o vídeo!
                            </h2>
                            <p style="color: #666; margin-top: 10px;">Verifique sua conexão ou o servidor local.</p>
                            <a href="javascript:location.reload()" style="margin-top: 20px; color: #24b9ff; text-decoration: none; font-weight: bold;">[ Tentar Novamente ]</a>
                        </div>
                    `;
                }

                // 4. Substituímos o conteúdo da página atual pelo HTML modificado
                document.documentElement.innerHTML = doc.documentElement.innerHTML;
            })
            .catch(err => {
                console.error("Erro ao carregar a página de destino:", err);
                alert("Erro ao enviar vídeo e não foi possível carregar a página de erro.");
            });
    }
}

formulario.addEventListener("submit", evento => criarVideo(evento))