let indice = 0;
let intervalo;
let noticias = [];
const card0 = document.getElementById("card0");
const prevBtn0 = document.getElementById("prev0");
const nextBtn0 = document.getElementById("next0");
let lastUSD = null;
let lastWDO = null;
let lastWIN = null;
let activeEffects = []; 
let isEffectActive = true;
let calendarDate = new Date();
let selectedDate = new Date();
const olhoEsquerdo = document.getElementById("olhoEsquerdo");
const olhoDireito = document.getElementById("olhoDireito");
const container = document.getElementById('container');
const risadas = ['haha', 'ha', 'ha ha', 'HaHa'];
let seguindoMouse = false;
let posicaoInicial = { x: olhoEsquerdo.offsetLeft, y: olhoEsquerdo.offsetTop };
const avatarLink = document.querySelector('.avatar-link');
const avatar = document.getElementById('container');
const iframe = document.getElementById("background-video");
const videoLocal = document.getElementById("video-local");
const source = document.getElementById("background-source");
const apiKeyback = "bd2aa057407fb66d24136dab032d5bb8";
const cityback = "Jacupiranga";
let estado = "home";
let bloqueadoNoite = false;
const closeBtn = document.querySelector('.close-btn');
const profiles = document.querySelectorAll('.profile');
const exportBtn = document.getElementById('export-btn');
const importBtn = document.getElementById('import-btn');
const olhoEsquerdo2 = document.getElementById('olhoEsquerdo2');
const olhoDireito2 = document.getElementById('olhoDireito2');
const perfilBtn = document.getElementById("perfil-btn");
const perfilContainer = document.getElementById("perfil-container");
const fecharBtn = document.getElementById("fechar-btn");
const importarBtn = document.getElementById("importar-btn");
const exportarBtn = document.getElementById("exportar-btn");
const nomePerfil = document.getElementById("nome-perfil");
const foto = document.getElementById("foto-perfil");
const perfilSelector = document.getElementById("perfil-selector");
const alturaPerfil = document.getElementById("altura-perfil");
const pesoPerfil = document.getElementById("peso-perfil");
const apiKey2 = 'bd2aa057407fb66d136dab032d5bb8'; // Sua chave de API
const city = 'Jacupiranga'; // A cidade para a qual você deseja buscar a previsão do tempo
const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey2}`;
nextBtn0.addEventListener("click", () => { proximo0(); resetIntervalo(); });
prevBtn0.addEventListener("click", () => { anterior0(); resetIntervalo(); });
const KEY = "cantinho_heloah_v1";

fetch("https://api.rss2json.com/v1/api.json?rss_url=https://g1.globo.com/rss/g1/")
.then(res => res.json())
.then(data => {
        noticias = data.items.slice(0, 10); // pegar apenas as 10 primeiras
        mostrarNoticia(indice);
        intervalo = setInterval(proximo0, 5000);
})
.catch(err => {
        console.error(err);
        card0.innerHTML = "<div class='titulo'>Erro ao carregar notícias</div>";
});

const recomendacoes = [
    "Dica: Mantenha-se hidratado e faça pausas regulares.",
    "Dica: Lembre-se de alongar-se durante o trabalho.",
    "Dica: Organize sua agenda para aumentar a produtividade.",
    "Dica: Reserve um tempo para atividades que você gosta.",
    "Dica: Encontre tempo para relaxar e cuidar de si mesmo.",
    "Dica: Seja gentil consigo mesmo e com os outros."
];

const seasons = [
    {
        name: 'spring',
        start: { month: 8, day: 23 },
        end: { month: 11, day: 21 },
        message: '🌸 Bem-vindo à Primavera! 🌼'
    },
    {
        name: 'summer',
        start: { month: 11, day: 22 },
        end: { month: 2, day: 20 },
        message: '☀️ É Verão! Aproveite o calor! 🌴'
    },
    {
        name: 'autumn',
        start: { month: 2, day: 21 },
        end: { month: 5, day: 20 },
        message: '🍂 Outono chegou! O ar fresco está no ar. 🍁'
    },
    {
        name: 'winter',
        start: { month: 5, day: 21 },
        end: { month: 8, day: 22 },
        message: '❄️ Inverno chegou! Prepare-se para o frio! 🧣'
    }
];

function mostrarNoticia(i) {
    const noticia = noticias[i];
    if (!noticia) return;
    card0.innerHTML = `
    <div class="titulo">${noticia.title}</div>
    <a class="botao" href="${noticia.link}" target="_blank">Ler mais</a>
`;
}

function proximo0() {
    indice = (indice + 1) % noticias.length;
    mostrarNoticia(indice);
}

function anterior0() {
    indice = (indice - 1 + noticias.length) % noticias.length;
    mostrarNoticia(indice);
}

function resetIntervalo() {
    clearInterval(intervalo);
    intervalo = setInterval(proximo0, 5000);
}

function exibirSaudacao() {
    const elemento = document.getElementById("recomendacoes");
    const hoje = new Date();

    const dia = hoje.getDate();
    const mes = hoje.getMonth() + 1;
    const hora = hoje.getHours();

    elemento.style.display = "block";

    // 🎂 ANIVERSÁRIOS - PRIORIDADE 1
    const aniversariantes = birthdays.filter(b =>
        b.day === dia && b.month === mes
    );

    if (aniversariantes.length > 0) {
        const mensagens = aniversariantes.map(b =>
            b.name === "J2+"
                ? "🎉 Hoje é meu aniversário! 🎂"
                : `🎉 Parabéns, ${b.name}! 🎂`
        );

        elemento.innerHTML = `
            <span class="typing-animation">
                ${mensagens.join("<br>")}
            </span>
        `;

        const fala = aniversariantes.map(b =>
            b.name === "J2+"
                ? "Hoje é meu aniversário! Que dia incrível!"
                : `Parabéns, ${b.name}! Espero que seu dia seja incrível!`
        ).join(" ");

        falar(fala);
        createConfetti();
        return;
    }

    // 🎄 NATAL
    if (dia === 25 && mes === 12) {
        elemento.innerHTML = `
            <span class="typing-animation">
                🎄 Feliz Natal! 🎅
            </span>
        `;

        falar("Feliz Natal! Que sua noite seja mágica e cheia de alegria!");
        createSnowflakes();
        return;
    }

    // 🎉 VÉSPERA DE ANO NOVO
    if (dia === 31 && mes === 12) {
        elemento.innerHTML = `
            <span class="typing-animation">
                Prepare-se para a virada do ano! 🎉
            </span>
        `;

        document.querySelectorAll('.face, .avatar').forEach(el => {
            el.style.backgroundColor = '#a083ff';
        });

        const botao = document.getElementById('botao31Dezembro');
        if (botao) botao.style.display = 'block';

        falar("Prepare-se para a virada do ano! Que venha um novo ciclo cheio de oportunidades!");
        return;
    }

    // 🎆 ANO NOVO
    if (dia === 1 && mes === 1) {
        elemento.innerHTML = `
            <span class="typing-animation">
                🎆 Feliz Ano Novo! 🎆
            </span>
        `;

        document.querySelectorAll('.face, .avatar').forEach(el => {
            el.style.backgroundColor = '#a083ff';
        });

        createConfetti();
        falar("Feliz Ano Novo! Que este novo ano seja repleto de alegrias e realizações!");
        return;
    }

    // 🌸 ESTAÇÕES DO ANO
    const mesAtual = mes - 1;

    let seasonEffect = '';
    let seasonMessage = '';

    for (const season of seasons) {
        const { start, end } = season;

        let isInSeason;

        if (start.month > end.month) {
            isInSeason =
                (mesAtual > start.month ||
                (mesAtual === start.month && dia >= start.day)) ||
                (mesAtual < end.month ||
                (mesAtual === end.month && dia <= end.day));
        } else {
            isInSeason =
                (mesAtual > start.month ||
                (mesAtual === start.month && dia >= start.day)) &&
                (mesAtual < end.month ||
                (mesAtual === end.month && dia <= end.day));
        }

        if (isInSeason) {
            seasonEffect = season.name;

            if (mesAtual === start.month && dia === start.day) {
                seasonMessage = season.message;
            }

            break;
        }
    }

    // Ativa o efeito da estação
    if (seasonEffect) {
        activateSeasonEffect(seasonEffect);
    }

    currentSeason = seasonEffect;

    // Mensagem somente no primeiro dia da estação
    if (seasonMessage) {
        elemento.innerHTML = `
            <span class="typing-animation">
                ${seasonMessage}
            </span>
        `;

        falar(seasonMessage);
        return;
    }

    // 🌞 SAUDAÇÃO NORMAL
    let saudacaoBase = "";

    if (hora >= 6 && hora < 12) {
        saudacaoBase = "Bom dia! ";
    } else if (hora >= 12 && hora < 18) {
        saudacaoBase = "Boa tarde! ";
    } else {
        saudacaoBase = "Boa noite! ";
    }

    elemento.innerHTML = `
        <span class="typing-animation">
            ${saudacaoBase + perfilAtivo}
        </span>
    `;

    // Após 5 segundos, exibe uma dica
    setTimeout(() => {
        elemento.innerText = recomendacao;
    }, 5000);
}

document.addEventListener('DOMContentLoaded', async () => {
    await fetchTemperature();
    await fetchWeatherForecast();
});

async function fetchTemperature() {
    const apiKey = 'bd2aa057407fb66d136dab032d5bb8';
    const city = 'Jacupiranga';
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`);
        if (!response.ok) {
            throw new Error('Erro ao buscar temperatura: ' + response.status);
        }
        const data = await response.json();

        // Arredondar para inteiro
        const tempRounded = Math.round(data.main.temp);

        document.getElementById('temperature').textContent = `${tempRounded} °C`;
    } catch (error) {
        console.error(error);
        document.getElementById('temperature').textContent = 'Erro ao carregar temperatura.';
    }
}

function toggleWeatherEffects() {
  if (effectsActive2) {
    // Desativa os efeitos de clima
    deactivateRainEffect();
    deactivateCloudEffect();
  } else {
    // Ativa os efeitos de clima de acordo com o clima atual
    const weatherElement = document.getElementById('weatherForecast');
    const weatherDescription = weatherElement ? weatherElement.innerText : '';
    
    if (weatherDescription.includes('chuva') || weatherDescription.includes('drizzle') || weatherDescription.includes('shower')) {
      activateRainEffect();
    }
    
    if (weatherDescription.includes('nuvens') || weatherDescription.includes('clouds')) {
      activateCloudEffect();
    }
  }
  
  // Alterna o estado
  effectsActive2 = !effectsActive2;
}

