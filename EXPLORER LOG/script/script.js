const iptUrl = document.querySelector("#ipt-url");
const iptLegenda = document.querySelector("#ipt-legenda");
const iptLat = document.querySelector("#ipt-lat");
const iptLon = document.querySelector("#ipt-lon");
const btn = document.querySelector("#btn-adicionar");
const btnLocAtual = document.querySelector("#btn-locAtual");
const galeria = document.querySelector("#galeria");

// Definição da Classe Foto
class Foto {
    constructor(url, legenda, lat, lon) {
        this.url = url;
        this.legenda = legenda;
        this.localizacao = { lat, lon };
        this.dataCriacao = new Date();
    }

    get resumo() { 
        return `${this.legenda} - Capturada em ${this.dataCriacao.toLocaleDateString()}`;
    }

    obterCoordenadas() {
        return `${this.localizacao.lat.toFixed(2)}, ${this.localizacao.lon.toFixed(2)}`;
    }
}

const obterLocalizacao = () => {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            return reject("Geolocalização não suportada pelo navegador.");
        }
        navigator.geolocation.getCurrentPosition(
            (position) => resolve(position.coords),
            (error) => reject("Acesso à localização negado pelo usuário.")
        );
    });
};

const criarCard = (novaFoto) => {
    const card = document.createElement("div");
    card.className = "card-foto";

    card.innerHTML = `
        <img src="${novaFoto.url}" alt="${novaFoto.legenda}">
        <div class="card-info">
            <h3>${novaFoto.legenda}</h3>
            <!-- CORREÇÃO: Mudado de resumen para resumo -->
            <p>${novaFoto.resumo}</p>
            <div>
                <small>📍 ${novaFoto.obterCoordenadas()}</small>
            </div>
        </div>
    `;

    galeria.prepend(card);

    // Limpa os campos
    document.querySelectorAll(".form-card input").forEach(i => i.value = "");
};

// Criar usando localização recolhida
btnLocAtual.addEventListener("click", async () => {
    const url = iptUrl.value.trim();
    const legenda = iptLegenda.value.trim();

    if (!url || !legenda) {
        return alert("Por favor, insira a URL e a legenda primeiro.");
    }

    try {
        const coords = await obterLocalizacao();
        
        const novaFoto = new Foto(url, legenda, coords.latitude, coords.longitude);
        criarCard(novaFoto);

    } catch (erro) {
        alert(erro);
    } finally {
        btnLocAtual.textContent = "📍Localização Atual";
    }
});

// Criar usando localização passada
btn.addEventListener('click', () => {
    const url = iptUrl.value.trim();
    const legenda = iptLegenda.value.trim();
    const lat = parseFloat(iptLat.value) || 0;
    const lon = parseFloat(iptLon.value) || 0;

    if (!url || !legenda) {
        return alert("Por favor, insira a URL e a legenda.");
    }

    const novaFoto = new Foto(url, legenda, lat, lon);
    criarCard(novaFoto);
});