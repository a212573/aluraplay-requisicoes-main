// Substituímos a URL do localhost pelo caminho do arquivo local
// const urlApi = 'http://localhost:3000/videos';
const urlApi = './db.json'; 

async function listaVideos() {
    // const conexao = await fetch('http://localhost:3000/videos')
    const conexao = await fetch(urlApi);
    const conexaoConvertida = await conexao.json();
    
    // O json-server entregava direto a lista. O arquivo db.json costuma ter um objeto "videos"
    // return conexaoConvertida
    return conexaoConvertida.videos || conexaoConvertida;
}

async function criarVideo(titulo, descricao, url, imagem) {
    // const conexao = await fetch('http://localhost:3000/videos', {
    const conexao = await fetch(urlApi, {
        method: "POST",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify({
            titulo: titulo,
            descricao: `${descricao} mil visualizações`,
            url: url,
            imagem: imagem
        })
    });
    if (!conexao.ok){
        // Mensagem ajustada para o contexto de servidor estático
        throw new Error("Não foi possível enviar o vídeo! (GitHub Pages não aceita POST em arquivos .json)");
    }
    const conexaoConvertida = await conexao.json();

    return conexaoConvertida;
}

async function buscaVideo(termoDeBusca) {
    // Como não existe servidor para filtrar via URL (?q=...), filtramos manualmente:
    // const conexao = await fetch(`http://localhost:3000/videos?q=${termoDeBusca}`)
    
    const conexao = await fetch(urlApi);
    const dados = await conexao.json();
    const lista = dados.videos || dados;

    // Filtro manual que substitui a busca do servidor
    const termo = termoDeBusca.toLowerCase();
    return lista.filter(video => 
        video.titulo.toLowerCase().includes(termo) || 
        video.descricao.toLowerCase().includes(termo)
    );
}

export const conectaApi = {
    listaVideos,
    criarVideo,
    buscaVideo
}