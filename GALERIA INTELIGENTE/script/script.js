class Galeria {
    constructor(containerId) {
        this.fotos = [];
        this.container = document.getElementById(containerId);
    }

    adicionarFoto(novaFoto) {
        this.fotos.push(novaFoto);
        this.renderizar();
    }

    renderizar() {
        this.container.innerHTML = "";
        this.fotos.forEach(foto => {
            const card = document.createElement('div');
            card.className = 'foto-card';
            card.innerHTML = `
                <img src="${foto.url}" alt="${foto.legenda}">
                <p> <strong> ${foto.legenda} </strong> </p>
                <small> ${foto.obterCoordenadas()} </small>
            `;
            this.container.appendChild(card);
        });
    }
}

// Inicializando o sistema
const minhaGaleria = new Galeria('galeria-container');
const video = document.getElementById('webcam');
const canvas = document.getElementById('canvas');

// Iniciar câmera
iniciarCamera(video);

// Evento de captura
document.getElementById('btn-capturar').addEventListener('click', async () => {
    const legenda = document.getElementById('legenda').value;

    const coords = await obterLocalizacao();

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    const imagemURL = canvas.toDataURL('image/png');

    const novaFoto = new Foto(imagemURL, legenda, coords.latitude, coords.longitude);

    minhaGaleria.adicionarFoto(novaFoto);
})