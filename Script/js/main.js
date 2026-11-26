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
const apiKey2 = 'bd2aa057407fb66d24136dab032d5bb8'; // Sua chave de API
const city = 'Jacupiranga'; // A cidade para a qual você deseja buscar a previsão do tempo
const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey2}`;
nextBtn0.addEventListener("click", () => { proximo0(); resetIntervalo(); });
prevBtn0.addEventListener("click", () => { anterior0(); resetIntervalo(); });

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

const recomendacao = recomendacoes[Math.floor(Math.random() * recomendacoes.length)];
let currentSeason = '';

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
    const apiKey = 'bd2aa057407fb66d24136dab032d5bb8';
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
  const apiKey = 'bd2aa057407fb66d24136dab032d5bb8';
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
    { name: "Namoro", month: 10, day: 24 },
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
}
};

const titulos = {
  back: "Back",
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

  atualizarTitulo(hash); // 👈 adiciona isso

  if (hash.startsWith("study-")) {
    document.querySelectorAll(".submodal").forEach(sm => sm.style.display = "none");
    document.getElementById(hash).style.display = "block";
  } else {
    document.querySelectorAll(".modal").forEach(m => m.style.display = "none");
    if(hash) abrirModal(hash);
  }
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