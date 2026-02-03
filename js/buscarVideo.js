import { conectaApi } from "./conectaApi.js"
import constroiCard from "./mostrarVideos.js"

async function buscarVideo(evento) {
    evento.preventDefault()

    const dadosDePesquisa = document.querySelector("[data-pesquisa]").value
    const busca = await conectaApi.buscaVideo(dadosDePesquisa)
    
    const lista = document.querySelector("[data-lista]")

    while (lista.firstChild) {
        lista.removeChild(lista.firstChild)
    }

    busca.forEach(elemento => lista.appendChild(constroiCard(elemento.titulo, elemento.descricao, elemento.url, elemento.imagem)))
    
    if (busca.length == 0) {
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
                    ERRO: Não existem vídeos com esse termo!
                </h2>
                <p style="color: #666; margin-top: 10px;">Verifique sua conexão ou o servidor local.</p>
                <a href="javascript:location.reload()" style="margin-top: 20px; color: #24b9ff; text-decoration: none; font-weight: bold;">[ Tentar Novamente ]</a>
            </div>
        `;
    }

}

const botaoDePesquisa = document.querySelector("[data-botao-pesquisa]")

botaoDePesquisa.addEventListener('click', evento => buscarVideo(evento))