async function fetchWeatherForecast() {
  const apiKey = 'bd2aa057407fb66d136dab032d5bb8';
  const city = 'Jacupiranga';
  
  // Dicionário de traduções
  const translations = {
      'clear sky': 'céu limpo',
      'few clouds': 'poucas nuvens',
      'scattered clouds': 'nuvens esparsas',
      'broken clouds': 'nuvens fragmentadas',
      'shower rain': 'chuva rápida',
      'rain': 'chuva',
      'thunderstorm': 'tempestade',
      'snow': 'neve',
      'mist': 'neblina',
      'light rain': 'chuva leve',
      'moderate rain': 'chuva moderada',
      'heavy intensity rain': 'chuva intensa',
      'very heavy rain': 'chuva muito intensa',
      'extreme rain': 'chuva extrema',
      'light snow': 'neve leve',
      'heavy snow': 'neve intensa',
      'sleet': 'chuva congelada',
      'hail': 'granizo',
      'drizzle': 'chuvisco',
      'overcast clouds': 'nuvens densas',
      'fog': 'névoa',
      'sand': 'areia',
      'dust': 'poeira',
      'volcanic ash': 'cinza vulcânica',
      'squalls': 'rajadas',
      'tornado': 'tornado'
  };

  // Dicionário de ícones correspondentes ao clima
  const weatherIcons = {
    'clear sky': 'fas fa-sun',
    'few clouds': 'fas fa-cloud-sun',
    'scattered clouds': 'fas fa-cloud-sun',
    'broken clouds': 'fas fa-cloud',
    'shower rain': 'fas fa-cloud-showers-heavy',
    'rain': 'fas fa-cloud-rain',
    'thunderstorm': 'fas fa-bolt',
    'snow': 'fas fa-snowflake',
    'mist': 'fas fa-smog',
    'light rain': 'fas fa-cloud-rain',
    'moderate rain': 'fas fa-cloud-rain',
    'heavy intensity rain': 'fas fa-cloud-showers-heavy',
    'very heavy rain': 'fas fa-cloud-showers-heavy',
    'extreme rain': 'fas fa-cloud-showers-heavy',
    'light snow': 'fas fa-snowflake',
    'heavy snow': 'fas fa-snowflake',
    'sleet': 'fas fa-cloud-meatball',
    'hail': 'fas fa-cloud-meatball',
    'drizzle': 'fas fa-cloud-drizzle',
    'overcast clouds': 'fas fa-cloud',
    'fog': 'fas fa-smog',
    'sand': 'fas fa-sand',
    'dust': 'fas fa-dust',
    'volcanic ash': 'fas fa-cloud',
    'squalls': 'fas fa-wind',
    'tornado': 'fas fa-tornado'
  };

  try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&lang=pt_br&units=metric`);
    const data = await response.json();

    if (data.cod === 200) {
      const temperature = data.main.temp;
      const weatherDescription = data.weather[0].description;
      const translatedDescription = translations[weatherDescription] || weatherDescription;

      // Atualizando o conteúdo do parágrafo
      const weatherElement = document.getElementById('weatherForecast');
      const weatherIconElement = document.getElementById('weatherIcon');
      
      // Atualizando a descrição do clima
      //weatherElement.innerHTML = `Clima: ${translatedDescription}`;
      weatherElement.innerHTML = `${translatedDescription}`;

      // Definindo o ícone correspondente
      const iconClass = weatherIcons[weatherDescription] || 'fas fa-cloud';
      weatherIconElement.className = iconClass; // Definindo a classe do ícone

      // Verificando se é um clima de chuva e ativando o efeito de chuva
      if (weatherDescription.includes('rain') || weatherDescription.includes('drizzle') || weatherDescription.includes('shower')) {
        activateRainEffect(); // Ativando o efeito de chuva
      } else {
      }

      // Verificando se é um clima com nuvens e ativando o efeito de nuvens
      if (weatherDescription.includes('clouds') || weatherDescription.includes('nuvens')) {
        activateCloudEffect(); // Ativando o efeito de nuvens
      } else {
      }

    } else {
      const weatherElement = document.getElementById('weatherForecast');
      weatherElement.innerHTML = 'Erro ao obter os dados do clima. Tente novamente mais tarde.';
    }
  } catch (error) {
    const weatherElement = document.getElementById('weatherForecast');
    weatherElement.innerHTML = 'Erro na requisição: ' + error;
  }
}

function activateRainEffect() {
  for (let i = 0; i < 100; i++) {
    const raindrop = document.createElement('div');
    raindrop.classList.add('raindrop');
    raindrop.style.left = `${Math.random() * 100}vw`;
    document.body.appendChild(raindrop);
  }
}

function activateCloudEffect() {
  for (let i = 0; i < 5; i++) { // Número de nuvens a serem criadas
    const cloud = document.createElement('div');
    cloud.classList.add('cloud');
    cloud.style.width = `${Math.random() * 200 + 150}px`; // Largura variável para as nuvens
    cloud.style.height = `${Math.random() * 50 + 30}px`; // Altura variável para as nuvens
    cloud.style.top = `${Math.random() * 50 + 10}%`; // Posição Y aleatória
    cloud.style.animationDuration = `${Math.random() * 20 + 30}s`; // Duração aleatória da animação
    document.body.appendChild(cloud);
  }
}

async function fetchNews() {
    const apiKeyNews = '0677968389214cdfa1fe6bff826d68b2';
    const urlNews = `https://newsapi.org/v2/everything?q=brasil&apiKey=${apiKeyNews}`; // Mudança para o endpoint "everything"
    const newsList = document.getElementById('newsList');
    newsList.innerHTML = '<li>Carregando notícias...</li>'; // Placeholder enquanto carrega

    try {
        const response = await fetch(urlNews);
        const data = await response.json();

        // Limpa a lista de notícias
        newsList.innerHTML = '';

        if (data.status === 'ok' && data.articles.length > 0) {
            // Preenche a lista com as notícias
            data.articles.forEach(article => {
                const li = document.createElement('li');
                li.innerHTML = `
                    <strong>${article.title}</strong><br>
                    <a href="${article.url}" target="_blank">Leia mais</a>
                `;
                newsList.appendChild(li);
            });
        } else {
            newsList.innerHTML = '<li>Sem notícias disponíveis no momento.</li>';
        }
    } catch (error) {
        console.error('Erro ao buscar as notícias:', error);
        newsList.innerHTML = '<li>Erro ao carregar as notícias. Tente novamente mais tarde.</li>';
    }
}

function formatNumberBR(value) {
  return Number(value).toLocaleString("pt-BR");
}

async function atualizar() {
  try {
    // USD/BRL
    const res = await fetch("https://api.exchangerate-api.com/v4/latest/USD");
    const data = await res.json();
    const usd = data.rates.BRL;

    let statusUSD = "";
    let classUSD = "";

    if (lastUSD !== null) {
      if (usd > lastUSD) {
        statusUSD = " 🔺";
        classUSD = "up";
      } else if (usd < lastUSD) {
        statusUSD = " 🔻";
        classUSD = "down";
      }
    }

    document.getElementById("usd").innerHTML =
      `💱 Dólar (USD/BRL): <span class="${classUSD}">R$ ${usd.toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })}${statusUSD}</span>`;

    lastUSD = usd;

    // MOCK WDO/WIN
    const wdo = Math.floor(5000 + Math.random() * 200);
    const win = Math.floor(128000 + Math.random() * 1000);

    let statusWDO = "";
    let statusWIN = "";

    if (lastWDO !== null) {
      statusWDO = wdo > lastWDO ? " 🔺" : wdo < lastWDO ? " 🔻" : "";
    }

    if (lastWIN !== null) {
      statusWIN = win > lastWIN ? " 🔺" : win < lastWIN ? " 🔻" : "";
    }

    document.getElementById("wdo").innerHTML =
      `📊 Mini Dólar (WDO): <span class="${wdo >= lastWDO ? "up" : "down"}">${formatNumberBR(wdo)}${statusWDO}</span>`;

    document.getElementById("win").innerHTML =
      `📈 Mini Índice (WIN): <span class="${win >= lastWIN ? "up" : "down"}">${formatNumberBR(win)}${statusWIN}</span>`;

    lastWDO = wdo;
    lastWIN = win;

  } catch (e) {
    console.log("Erro:", e);
  }
}

function toggleSeasonEffect() {
    // Se o efeito estiver ativo, desative-o
    if (isEffectActive) {
        // Remove a classe da estação (efeito)
        document.body.classList.remove('spring', 'summer', 'autumn', 'winter');
        
        // Remove os elementos criados para o efeito visual
        removeActiveEffects();

        // Altera o ícone ou estilo do botão para refletir a mudança
        document.getElementById('toggleEffectButton').innerHTML = '<i class="fas fa-leaf"></i>';

    } else {
        // Caso o efeito esteja desativado, ativa-o de novo
        activateSeasonEffect(currentSeason); // 'currentSeason' precisa ser a estação ativa no momento

        // Altera o ícone ou estilo do botão
        document.getElementById('toggleEffectButton').innerHTML = '<i class="fas fa-leaf"></i>';
    }

    // Alterna o estado da variável que controla se o efeito está ativo ou não
    isEffectActive = !isEffectActive;
}

function activateSeasonEffect(season) {
    // Remove todos os efeitos de estação anteriores
    document.body.classList.remove('spring', 'summer', 'autumn', 'winter');

    // Adiciona o efeito correspondente à estação
    document.body.classList.add(season);

    // Dependendo da estação, você pode adicionar diferentes animações ou mudanças de fundo
    if (season === 'spring') {
        createSpringFlowers(); // Cria flores ou algo relacionado à primavera
    } else if (season === 'summer') {
        createSunshine(); // Efeito de sol e calor para o verão
    } else if (season === 'autumn') {
        createFallingLeaves(); // Folhas caindo para o outono
    } else if (season === 'winter') {
        createSnowflakes2(); // Flocos de neve para o inverno
    }
}

