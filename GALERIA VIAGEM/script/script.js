// Definição da classe - O molde
class Foto {
    constructor(url, legenda, lat, lon) {
        this.url = url;
        this.legenda = legenda;
        this.localizacao = { lat, lon };
        this.dataCriacao = new Date();
    }

    obterCoordenadas() {
        return `Lat: ${this.localizacao.lat.toFixed(2)}, Lon: ${this.localizacao.lon.toFixed(2)}`;
    }

    get resumo() {
        return `${this.legenda} - Capturada em: ${this.dataCriacao.toLocaleDateString()}`;
    }
}

const btn = document.querySelector("#btn-adicionar");
const galeria = document.querySelector("#galeria");
console.log(btn);

btn.addEventListener('click', () => {
    const url = document.querySelector("#ipt-url").value;
    const legenda = document.querySelector("#ipt-legenda").value;
    const lat = parseFloat(document.querySelector("#ipt-lat").value) || 0;
    const lon = parseFloat(document.querySelector("#ipt-lon").value) || 0;

    if (!url || !legenda) return alert("Por favor, insira a URL e a legenda.");

    const novaFoto = new Foto(url, legenda, lat, lon);

    // Instanciação - Criando objeto real a partir do molde
    const minhaFoto = new Foto(
        "https://www.passaromarron.com.br/wp-content/uploads/2025/01/por-do-sol-na-praia.jpg",
        "Pôr do sol na Praia",
        -23.5505,
        -46.6333
    );


    // Renderização no DOM - Usando o objeto na prática
    // const card = document.createElement("div");
    // card.className = 'card-foto';

    const card = document.getElementById('galeria')

    card.innerHTML =
        `
        <div class="card-foto" style="styles.card-foto">
            <img src="${novaFoto.url}" alt="${novaFoto.legenda}">
            <div class="card-info">
                <h3>${novaFoto.legenda}</h3>
                <p> ${novaFoto.resumo}</p>
                <div>
                    <small>📍 ${novaFoto.obterCoordenadas()}</small>
                </div>
            </div>
        
        </div>
    `;

    galeria.prepend(card);

    // Limpar form
    document.querySelectorAll("input").forEach(i => i.value = "");
});


