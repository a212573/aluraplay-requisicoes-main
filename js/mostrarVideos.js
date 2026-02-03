import { conectaApi } from "./conectaApi.js"

const lista = document.querySelector("[data-lista]")

export default function constroiCard(titulo, descricao, url, imagem) {
    const video = document.createElement("li")
    video.className = "videos__item"
    video.innerHTML = `
    <iframe width="100%" height="72%" src="${url}"
                title="${titulo}" frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen></iframe>
            <div class="descricao-video">
                <img src="${imagem}" alt="logo canal alura">
                <h3>"${titulo}"</h3>
                <p>"${descricao}"</p>
            </div>
    `
    return video
}

async function listaVideos() {
    try {
        const listaApi = await conectaApi.listaVideos();
        listaApi.forEach(elemento => lista.appendChild(constroiCard(elemento.titulo, elemento.descricao, elemento.url, elemento.imagem)));
    } catch {
        // Injetando o HTML com CSS Inline e a imagem do ícone
        lista.innerHTML = `
            <div style="
                display: flex; 
                flex-direction: column; 
                align-items: center; 
                justify-content: center; 
                width: 100%; 
                min-height: 300px; 
                text-align: center; 
                color: #FF0000; 
                font-family: Arial, sans-serif;
            ">
                <img src="https://cdn-icons-png.flaticon.com/512/753/753345.png" 
                     alt="Ícone de Erro" 
                     style="width: 120px; height: 120px; margin-bottom: 20px;">
                
                <h2 style="
                    font-size: 2rem; 
                    font-weight: bold; 
                    margin: 0;
                    text-transform: uppercase;
                ">
                    ERRO: Não foi possível carregar a lista de vídeos!
                </h2>
                <p style="color: #666; margin-top: 10px;">Verifique sua conexão ou o servidor local.</p>
                <a href="javascript:location.reload()" style="margin-top: 20px; color: #24b9ff; text-decoration: none; font-weight: bold;">[ Tentar Novamente ]</a>
            </div>
        `;
    }
}

listaVideos()