function createSpringFlowers() {
    const numFlowers = 50;
    for (let i = 0; i < numFlowers; i++) {
        const flower = document.createElement('div');
        flower.classList.add('flower');
        flower.textContent = '🌸'; // Símbolo de flor
        flower.style.left = Math.random() * 100 + 'vw';
        flower.style.animationDuration = Math.random() * 5 + 5 + 's';
        document.body.appendChild(flower);
        activeEffects.push(flower); // Adiciona ao controle de efeitos ativos
    }
}

function createSunshine() {
    const sunEffect = document.createElement('div');
    sunEffect.classList.add('sunshine');
    document.body.appendChild(sunEffect);
    activeEffects.push(sunEffect); // Adiciona ao controle de efeitos ativos
}

function createFallingLeaves() {
    const numLeaves = 50;
    for (let i = 0; i < numLeaves; i++) {
        const leaf = document.createElement('div');
        leaf.classList.add('leaf');
        leaf.textContent = '🍂';
        leaf.style.left = Math.random() * 100 + 'vw';
        leaf.style.animationDuration = Math.random() * 5 + 5 + 's';
        document.body.appendChild(leaf);
        activeEffects.push(leaf); // Adiciona ao controle de efeitos ativos
    }
}

function createSnowflakes2() {
  const numSnowflakes = 60; // Número de flocos de neve

  for (let i = 0; i < numSnowflakes; i++) {
      const snowflake = document.createElement('div');
      snowflake.classList.add('snowflake');
      snowflake.textContent = '❄'; // Símbolo de floco de neve

      // Definindo uma posição aleatória para cada floco
      snowflake.style.left = Math.random() * 100 + 'vw'; // Aleatório de 0 a 100% da largura da tela
      snowflake.style.animationDuration = Math.random() * 5 + 5 + 's'; // Animação entre 5s e 10s
      snowflake.style.animationDelay = Math.random() * 5 + 's'; // Delay entre 0s e 5s

      // Adiciona o floco de neve ao corpo da página
      document.body.appendChild(snowflake);
      activeEffects.push(snowflake); // Adiciona ao controle de efeitos ativos
  }
}

function calculateReminderDate(month, day) {
  const currentYear = new Date().getFullYear();  // Usa o ano atual
  const reminderDate = new Date(currentYear, month, day); // Cria a data de notificação
  reminderDate.setDate(reminderDate.getDate() - 15); // Subtrai 15 dias
  return reminderDate;
}

function getMonthAndDay(date) {
  return { month: date.getMonth(), day: date.getDate() };
}

exportarBtn.addEventListener("click", () => {
  const perfil = perfis[perfilAtivo];

  // Gera JSON para download
  const perfilJSON = JSON.stringify(perfil, null, 2);
  const blob = new Blob([perfilJSON], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${perfil.nome}.json`;

  document.body.appendChild(link);
  setTimeout(() => {
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, 100);
});

importarBtn.addEventListener("click", () => {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = ".json";
  input.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const dadosImportados = JSON.parse(e.target.result);

          // Atualiza os dados do perfil
          perfis[perfilAtivo] = { ...perfis[perfilAtivo], ...dadosImportados };

          // Salva dados no localStorage
          if (dadosImportados.bio)
            localStorage.setItem("bio" + perfilAtivo, dadosImportados.bio);

          if (dadosImportados.nivel !== undefined)
            localStorage.setItem("nivel" + perfilAtivo, dadosImportados.nivel);

          if (dadosImportados.xp !== undefined)
            localStorage.setItem("xp" + perfilAtivo, dadosImportados.xp);

          atualizarPerfil(); // Atualiza a interface
          alert("Perfil importado com sucesso!");
          setTimeout(() => location.reload(), 500); // Recarrega após 0,5 segundo
        } catch (error) {
          alert("Erro ao importar o perfil.");
        }
      };
      reader.readAsText(file);
    }
  });
  input.click();
});

function calcularIdade(anoNascimento) {
  const anoAtual = new Date().getFullYear();
  return anoAtual - anoNascimento;
}

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

function atualizarPerfil() {
  const perfil = perfis[perfilAtivo];

  // FOTO DO PERFIL
  foto.src = perfil.foto;

  nomePerfil.textContent = perfil.nome;

  // Gênero
  document.getElementById("sexo-perfil").value = perfil.genero;

  // Calcular e exibir idade
  const idade = calcularIdade(perfil.anoNascimento);
  document.getElementById("idade-perfil").textContent = `${idade}`;

  // Altura e peso
  alturaPerfil.value = perfil.altura;
  pesoPerfil.value = perfil.peso;

  nomePerfil.textContent = perfil.nome;

  // Mensagem sobre o perfil
  const imc = calcularIMC(perfil.peso, perfil.altura).toFixed(1);
  let mensagem = `Olá, ${perfil.nome}! Você tem ${idade} anos, mede ${perfil.altura} m e pesa ${perfil.peso} kg. Seu IMC é ${imc}, `;
  if (imc < 18.5) mensagem += "está abaixo do peso ideal.";
  else if (imc < 25) mensagem += "está com peso normal.";
  else if (imc < 30) mensagem += "está acima do peso (sobrepeso).";
  else mensagem += "está na faixa de obesidade.";

  document.getElementById("mensagem-perfil").textContent = mensagem;

  perfil.nivel = parseInt(localStorage.getItem("nivel" + perfilAtivo)) || 1;
  perfil.xp = parseInt(localStorage.getItem("xp" + perfilAtivo)) || 0;

  nomePerfil.textContent = perfil.nome;
}

const birthdays = [
    { name: "Pipoca", month: 1, day: 24 },
    { name: "Joaquim", month: 2, day: 5 },
    { name: "Heloah", month: 6, day: 5 },
    { name: "Joaquim, pelo Aniversário de Batismo", month: 2, day: 22 },
    { name: "Vitória", month: 6, day: 4 },
    { name: "Adeir", month: 9, day: 7 },
    { name: "Paula", month: 10, day: 24 },
    { name: "Namoro", month: 10, day: 24 }, // 24 de Outubro de 2026
    { name: "J2+", month: 9, day: 2 },
    { name: "J2: Nova", month: 5, day: 12 },
    { name: "Rhafael", month: 5, day: 31 },
    { name: "Miguel", month: 3, day: 10 },
    { name: "Klaton", month: 6, day: 27 }
];

const specialEvents = [
    { name: "Independência do Brasil", month: 9, day: 7 },
    { name: "Natal", month: 12, day: 25 },
    { name: "Ano Novo", month: 1, day: 1 },
    { name: "Carnaval", month: 2, day: 17 },
    { name: "Sexta-feira Santa", month: 4, day: 18 },
    { name: "Tiradentes", month: 4, day: 21 },
    { name: "Dia do Trabalho", month: 5, day: 1 },
    { name: "Festa de Nossa Senhora Aparecida", month: 10, day: 12 },
    { name: "Proclamação da República", month: 11, day: 15 },
    { name: "Finados", month: 11, day: 2 },
    { name: "Dia da Consciência Negra", month: 11, day: 20 },
    { name: "Dia dos Namorados", month: 6, day: 12 },
    { name: "Casamento dos Pais (Civil)", month: 11, day: 14 },
    { name: "Casamento dos Pais (Religioso)", month: 11, day: 15 },
    { name: "Formatura do Joaquim", month: 12, day: 16 },
    { name: "Páscoa", type: "movel", rule: "domingo de páscoa" },
    { name: "Sexta-feira 13", type: "movel", rule: "sexta-feira dia 13" },
    { name: "Dia da Bíblia", type: "movel", rule: "2º domingo de dezembro" },
    { name: "Véspera de Natal", month: 12, day: 24 },
    { name: "Véspera de Ano Novo", month: 12, day: 31 },
    { name: "Dia Internacional da Mulher", month: 3, day: 8 },
    { name: "Dia das Crianças", month: 10, day: 12 },
    { name: "Dia do Homem", month: 7, day: 15 },
    { name: "Dia da Mentira", month: 4, day: 1 },
    { name: "Dia das Mães", type: "movel", rule: "2º domingo de maio" },
    { name: "Dia dos Pais", type: "movel", rule: "2º domingo de agosto" }
];

const monthNames = [
    "Janeiro", "Fevereiro", "Março", "Abril",
    "Maio", "Junho", "Julho", "Agosto",
    "Setembro", "Outubro", "Novembro", "Dezembro"
];

function getEaster(year) {
    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);

    const month = Math.floor((h + l - 7 * m + 114) / 31);
    const day = ((h + l - 7 * m + 114) % 31) + 1;

    return new Date(year, month - 1, day);
}

function getNthSunday(year, month, n) {
    const first = new Date(year, month - 1, 1);
    const offset = (7 - first.getDay()) % 7;

    return new Date(year, month - 1, 1 + offset + (n - 1) * 7);
}

function getEvents(year, month, day) {
    const events = [];

    birthdays.forEach(event => {
        if (event.month === month && event.day === day) {
            events.push({ name: event.name, type: "birthday" });
        }
    });

    specialEvents.forEach(event => {
        if (event.month && event.month === month && event.day === day) {
            events.push({ name: event.name, type: "special" });
        }

        if (event.type === "movel") {
            let date = null;

            if (event.rule === "domingo de páscoa") {
                date = getEaster(year);
            }

            if (event.rule === "sexta-feira dia 13") {
                if (day === 13 && new Date(year, month - 1, 13).getDay() === 5) {
                    events.push({ name: event.name, type: "special" });
                }
            }

            if (event.rule === "2º domingo de dezembro") {
                date = getNthSunday(year, 12, 2);
            }

            if (event.rule === "2º domingo de maio") {
                date = getNthSunday(year, 5, 2);
            }

            if (event.rule === "2º domingo de agosto") {
                date = getNthSunday(year, 8, 2);
            }

            if (date && date.getFullYear() === year &&
                date.getMonth() + 1 === month &&
                date.getDate() === day) {
                events.push({ name: event.name, type: "special" });
            }

            // Sexta-feira Santa: dois dias antes da Páscoa
            if (event.rule === "domingo de páscoa") {
                const friday = new Date(date);
                friday.setDate(friday.getDate() - 2);

                if (friday.getMonth() + 1 === month && friday.getDate() === day) {
                    events.push({ name: "Sexta-feira Santa", type: "special" });
                }
            }
        }
    });

    return events;
}

function renderCalendar() {
    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();

    document.getElementById("calendarTitle").innerText =
        `${monthNames[month]} de ${year}`;

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    const today = new Date();
    const container = document.getElementById("calendarDays");

    container.innerHTML = "";

    for (let i = 0; i < firstDay; i++) {
        const empty = document.createElement("div");
        empty.className = "calendar-day empty";
        container.appendChild(empty);
    }

    for (let day = 1; day <= totalDays; day++) {
        const date = new Date(year, month, day);
        const events = getEvents(year, month + 1, day);

        const cell = document.createElement("div");
        cell.className = "calendar-day";

        if (
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        ) {
            cell.classList.add("today");
        }

        if (events.length) {
            cell.classList.add("has-event");
        }

        if (
            day === selectedDate.getDate() &&
            month === selectedDate.getMonth() &&
            year === selectedDate.getFullYear()
        ) {
            cell.classList.add("selected");
        }

        cell.innerText = day;

        cell.onclick = () => {
            selectedDate = new Date(year, month, day);
            renderCalendar();
            showEvents(year, month + 1, day);
        };

        container.appendChild(cell);
    }

    showEvents(
        selectedDate.getFullYear(),
        selectedDate.getMonth() + 1,
        selectedDate.getDate()
    );
}

function showEvents(year, month, day) {
    const events = getEvents(year, month, day);
    const container = document.getElementById("calendarEvents");

    container.innerHTML = `
        <h3>📅 ${day} de ${monthNames[month - 1]}</h3>
    `;

    if (!events.length) {
        container.innerHTML += "<p>Nenhum evento nesta data.</p>";
        return;
    }

    events.forEach(event => {
        const div = document.createElement("div");

        div.className = "calendar-event " + event.type;
        div.innerText =
            (event.type === "birthday" ? "🎂 " : "📌 ") + event.name;

        container.appendChild(div);
    });
}

function changeMonth(direction) {
    calendarDate = new Date(
        calendarDate.getFullYear(),
        calendarDate.getMonth() + direction,
        1
    );

    selectedDate = new Date(
        calendarDate.getFullYear(),
        calendarDate.getMonth(),
        1
    );

    renderCalendar();
}

container2.addEventListener('mouseenter', () => {
    criarRisadinha();
});

container2.addEventListener('mousemove', () => {
    criarRisadinha();
});

function criarRisadinha() {
    const risadinha = document.createElement('div');
    risadinha.className = 'risadinha';
    risadinha.textContent = risadas[Math.floor(Math.random() * risadas.length)];

    // Posicionamento aleatório dentro do container
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    risadinha.style.left = `${x}%`;
    risadinha.style.top = `${y}%`;

    container.appendChild(risadinha);

    // Ativar os olhos extras
    olhoEsquerdo2.style.display = 'block';
    olhoDireito2.style.display = 'block';

    // Remover risadinha e desativar os olhos extras após 2 segundos
    setTimeout(() => {
        risadinha.remove();
        olhoEsquerdo2.style.display = 'none';
        olhoDireito2.style.display = 'none';
    }, 2000);
}

function piscar() {
    olhoEsquerdo.style.transition = "height 0.1s ease-in";
    olhoDireito.style.transition = "height 0.1s ease-in";
    olhoEsquerdo.style.height = "5px";
    olhoDireito.style.height = "5px";

    setTimeout(() => {
        olhoEsquerdo.style.transition = "height 0.3s ease-out";
        olhoDireito.style.transition = "height 0.3s ease-out";
        olhoEsquerdo.style.height = "70px";
        olhoDireito.style.height = "70px";
    }, 100);
}

function toggleSeguirMouse() {
    seguindoMouse = !seguindoMouse;

    if (seguindoMouse) {
        // Inicia o movimento para seguir o mouse
        document.addEventListener('mousemove', seguirMouse);
    } else {
        // Para o movimento
        document.removeEventListener('mousemove', seguirMouse);
        // Reinicia a posição dos olhos suavemente
        resetarPosicaoOlhos();
    }
}

function seguirMouse(event) {
  const avatarRect = container.getBoundingClientRect();
  const eyeRadiusX = olhoEsquerdo.offsetWidth / 2;
  const eyeRadiusY = olhoEsquerdo.offsetHeight / 2;

  const mouseX = event.clientX - avatarRect.left;
  const mouseY = event.clientY - avatarRect.top;

  const maxDistance = 30;

  function moverOlhoIndependente(olho) {
      const olhoRect = olho.getBoundingClientRect();
      const olhoCenterX = olhoRect.left + olho.offsetWidth / 2 - avatarRect.left;
      const olhoCenterY = olhoRect.top + olho.offsetHeight / 2 - avatarRect.top;

      let dx = mouseX - olhoCenterX;
      let dy = mouseY - olhoCenterY;

      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance > maxDistance) {
          const ratio = maxDistance / distance;
          dx *= ratio;
          dy *= ratio;
      }

      olho.style.transition = "transform 0.1s ease-out";
      olho.style.transform = `translate(${dx}px, ${dy}px)`;
  }

  moverOlhoIndependente(olhoEsquerdo);
  moverOlhoIndependente(olhoDireito);
}

avatar.addEventListener('mouseleave', () => {
    if (seguindoMouse) {
        resetarPosicaoOlhos();
    }
});

avatarLink.addEventListener('mouseleave', () => {
    if (seguindoMouse) {
        resetarPosicaoOlhos();
    }
});

function resetarPosicaoOlhos() {
  // Restaura a posição inicial dos olhos com transição suave e desloca 10px para a esquerda
  olhoEsquerdo.style.transition = "transform 0.5s ease-out";
  olhoDireito.style.transition = "transform 0.5s ease-out";

  const deslocamentoX = -41; // Desloca para a esquerda

  olhoEsquerdo.style.transform = `translate(${posicaoInicial.x + deslocamentoX}px, ${posicaoInicial.y}px)`;
  olhoDireito.style.transform = `translate(${posicaoInicial.x + deslocamentoX}px, ${posicaoInicial.y}px)`;
}

const modals = {
  back: {
    btn: document.getElementById("back-btn"),
    modal: document.getElementById("modal-back"),
    fechar: document.getElementById("fechar-back")
  },

  conselho: {
    btn: document.getElementById("relatorio-btn"),
    modal: document.getElementById("modal-relatorio"),
    fechar: document.getElementById("fechar-relatorio")
  },

  heloah: {
    btn: document.getElementById("heloah-btn"),
    modal: document.getElementById("modal-heloah"),
    fechar: document.getElementById("fechar-heloah")
  }
};

const titulos = {
  back: "Back",
  conselho: "Conselho",
  heloah: "Heloah"
};

function atualizarTitulo(hash) {
    if (titulos[hash]) {
        document.title = titulos[hash];
    } else {
        document.title = "J2+";
    }
}

function fecharTodasModals() {
  Object.values(modals).forEach(m => {
    if (m.modal) {
      m.modal.style.display = "none";
    }
  });
}

Object.values(modals).forEach(m => {
    if (m.btn && m.modal) {
        m.btn.onclick = () => {
            fecharTodasModals(); // opcional: fecha todas antes de abrir
            m.modal.style.display = "block";
            location.hash = m.modal.id.replace("modal-", "");
        };
    }
});

function abrirModal(nome) {
  document.querySelectorAll(".modal").forEach(m => m.style.display = "none"); // fecha todas
  const modal = document.getElementById("modal-" + nome);
  if (modal) modal.style.display = "block";
  location.hash = nome;
}

document.querySelectorAll(".close-modal").forEach(btn => {
  btn.onclick = () => {
    const nome = btn.dataset.modal;
    document.getElementById("modal-" + nome).style.display = "none";
    location.hash = "";
  };
});

document.querySelectorAll("[id^='fechar-']").forEach(fecharBtn => {
    fecharBtn.onclick = () => {
        const modalId = fecharBtn.id.replace("fechar-", "modal-");
        const modal = document.getElementById(modalId);
        if(modal) modal.style.display = "none";
        location.hash = "";
    };
});

window.addEventListener("load", () => {
  const hash = location.hash.replace("#", "");
  atualizarTitulo(hash); // 👈 adiciona isso
  abrirModal(hash);
});

window.addEventListener("hashchange", () => {
  const hash = location.hash.replace("#", "");

  atualizarTitulo(hash);

  document.querySelectorAll(".modal").forEach(m => m.style.display = "none");

  if (hash) abrirModal(hash);
});

function openModal(modalId) {
  document.getElementById(modalId).style.display = "block";
}

function closeModal(modalId) {
  document.getElementById(modalId).style.display = "none";
}

window.onclick = function(event) {
  var modals = document.getElementsByClassName("modal");
  for (var i = 0; i < modals.length; i++) {
    if (event.target == modals[i]) {
      modals[i].style.display = "none";
    }
  }
}

function createConfetti() {
            const numConfetti = 100; // Número de confetes

            for (let i = 0; i < numConfetti; i++) {
                const confetti = document.createElement('div');
                confetti.classList.add('confetti');

                // Definindo posição aleatória e duração da animação para o confete
                confetti.style.left = Math.random() * 100 + 'vw'; // Aleatório de 0 a 100% da largura da tela
                confetti.style.animationDuration = Math.random() * 2 + 3 + 's'; // Entre 3s e 5s
                confetti.style.animationDelay = Math.random() * 2 + 's'; // Delay entre 0s e 2s

                // Adiciona o confete ao corpo da página
                document.body.appendChild(confetti);
            }
}

function createSnowflakes() {
            const numSnowflakes = 60; // Número de flocos de neve

            for (let i = 0; i < numSnowflakes; i++) {
                const snowflake = document.createElement('div');
                snowflake.classList.add('snowflake');
                snowflake.textContent = '❄'; // Símbolo de floco de neve

                // Definindo uma posição aleatória para cada floco
                snowflake.style.left = Math.random() * 100 + 'vw'; // Aleatório de 0 a 100% da largura da tela
                snowflake.style.animationDuration = Math.random() * 5 + 5 + 's'; // Animação entre 5s e 10s
                snowflake.style.animationDelay = Math.random() * 5 + 's'; // Delay entre 0s e 5s

                // Adiciona o floco de neve ao corpo da página
                document.body.appendChild(snowflake);
            }
}

function abrirHome() {
    estado = "home";

    iframe.style.display = "none";

    videoLocal.style.display = "block";

    videoLocal.pause();

    videoLocal.src = "https://www.pexels.com/download/video/35730936/";

    videoLocal.load();

    videoLocal.addEventListener("canplay", function iniciarVideo() {
        videoLocal.removeEventListener("canplay", iniciarVideo);

        videoLocal.play().catch(error => {
            if (error.name !== "AbortError") {
                console.error("Erro ao reproduzir vídeo:", error);
            }
        });
    });
}

function updateClock0() {

    const now = new Date();

    document.getElementById("clock0").textContent =
        String(now.getHours()).padStart(2, "0") + ":" +
        String(now.getMinutes()).padStart(2, "0") + ":" +
        String(now.getSeconds()).padStart(2, "0");
}

function updateDate0() {

    const now = new Date();

    let data = now.toLocaleDateString("pt-BR", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    document.getElementById("date0").textContent =
        data.replace("-feira", "");
}

async function getTemperature0() {

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${cityback}&appid=${apiKeyback}&units=metric&lang=pt_br`
        );

        const data = await response.json();

        document.getElementById("temperature0").textContent =
            Math.round(data.main.temp) + "°C";

        const icons = {
            Clear: "☀️",
            Clouds: "☁️",
            Rain: "🌧️",
            Snow: "❄️",
            Thunderstorm: "⛈️",
            Drizzle: "🌦️"
        };

        document.getElementById("weather-icon").textContent =
            icons[data.weather[0].main] || "🌥️";

    } catch (error) {
        console.error("Erro ao obter clima:", error);
    }
}

document.addEventListener("DOMContentLoaded", () => {

    abrirHome();
    atualizarPerfil();
    atualizarInterface();

    updateClock0();
    updateDate0();
    renderCalendar();

    setInterval(updateClock0, 1000);
    setInterval(updateDate0, 60000);

    getTemperature0();
    setInterval(getTemperature0, 600000);

    exibirSaudacao();

    atualizar();
    setInterval(atualizar, 5000);

    piscar();
    setInterval(piscar, 5000);

    if (container) {
        container.addEventListener('click', toggleSeguirMouse);
    }
});

const defaults = {
            profile: {
                name: "Heloah da Hora Pontes",
                birthday: "05/06/2008",
                color: "Azul-marinho",
                food: "Ama sushi, prefere doces e sabe fazer macarrão. Come pouco... só às vezes exagera kkkkkk",
                music: "Feminina, Latino Americano, Eres Tú, 'Sofá, Breja e Netflix' e outras do Baco",
                hobby: "Ler clássicos, distopias, fanfics, romances e dark romance; gosta de bichinhos de crochê, filmes de terror e séries policiais.",
                dream: "Fazer estágio durante a faculdade de ADS e, futuramente, talvez seguir para a Polícia Civil ou para a Enfermagem.",
                intro: "Um cantinho cheio de curiosidades, gostos, sonhos e pequenos detalhes sobre a Heloah.",
                quote: "Corintiana (palmeirense disfarçada), leitora nas horas vagas e cheia de detalhes únicos ♡"
            },
            details: [],
            memories: [],
            cycle: {
                lastPeriod: "2026-10-07",
                cycleLength: 26,
                periodDuration: 6,
                ovulationDay: 12
            },
            favorites: [
                {
                    id: "fav1",
                    category: "📚 Livros",
                    value: "Clássicos, distopias, fanfics, romances e dark romance"
                },
                {
                    id: "fav2",
                    category: "☕ Bebidas",
                    value: "Café com leite e sem açúcar. Não gosta de chá."
                },
                {
                    id: "fav3",
                    category: "🎬 Filmes e séries",
                    value: "Filmes de terror, séries policiais, Chicago e Operação: Lioness"
                },
                {
                    id: "fav4",
                    category: "🧸 Decoração",
                    value: "Bichinhos de crochê"
                },
                {
                    id: "fav5",
                    category: "🐶 Animais",
                    value: "Já teve uma gata, mas prefere cachorros"
                },
                {
                    id: "fav6",
                    category: "⚽ Futebol",
                    value: "Corintiana (palmeirense disfarçada) kkkkk"
                }
            ]
};

function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
}

let data;
try {
            data = JSON.parse(localStorage.getItem(KEY)) || clone(defaults);
} catch {
            data = clone(defaults);
}

function save() {
            try {
                localStorage.setItem(KEY, JSON.stringify(data));
            } catch {
                alert("Não foi possível salvar os dados neste navegador.");
            }
}

function esc(value) {
            return String(value ?? "").replace(/[&<>"']/g, c => ({
                "&": "&amp;", "<": "&lt;", ">": "&gt;",
                '"': "&quot;", "'": "&#39;"
            })[c]);
}

function id() {
            return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function go(page) {
            document.querySelectorAll(".page").forEach(el =>
                el.classList.toggle("active", el.id === page));
            document.querySelectorAll("nav button").forEach(el =>
                el.classList.toggle("active", el.dataset.page === page));
            window.scrollTo({ top: 0, behavior: "smooth" });
}
        
/* ========================================
   CICLO MENSTRUAL HELOAH ♡
======================================== */

let cycleViewDate = new Date();
cycleViewDate.setDate(1);

const cycleToday = () => {
    const now = new Date();
    return new Date(Date.UTC(
        now.getFullYear(),
        now.getMonth(),
        now.getDate()
    ));
};

function cycleParseDate(value) {
    if (!value) return null;

    const [y, m, d] = value.split("-").map(Number);

    if (!y || !m || !d) return null;

    return new Date(Date.UTC(y, m - 1, d));
}

function cycleFormatDate(date) {
    return date.toLocaleDateString("pt-BR", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC"
    });
}

function cycleAddDays(date, days) {
    const result = new Date(date);
    result.setUTCDate(result.getUTCDate() + days);
    return result;
}

function cycleDateKey(date) {
    return date.toISOString().slice(0, 10);
}

function renderCycle() {
    const cycle = data.cycle;

    const calendar = document.getElementById("cycleCalendar");
    if (!calendar) return;

    const lastPeriodInput = document.getElementById("lastPeriodDate");
    const cycleLengthInput = document.getElementById("cycleLength");
    const periodDurationInput = document.getElementById("periodDuration");

    if (lastPeriodInput)
        lastPeriodInput.value = cycle.lastPeriod || "";

    if (cycleLengthInput)
        cycleLengthInput.value = cycle.cycleLength || 26;

    if (periodDurationInput)
        periodDurationInput.value = cycle.periodDuration || 6;

    const lastPeriod = cycleParseDate(cycle.lastPeriod);

    if (!lastPeriod) {
        document.getElementById("cycleCountdown").textContent = "--";
        document.getElementById("cycleCountdownText").textContent =
            "dias até a menstruação";

        document.getElementById("cycleNextDate").textContent =
            "Registre a última menstruação";

        calendar.innerHTML =
            '<p class="empty">Registre uma data para visualizar o calendário.</p>';

        return;
    }

    const today = cycleToday();
    const cycleLength = Number(cycle.cycleLength);
    const periodDuration = Number(cycle.periodDuration);

    if (
        !Number.isInteger(cycleLength) ||
        !Number.isInteger(periodDuration) ||
        cycleLength < 15 ||
        cycleLength > 60 ||
        periodDuration < 1 ||
        periodDuration > 15
    ) return;

    // Encontrar a próxima data prevista
    let nextPeriod = new Date(lastPeriod);

    while (nextPeriod < today) {
        nextPeriod = cycleAddDays(nextPeriod, cycleLength);
    }

    const daysRemaining = Math.round(
        (nextPeriod - today) / 86400000
    );

    document.getElementById("cycleCountdown").textContent =
        daysRemaining;

    document.getElementById("cycleCountdownText").textContent =
        daysRemaining === 0
            ? "previsão para hoje"
            : daysRemaining === 1
                ? "dia até a menstruação"
                : "dias até a menstruação";

    document.getElementById("cycleNextDate").textContent =
        cycleFormatDate(nextPeriod);

    // Cabeçalho do calendário
    const year = cycleViewDate.getFullYear();
    const month = cycleViewDate.getMonth();

    document.getElementById("cycleMonthTitle").textContent =
        new Date(year, month, 1).toLocaleDateString("pt-BR", {
            month: "long",
            year: "numeric"
        });

    const firstDay = new Date(Date.UTC(year, month, 1));
    const lastDay = new Date(Date.UTC(year, month + 1, 0));

    const daysInMonth = lastDay.getUTCDate();
    const offset = firstDay.getUTCDay();

    // Calcular menstruação, período fértil e ovulação
const predictedDays = new Set();
const fertileDays = new Set();
const ovulationDays = new Set();

let periodStart = new Date(lastPeriod);

// Voltar ciclos para encontrar o período correspondente
while (periodStart > lastDay) {
    periodStart = cycleAddDays(periodStart, -cycleLength);
}

// Avançar até o mês que está sendo exibido
while (
    cycleAddDays(periodStart, periodDuration - 1) < firstDay
) {
    periodStart = cycleAddDays(periodStart, cycleLength);
}

// Calcular cada ciclo
while (periodStart <= lastDay) {

    // Menstruação
    for (let i = 0; i < periodDuration; i++) {
        predictedDays.add(
            cycleDateKey(cycleAddDays(periodStart, i))
        );
    }

    // Próxima menstruação prevista
    const nextPeriod = cycleAddDays(
        periodStart,
        cycleLength
    );

    // Ovulação estimada: aproximadamente 14 dias antes
    const ovulation = cycleAddDays(nextPeriod, -14);

    // Janela fértil: 5 dias antes até o dia da ovulação
    const fertileStart = cycleAddDays(ovulation, -5);

    for (let i = 0; i <= 5; i++) {
        fertileDays.add(
            cycleDateKey(cycleAddDays(fertileStart, i))
        );
    }

    // Dia específico da ovulação
    ovulationDays.add(cycleDateKey(ovulation));

    // Próximo ciclo
    periodStart = nextPeriod;
}

    // Construir calendário
    calendar.innerHTML = "";

    const totalCells = Math.ceil((offset + daysInMonth) / 7) * 7;

    for (let i = 0; i < totalCells; i++) {
        const dayNumber = i - offset + 1;

        const date = new Date(Date.UTC(year, month, dayNumber));
        const key = cycleDateKey(date);

        const isCurrentMonth = date.getUTCMonth() === month;
        const isToday = key === cycleDateKey(today);
        const isPredicted = predictedDays.has(key);
        const isFertile = fertileDays.has(key);
        const isOvulation = ovulationDays.has(key);

        const previousDay = cycleDateKey(cycleAddDays(date, -1));
        const nextDay = cycleDateKey(cycleAddDays(date, 1));

        const previousPredicted = predictedDays.has(previousDay);
        const nextPredicted = predictedDays.has(nextDay);

        const previousFertile = fertileDays.has(previousDay);
        const nextFertile = fertileDays.has(nextDay);

        const cell = document.createElement("div");

        cell.className = "cycle-day";

        if (!isCurrentMonth) cell.classList.add("other-month");

        // Menstruação — rosa
if (isPredicted) {
    cell.classList.add("predicted");

    if (!previousPredicted) cell.classList.add("first");
    if (!nextPredicted) cell.classList.add("last");

    if (!previousPredicted && !nextPredicted) {
        cell.classList.add("single");
    }
}

// Período fértil — lilás
if (isFertile && !isPredicted) {
    cell.classList.add("fertile");

    if (!previousFertile) cell.classList.add("first");
    if (!nextFertile) cell.classList.add("last");

    if (!previousFertile && !nextFertile) {
        cell.classList.add("single");
    }
}

// Ovulação — círculo roxo escuro
if (isOvulation) {
    cell.classList.add("ovulation");
}

// Dia atual
if (isToday) {
    cell.classList.add("today");
}

cell.textContent = date.getUTCDate();

cell.title = isPredicted
    ? "Menstruação prevista"
    : isOvulation
        ? "Ovulação estimada"
        : isFertile
            ? "Período fértil estimado"
            : cycleFormatDate(date);

        cell.textContent = date.getUTCDate();

        cell.title = isPredicted
            ? "Menstruação prevista"
            : cycleFormatDate(date);

        calendar.appendChild(cell);
    }
}

// Registrar informações
document.getElementById("cycleForm").addEventListener("submit", e => {
    e.preventDefault();

    const lastPeriod = document.getElementById("lastPeriodDate").value;
    const cycleLength = Number(document.getElementById("cycleLength").value);
    const periodDuration = Number(document.getElementById("periodDuration").value);

    if (!cycleParseDate(lastPeriod)) {
        alert("Informe uma data válida.");
        return;
    }

    if (
        !Number.isInteger(cycleLength) ||
        cycleLength < 15 ||
        cycleLength > 60
    ) {
        alert("Informe um intervalo entre 15 e 60 dias.");
        return;
    }

    if (
        !Number.isInteger(periodDuration) ||
        periodDuration < 1 ||
        periodDuration > 15
    ) {
        alert("Informe uma duração entre 1 e 15 dias.");
        return;
    }

    data.cycle = {
        lastPeriod,
        cycleLength,
        periodDuration
    };

    save();
    renderCycle();

    alert("Informações do ciclo salvas! ♡");
});

// Navegação entre meses
document.getElementById("prevCycleMonth").addEventListener("click", () => {
    cycleViewDate.setMonth(cycleViewDate.getMonth() - 1);
    renderCycle();
});

document.getElementById("nextCycleMonth").addEventListener("click", () => {
    cycleViewDate.setMonth(cycleViewDate.getMonth() + 1);
    renderCycle();
});

document.querySelectorAll("[data-page]").forEach(btn => btn.addEventListener("click", () => go(btn.dataset.page)));
document.querySelectorAll("[data-go]").forEach(btn => btn.addEventListener("click", () => go(btn.dataset.go)));

function render() {
            const p = data.profile;
            document.getElementById("siteName").textContent =
                p.name || "Heloah";

            document.getElementById("siteIntro").textContent =
                p.intro || "Um cantinho feito com carinho ♡";

            document.getElementById("quote").textContent =
                p.quote ? '"' + p.quote + '"' : "";

            const fields = [
                ["🎂", "Aniversário", p.birthday],
                ["🎨", "Cor favorita", p.color],
                ["🍓", "Comida", p.food],
                ["🎧", "Música favorita", p.music],
                ["📚", "Passatempos", p.hobby],
                ["✨", "Sonhos", p.dream],
                ["📏", "Altura", "1,70 m"],
                ["⚖️", "Peso", "70 kg"],
                ["⚽", "Time", "Corintiana (palmeirense disfarçada)"],
                ["🐱", "Pets", "Já teve uma gata, mas prefere cachorros"],
                ["🥋", "Jiu-jítsu", "Já praticou e chegou à faixa verde"],
                ["🩰", "Balé", "Já fez balé"],
                ["💻", "Estudos", "Faz DS e pretende cursar ADS"],
                ["🧶", "Decoração", "Ama bichinhos de crochê"]
            ];

            document.getElementById("profileView").innerHTML = fields.map(f =>
                `<div class="note"><h3>${f[0]} ${esc(f[1])}</h3><p>${f[2] ? esc(f[2]) : '<span class="empty">Ainda não sei...</span>'}</p></div>`
            ).join("");

            document.getElementById("detailList").innerHTML = data.details.length
                ? data.details.map(x => `
                                      <div class="entry">
                                        <h3>${esc(x.title)}</h3><p>${esc(x.text)}</p>
                                        <button data-delete="details" data-id="${esc(x.id)}">Excluir</button>
                                      </div>`).join("")
                : '<p class="empty">Seus detalhes especiais aparecerão aqui</p>';

            document.getElementById("memoryList").innerHTML = data.memories.length
                ? [...data.memories].reverse().map(x => `
                                      <div class="entry">
                                        <span class="small">${esc(x.date || "Data não informada")}</span>
                                        <h3>${esc(x.title)}</h3><p>${esc(x.text)}</p>
                                        <button data-delete="memories" data-id="${esc(x.id)}">Excluir</button>
                                      </div>`).join("")
                : '<p class="empty">Toda história começa com uma memória</p>';

            document.getElementById("favoriteList").innerHTML = data.favorites.length
                ? data.favorites.map(x => `
                                      <div class="note">
                                        <h3>♡ ${esc(x.category)}</h3><p>${esc(x.value)}</p>
                                        <button data-delete="favorites" data-id="${esc(x.id)}">Excluir</button>
                                      </div>`).join("")
                : '<p class="empty">Os favoritos dela aparecerão aqui</p>';

            document.querySelectorAll("[data-delete]").forEach(btn =>
                btn.addEventListener("click", () => {
                    if (!confirm("Excluir este item?")) return;
                    const list = btn.dataset.delete;
                    data[list] = data[list].filter(x => String(x.id) !== btn.dataset.id);
                    save();
                    render();
                }));

            const fieldsToInputs = {
                name: "name",
                birthday: "birthday",
                color: "color",
                food: "food",
                music: "music",
                hobby: "hobby",
                dream: "dream",
                intro: "introInput",
                quote: "quoteInput"
            };

            Object.entries(fieldsToInputs).forEach(([key, elementId]) => {
                document.getElementById(elementId).value = p[key] || "";
            });

            renderCycle();
}

document.getElementById("profileForm").addEventListener("submit", e => {
            e.preventDefault();

            const map = {
                name: "name",
                birthday: "birthday",
                color: "color",
                food: "food",
                music: "music",
                hobby: "hobby",
                dream: "dream",
                intro: "introInput",
                quote: "quoteInput"
            };

            Object.entries(map).forEach(([key, elementId]) => {
                data.profile[key] = document.getElementById(elementId).value.trim();
            });

            save();
            render();
            alert("Informações salvas com carinho! ♡");
});

document.getElementById("detailForm").addEventListener("submit", e => {
            e.preventDefault();
            data.details.push({
                id: id(),
                title: document.getElementById("detailTitle").value.trim(),
                text: document.getElementById("detailText").value.trim()
            });
            save();
            e.target.reset();
            render();
});

document.getElementById("memoryForm").addEventListener("submit", e => {
            e.preventDefault();
            data.memories.push({
                id: id(),
                title: document.getElementById("memoryTitle").value.trim(),
                date: document.getElementById("memoryDate").value,
                text: document.getElementById("memoryText").value.trim()
            });
            save();
            e.target.reset();
            render();
});

document.getElementById("export").addEventListener("click", () => {
            const blob = new Blob([JSON.stringify(data, null, 2)], {
                type: "application/json"
            });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "heloah-backup.json";
            a.click();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
});

document.getElementById("import").addEventListener("click", () => document.getElementById("file").click());

document.getElementById("file").addEventListener("change", async e => {
            const file = e.target.files[0];
            if (!file) return;

            try {
                const imported = JSON.parse(await file.text());
                if (!imported.profile || !Array.isArray(imported.details) ||
                    !Array.isArray(imported.memories) ||
                    !Array.isArray(imported.favorites)) {
                    throw new Error("Arquivo inválido");
                }

                if (confirm("Restaurar o backup e substituir os dados atuais?")) {
                    data = imported;
                    save();
                    render();
                    alert("Backup restaurado!");
                }
            } catch {
                alert("Não foi possível ler esse backup.");
            }
            e.target.value = "";
});

document.getElementById("favoriteForm").addEventListener("submit", e => {
            e.preventDefault();

            data.favorites.push({
                id: id(),
                category: document.getElementById("favCategory").value,
                value: document.getElementById("favValue").value.trim()
            });

            save();
            e.target.reset();
            render();
});

render();

data.cycle ||= clone(defaults.cycle);
const recomendacao = recomendacoes[Math.floor(Math.random() * recomendacoes.length)];
let currentSeason = '';

function atualizarConselho() {
    const diaSemana = new Date().getDay();
    const titulo = document.getElementById("titulo-conselho");

    if (diaSemana === 6) {
        titulo.textContent = "Conselho Semanal";
        exibirConselhoSemanal();
    } else {
        titulo.textContent = "Relatório Diário";
        exibirRelatorioDiario();
    }
}

window.addEventListener("DOMContentLoaded", atualizarConselho);

function exibirRelatorioDiario() {
    const conteudo = document.getElementById("conteudo-conselho");

    conteudo.innerHTML = `
        <div id="mensagem-xp"></div>

        <div class="formulario-duas-colunas">
            <section id="formulario-esquerda">

                <label>Quantas vezes escovou os dentes?</label>
                <select id="escovouDentes">
                    <option value="3">3 vezes</option>
                    <option value="4">4 vezes</option>
                    <option value="5">5 vezes</option>
                </select>

                <div id="campoEnsaio" style="display:none">
                    <label>Você ensaiou hoje?</label>
                    <select id="ensaio">
                        <option value="nao">Não</option>
                        <option value="sim">Sim</option>
                    </select>
                </div>

                <div id="campoTreino" style="display:none">
                    <label>Você treinou hoje?</label>
                    <select id="treino">
                        <option value="nao">Não</option>
                        <option value="sim">Sim</option>
                    </select>
                </div>

                <label>Você orou hoje?</label>
                <select id="oracao">
                    <option value="nao">Não</option>
                    <option value="sim">Sim</option>
                </select>

            </section>

            <section id="formulario-direita">

                <div id="campoLeitura" style="display:none">
                    <label>Teve momento de leitura hoje?</label>
                    <select id="leitura">
                        <option value="nao">Não</option>
                        <option value="sim">Sim</option>
                    </select>
                </div>

                <label>Você se alongou hoje?</label>
                <select id="alongamento">
                    <option value="nao">Não</option>
                    <option value="sim">Sim</option>
                </select>

                <label>Você xingou hoje?</label>
                <select id="xingar">
                    <option value="nao">Não</option>
                    <option value="sim">Sim</option>
                </select>

                <label>Quantos litros de água você tomou?</label>
                <select id="agua">
                    <option value="2">2 litros</option>
                    <option value="3">3 litros</option>
                    <option value="4">4 litros</option>
                </select>

            </section>
        </div>

        <button type="button" onclick="gerarRelatorio()">
            Gerar Relatório
        </button>

        <div id="resultado" class="resultado" style="display:none">
            <h2>Relatório Gerado</h2>
            <p><strong>Escovação:</strong> <span id="resEscovouDentes"></span></p>
            <p id="linhaEnsaio" style="display:none"><strong>Ensaio:</strong> <span id="resEnsaio"></span></p>
            <p id="linhaTreino" style="display:none"><strong>Treino:</strong> <span id="resTreino"></span></p>
            <p><strong>Oração:</strong> <span id="resOracao"></span></p>
            <p id="linhaLeitura" style="display:none"><strong>Leitura:</strong> <span id="resLeitura"></span></p>
            <p><strong>Xingou:</strong> <span id="resXingar"></span></p>
            <p><strong>Alongamento:</strong> <span id="resAlongamento"></span></p>
            <p><strong>Água:</strong> <span id="resAgua"></span></p>
            <p><strong>XP ganho:</strong> <span id="xpTotal"></span> XP</p>
            <p><strong>Classificação:</strong> <span id="classificacao"></span></p>
        </div>
    `;

    verificarTreino();
}

function verificarTreino() {
    const diaSemana = new Date().getDay();

    // 0 = Domingo, 1 = Segunda, 2 = Terça...
    const diasTreino = [1, 3, 5];
    const diasEnsaio = [2, 4];
    const diasLeitura = [2, 4];

    document.getElementById("campoTreino").style.display =
        diasTreino.includes(diaSemana) ? "block" : "none";

    document.getElementById("campoEnsaio").style.display =
        diasEnsaio.includes(diaSemana) ? "block" : "none";

    document.getElementById("campoLeitura").style.display =
        diasLeitura.includes(diaSemana) ? "block" : "none";
}

let xpTotal = 0; // Definir o XP total globalmente

function calcularXP() {
    xpTotal = 0; // Resetar o XP total antes de recalcular
    const respostas = [
        'objetivosAnoNovo',
        'aprendizadosAno',
        'desafiosSuperados',
        'momentosFelizes',
        'metasNaoAlcancadas',
        'metasNaoAlcancadas2',
        'agradecimentos'
    ];

    respostas.forEach(id => {
        const resposta = document.getElementById(id).value.trim();
        if (resposta.length > 5) { 
            xpTotal += 10; 
        }
    });

    document.getElementById('xp').textContent = `XP: ${xpTotal}`;
    ganharXp(xpTotal); // Atualizar o XP total no sistema de níveis
}

function gerarPDF() {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();

            doc.setFontSize(16);
            doc.text('Questionário de Fim de Ano', 10, 20);
            doc.text(`XP Final: ${xpTotal}`, 10, 40);

            const respostas = [
                { pergunta: "Quais são seus principais objetivos para o próximo ano?", resposta: document.getElementById('objetivosAnoNovo').value },
                { pergunta: "Quais foram os principais aprendizados deste ano?", resposta: document.getElementById('aprendizadosAno').value },
                { pergunta: "Quais desafios você superou neste ano?", resposta: document.getElementById('desafiosSuperados').value },
                { pergunta: "Quais foram os momentos mais felizes do ano?", resposta: document.getElementById('momentosFelizes').value },
                { pergunta: "Existem metas que não foram alcançadas?", resposta: document.getElementById('metasNaoAlcancadas').value },
                { pergunta: "O que você pode fazer para alcançá-las?", resposta: document.getElementById('metasNaoAlcancadas2').value },
                { pergunta: "O que você agradece mais neste ano?", resposta: document.getElementById('agradecimentos').value }
            ];

            let y = 60;
            respostas.forEach(({ pergunta, resposta }) => {
                doc.setFontSize(12);
                doc.text(`${pergunta}`, 10, y);
                y += 10;
                doc.text(`Resposta: ${resposta}`, 10, y);
                y += 20;
            });

            doc.save(`Reflexão de Fim de Ano (${obterDataAtual()}).pdf`);
        }
    
function gerarRelatorio() {
    let respostasCorretas = 0;
    let xp = 0;
    let totalPerguntas = 0;

    const avaliar = (id, criterio, pontos) => {
        const campo = document.getElementById(id);

        if (!campo) return null;

        totalPerguntas++;

        const correto = criterio(campo.value);

        if (correto) {
            respostasCorretas++;
            xp += pontos;
        }

        return {
            resposta: campo.value,
            correto
        };
    };

    const escovacao = avaliar(
        "escovouDentes",
        v => Number(v) >= 4,
        10
    );

    const ensaio = document.getElementById("campoEnsaio").style.display !== "none"
    ? avaliar("ensaio", v => v === "sim", 20)
    : null;

    const treino = document.getElementById("campoTreino").style.display !== "none"
    ? avaliar("treino", v => v === "sim", 10)
    : null;

    const leitura = document.getElementById("campoLeitura").style.display !== "none"
    ? avaliar("leitura", v => v === "sim", 10)
    : null;

    const oracao = avaliar(
        "oracao",
        v => v === "sim",
        10
    );

    const xingar = avaliar(
        "xingar",
        v => v === "nao",
        20
    );

    const alongamento = avaliar(
        "alongamento",
        v => v === "sim",
        10
    );

    const agua = avaliar(
        "agua",
        v => Number(v) >= 3,
        10
    );

    const classificacao =
        respostasCorretas === 0 ? "Vergonha" :
        respostasCorretas / totalPerguntas >= 0.85 ? "Dia Prime" :
        respostasCorretas / totalPerguntas >= 0.60 ? "Dia Bom" :
        "Dia Ruim";

    const exibir = (id, resultado, formato = v => v) => {
        if (!resultado) return;

        document.getElementById(id).textContent =
            formato(resultado.resposta);
    };

    exibir("resEscovouDentes", escovacao, v => v + " vezes");
    exibir("resEnsaio", ensaio, v => v === "sim" ? "Sim" : "Não");
    exibir("resTreino", treino, v => v === "sim" ? "Sim" : "Não");
    exibir("resOracao", oracao, v => v === "sim" ? "Sim" : "Não");
    exibir("resLeitura", leitura, v => v === "sim" ? "Sim" : "Não");
    exibir("resXingar", xingar, v => v === "sim" ? "Sim" : "Não");
    exibir("resAlongamento", alongamento, v => v === "sim" ? "Sim" : "Não");
    exibir("resAgua", agua, v => v + " litros");

    document.getElementById("linhaEnsaio").style.display =
        ensaio ? "block" : "none";

    document.getElementById("linhaTreino").style.display =
        treino ? "block" : "none";

    document.getElementById("linhaLeitura").style.display =
        leitura ? "block" : "none";

    document.getElementById("classificacao").textContent =
        classificacao;

    document.getElementById("xpTotal").textContent = xp;

    document.getElementById("resultado").style.display = "block";

    ganharXp(xp);
}

// Função chamada quando o usuário responde corretamente
function respostaCerta() {
    ganharXp(10); // Adiciona 10 XP para cada resposta correta
}

// Função para adicionar XP
function ganharXp(xp) {
  const perfil = perfis[perfilAtivo];
  perfil.xp += xp;

  const xpNecessario = 100 * perfil.nivel * perfil.nivel;
  if (perfil.xp >= xpNecessario) {
    perfil.xp -= xpNecessario;
    perfil.nivel++;
    mostrarComemoracao(`Parabéns, ${perfil.nome} subiu para o nível ${perfil.nivel}!`);
  }

  localStorage.setItem("xp" + perfilAtivo, perfil.xp);
  localStorage.setItem("nivel" + perfilAtivo, perfil.nivel);
  atualizarInterface();
}

// Função para mostrar uma mensagem comemorativa
function mostrarComemoracao(xp) {
    const mensagem = `Você ganhou ${xp} XP!`;
    const divComemoracao = document.createElement('div');
    divComemoracao.classList.add('comemoracao');
    divComemoracao.textContent = mensagem;
    document.body.appendChild(divComemoracao);

    // Remove a mensagem após 3 segundos
    setTimeout(() => {
        divComemoracao.remove();
    }, 3000);
}
        
function obterDataAtual() {
            const data = new Date();
            const dia = data.getDate().toString().padStart(2, '0');
            const mes = (data.getMonth() + 1).toString().padStart(2, '0');
            const ano = data.getFullYear();
            return `${dia}/${mes}/${ano}`;
        }

function atualizarRelogio() {
            const relogioElement = document.getElementById('relogio');
            if (relogioElement) {
                const agora = new Date();
                const horas = agora.getHours().toString().padStart(2, '0');
                const minutos = agora.getMinutes().toString().padStart(2, '0');
                const segundos = agora.getSeconds().toString().padStart(2, '0');
                const horario = `${horas}:${minutos}:${segundos}`;
                relogioElement.textContent = horario;
            }
        }

function exibirConselhoSemanal() {
            const hojeEhSabado = new Date().getDay() === 6; // 6 é sábado

            if (hojeEhSabado) {
                let questionarioElement = document.getElementById('conteudo-pdf');

                if (!questionarioElement) {
                    questionarioElement = document.createElement('div');
                    questionarioElement.id = 'conteudo-pdf'; // Adiciona um ID para referência posterior no PDF
                    document.querySelector('.container').appendChild(questionarioElement);
                }

                questionarioElement.innerHTML = `
    <div class="formulario-duas-colunas">
        <section>
                        <label>Você escovou seus dentes quantas vezes por dia?</label>
                        <select id="escovouDentes">
                            <option value="3">3 vez</option>
                            <option value="4">4 vezes</option>
                            <option value="5">5 vezes</option>
                        </select>

                        <label>Você fez os ensaios?</label>
                        <select id="tempoEnsaio">
                            <option value="nao">Não</option>
                            <option value="sim">Sim</option>
                        </select>

                        <label>Você fez os treinos?</label>
                        <select id="treinoDias">
                            <option value="nao">Não</option>
                            <option value="sim">Sim</option>
                        </select>

                        <label for="cultosSemana">Você aos cultos?</label>
                        <select id="cultosSemana">
                            <option value="nao">Não</option>
                            <option value="sim">Sim</option>
                        </select>

                        <label>Você fez os devocionais?</label>
                        <select id="devocionaisDiarios">
                            <option value="nao">Não</option>
                            <option value="sim">Sim</option>
                        </select>

                        <label>Você deu o seu melhor todos os dias?</label>
                        <select id="deuOMelhor">
                            <option value="nao">Não</option>
                            <option value="sim">Sim</option>
                        </select>

                        <label>Você fez o vácuo todos os dias?</label>
                        <select id="fezVacuo">
                            <option value="nao">Não</option>
                            <option value="sim">Sim</option>
                        </select>
                        
                        <label>Você se alongou todos os dias?</label>
                        <select id="alongou">
                            <option value="nao">Não</option>
                            <option value="sim">Sim</option>
                        </select>

                        <label>Você correu ou vai correr hoje?</label>
                        <select id="correuHoje">
                            <option value="nao">Não</option>
                            <option value="sim">Sim</option>
                        </select>

                        <label>Você bebeu pelo menos 2 litros de água?</label>
                        <select id="bebeuAgua">
                            <option value="nao">Não</option>
                            <option value="sim">Sim</option>
                        </select>
</section>
<section>
                        <label>Você fez refeições nutritivas todos os dias?</label>
                        <select id="refeicoes">
                            <option value="nao">Não</option>
                            <option value="sim">Sim</option>
                        </select>

                        <label>Você cuidou da sua pele?</label>
                        <select id="cuidouDaPele">
                            <option value="nao">Não</option>
                            <option value="sim">Sim</option>
                        </select>

                        <label>Você tomou banhos rápidos?</label>
                        <select id="banhosRapidos">
                            <option value="nao">Não</option>
                            <option value="sim">Sim</option>
                        </select>

                        <label>Você ajudou em casa?</label>
                        <select id="ajudaCasa">
                            <option value="nao">Não</option>
                            <option value="sim">Sim</option>
                        </select>

                        <label>Você foi produtivo?</label>
                        <select id="foiProdutivo">
                            <option value="nao">Não</option>
                            <option value="sim">Sim</option>
                        </select>

                        <label>Você teve momentos de leitura?</label>
                        <select id="ler">
                            <option value="nao">Não</option>
                            <option value="sim">Sim</option>
                        </select>

                        <label>Você viu conteúdos relevantes?</label>
                        <select id="conteudosRelevantes">
                            <option value="nao">Não</option>
                            <option value="sim">Sim</option>
                        </select>

                        <label>Você se entreteve com coisas boas?</label>
                        <select id="bonsEntretenimentos">
                            <option value="nao">Não</option>
                            <option value="sim">Sim</option>
                        </select>

                        <label>Você leu a Bíblia?</label>
                        <select id="leuBiblia">
                            <option value="nao">Não</option>
                            <option value="sim">Sim</option>
                        </select>

                        <label>Você xingou?</label>
                        <select id="xingou">
                            <option value="nao">Não</option>
                            <option value="sim">Sim</option>
                        </select>

                            </section>
    </div>
                            <button onclick="gerarPDF()" style="width: 100%;">Gerar PDF</button>

`;
            } else {
            }
        }

function gerarPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF('p', 'pt', 'a4');

    // Definir cores para o tema escuro
    const corFundo = [30, 30, 30]; // Cor de fundo escura (rgb)
    const corTexto = [255, 255, 255]; // Cor do texto clara (rgb)
    const corRespostaCorreta = [0, 255, 0]; // Verde para respostas corretas
    const corRespostaIncorreta = [255, 0, 0]; // Vermelho para respostas incorretas

    // Preencher o fundo com a cor escura
    doc.setFillColor(...corFundo);
    doc.rect(0, 0, doc.internal.pageSize.width, doc.internal.pageSize.height, 'F');

    // Adicionar título e data
    doc.setTextColor(...corTexto);
    doc.setFontSize(16);
    doc.text('Resultado do Conselho', 10, 20);
    doc.text(`Data: ${obterDataAtual()}`, 10, 40);

    // Adicionar perguntas e respostas
    const perguntas = [
        {
            pergunta: "Você escovou seus dentes quantas vezes por dia?",
            respostaUsuario: document.getElementById('escovouDentes').value,
            // condição: 4 ou mais é certo
            acertou: function() { return parseInt(this.respostaUsuario) >= 4; }
        },
        { pergunta: "Você fez os ensaios?", respostaCorreta: "sim", respostaUsuario: document.getElementById('tempoEnsaio').value },
        { pergunta: "Você fez os treinos?", respostaCorreta: "sim", respostaUsuario: document.getElementById('treinoDias').value },
        { pergunta: "Você aos cultos?", respostaCorreta: "sim", respostaUsuario: document.getElementById('cultosSemana').value },
        { pergunta: "Você fez os devocionais?", respostaCorreta: "sim", respostaUsuario: document.getElementById('devocionaisDiarios').value },
        { pergunta: "Você deu o seu melhor todos os dias?", respostaCorreta: "sim", respostaUsuario: document.getElementById('deuOMelhor').value },
        { pergunta: "Você fez o vácuo todos os dias?", respostaCorreta: "sim", respostaUsuario: document.getElementById('fezVacuo').value },
        { pergunta: "Você se alongou todos os dias?", respostaCorreta: "sim", respostaUsuario: document.getElementById('alongou').value },
        { pergunta: "Você correu ou vai correr hoje?", respostaCorreta: "sim", respostaUsuario: document.getElementById('correuHoje').value },
        { pergunta: "Você bebeu pelo menos 2 litros de água?", respostaCorreta: "sim", respostaUsuario: document.getElementById('bebeuAgua').value },
        { pergunta: "Você fez refeições nutritivas todos os dias?", respostaCorreta: "sim", respostaUsuario: document.getElementById('refeicoes').value },
        { pergunta: "Você cuidou da sua pele?", respostaCorreta: "sim", respostaUsuario: document.getElementById('cuidouDaPele').value },
        { pergunta: "Você tomou banhos rápidos?", respostaCorreta: "sim", respostaUsuario: document.getElementById('banhosRapidos').value },
        { pergunta: "Você ajudou em casa?", respostaCorreta: "sim", respostaUsuario: document.getElementById('ajudaCasa').value },
        { pergunta: "Você foi produtivo?", respostaCorreta: "sim", respostaUsuario: document.getElementById('foiProdutivo').value },
        { pergunta: "Você teve momentos de leitura?", respostaCorreta: "sim", respostaUsuario: document.getElementById('ler').value },
        { pergunta: "Você viu conteúdos relevantes?", respostaCorreta: "sim", respostaUsuario: document.getElementById('conteudosRelevantes').value },
        { pergunta: "Você se entreteve com coisas boas?", respostaCorreta: "sim", respostaUsuario: document.getElementById('bonsEntretenimentos').value },
        { pergunta: "Você leu a Bíblia?", respostaCorreta: "sim", respostaUsuario: document.getElementById('leuBiblia').value },
        { pergunta: "Você xingou?", respostaCorreta: "nao", respostaUsuario: document.getElementById('xingou').value }
    ];

    let y = 60; // Posição vertical inicial
    let pontuacao = 0;
    const totalPerguntas = perguntas.length;

    perguntas.forEach((item, index) => {
    doc.setFontSize(12);
    doc.setTextColor(...corTexto);
    doc.text(`Pergunta ${index + 1}: ${item.pergunta}`, 40, y);
    y += 18; // subir um pouco no Y para a resposta

    const certo = item.acertou ? item.acertou() : (item.respostaUsuario.trim().toLowerCase() === item.respostaCorreta.toLowerCase());
    const corResposta = certo ? corRespostaCorreta : corRespostaIncorreta;
    doc.setTextColor(...corResposta);
    doc.text(`Sua Resposta: ${item.respostaUsuario}`, 40, y);
    y += 25; // mais espaço para a próxima pergunta
    doc.setTextColor(...corTexto);

    if (certo) {
    pontuacao++;
    ganharXp(10); // ou xpTotal += 10, dependendo da sua lógica
}

    if (y > 750) { // quebra de página
        doc.addPage();
        doc.setFillColor(...corFundo);
        doc.rect(0, 0, doc.internal.pageSize.width, doc.internal.pageSize.height, 'F');
        y = 30;
    }
});

    // Classificação da semana
    const resultadoSemana = classificarSemana(pontuacao, totalPerguntas - pontuacao);

    doc.setFontSize(16);
    doc.setTextColor(...corTexto);
    doc.text(`Pontuação: ${pontuacao} de ${totalPerguntas}`, 10, y);
    y += 20;
    doc.text(`Classificação: ${resultadoSemana}`, 10, y);
    
    doc.save(`Conselho (${obterDataAtual()}).pdf`);
}

function classificarSemana(positivas, negativas) {
            if (positivas === 0) {
                return 'Semana Ridícula';
            } else if (negativas === 0) {
                return 'Semana de Lendas';
            } else if (positivas > negativas) {
                return 'Semana de Ouro';
            } else if (negativas > positivas) {
                return 'Semana Medíocre';
            } else {
                return 'Semana Morda';
            }
        }
