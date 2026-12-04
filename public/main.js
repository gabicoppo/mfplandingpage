const primeiraFaseImages = [
  'primeira-fase-galeria-1.jpg',
  'primeira-fase-galeria-2.jpg',
  'primeira-fase-galeria-3.jpg',
  'primeira-fase-galeria-4.jpg'
];

let currentLightboxIndex = 0;

function openPrimeiraFaseLightbox(index) {
  currentLightboxIndex = index;
  const lightbox = document.getElementById('mfp-lightbox');
  const img = document.getElementById('mfp-lightbox-img');
  const counter = document.getElementById('mfp-lightbox-counter');
  if (!lightbox || !img) return;

  img.src = primeiraFaseImages[index];
  img.alt = 'Galeria MFP';
  if (counter) counter.textContent = `${index + 1} / ${primeiraFaseImages.length}`;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closePrimeiraFaseLightbox(event) {
  if (event && event.target !== event.currentTarget) return;
  const lightbox = document.getElementById('mfp-lightbox');
  if (!lightbox) return;
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function navigatePrimeiraFaseLightbox(direction) {
  const newIndex = (currentLightboxIndex + direction + primeiraFaseImages.length) % primeiraFaseImages.length;
  openPrimeiraFaseLightbox(newIndex);
}

document.addEventListener('keydown', event => {
  const lightbox = document.getElementById('mfp-lightbox');
  if (!lightbox || !lightbox.classList.contains('open')) return;
  if (event.key === 'Escape') closePrimeiraFaseLightbox();
  if (event.key === 'ArrowLeft') navigatePrimeiraFaseLightbox(-1);
  if (event.key === 'ArrowRight') navigatePrimeiraFaseLightbox(1);
});

/* ─── PLACAR DATA ─── */
const placarData2026 = [
  { nome: "Bianca Vicente",                     inst: "UBA",               pais: "🇦🇷"},
  { nome: "Iasmim de Queiroz Freitas",          inst: "UnB",               pais: "🇧🇷"},
  { nome: "Camila de Almeida Ribeiro",          inst: "UFMG",              pais: "🇧🇷"},
  { nome: "Rosangel Alexandra Bullon Linares",  inst: "UNICAMP",           pais: "🇧🇷"},
  { nome: "Ana Margarida Diniz Silva Borges",   inst: "UNICAMP",           pais: "🇧🇷"},
  { nome: "Romina Nájera Fuentes",              inst: "Tec de Monterrey",  pais: "🇲🇽"},
  { nome: "Catalina Díaz Cofré",                inst: "UTFSM",             pais: "🇨🇱"},
  { nome: "Gabriela Andrade Taniguchi",         inst: "UNICAMP",           pais: "🇧🇷"},
  { nome: "Letícia Pontes de Sousa Viana",      inst: "ITA",               pais: "🇧🇷"},
];

const placarData2025 = [
  { nome: "Thaís Say de Carvalho",              inst: "UTFPR",      pais: "🇧🇷"},
  { nome: "Sarah Leitão Melo",                  inst: "UFPE",       pais: "🇧🇷"},
  { nome: "Ana Margarida Diniz Silva Borges",   inst: "UNICAMP",    pais: "🇧🇷"},
  { nome: "Iasmim de Queiroz Freitas",          inst: "UnB",        pais: "🇧🇷"},
  { nome: "Lívia Lelis",                        inst: "USP",        pais: "🇧🇷"},
  { nome: "Luana Amorim Lima",                  inst: "UNICAMP",    pais: "🇧🇷"},
  { nome: "Javiera Ignacia León Salaberry",     inst: "PUC-Chile",  pais: "🇨🇱"},
  { nome: "Isabela Souza Sisnando de Araujo",   inst: "UnB",        pais: "🇧🇷"},
  { nome: "Paula Regina Nascimento Korber",     inst: "UNIOESTE",   pais: "🇧🇷"},
];

function getMedal(rank) {
  if (rank <= 3) return { emoji: '🥇', label: 'Ouro',   cls: 'medal-ouro'   };
  if (rank <= 6) return { emoji: '🥈', label: 'Prata',  cls: 'medal-prata'  };
  if (rank <= 9) return { emoji: '🥉', label: 'Bronze', cls: 'medal-bronze' };
  return { emoji: '', label: '', cls: '' };
}

function toggleMenu() {
  document.getElementById('mobile-menu').classList.toggle('open');
}

function navMobile(section, scroll) {
  document.getElementById('mobile-menu').classList.remove('open');
  showSection(section);
  if (scroll) scrollToSection(scroll);
}

let primeiraFaseGalleryIndex = 0;
let primeiraFaseGalleryTimer = null;

function renderPrimeiraFaseGallery() {
  const gallery = document.getElementById('primeira-fase-gallery');
  if (!gallery) return;

  const slides = gallery.querySelectorAll('.primeira-fase-gallery-img');
  const dots = gallery.querySelectorAll('.primeira-fase-gallery-dots button');
  if (!slides.length) return;

  primeiraFaseGalleryIndex = (primeiraFaseGalleryIndex + slides.length) % slides.length;

  slides.forEach((slide, index) => {
    slide.classList.toggle('active', index === primeiraFaseGalleryIndex);
  });
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === primeiraFaseGalleryIndex);
    dot.setAttribute('aria-current', index === primeiraFaseGalleryIndex ? 'true' : 'false');
  });
}

function setPrimeiraFaseGallerySlide(index) {
  primeiraFaseGalleryIndex = index;
  renderPrimeiraFaseGallery();
  restartPrimeiraFaseGallery();
}

function changePrimeiraFaseGallery(direction) {
  primeiraFaseGalleryIndex += direction;
  renderPrimeiraFaseGallery();
  restartPrimeiraFaseGallery();
}

function restartPrimeiraFaseGallery() {
  if (primeiraFaseGalleryTimer) clearInterval(primeiraFaseGalleryTimer);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;

  primeiraFaseGalleryTimer = setInterval(() => {
    primeiraFaseGalleryIndex += 1;
    renderPrimeiraFaseGallery();
  }, 4800);
}

function initPrimeiraFaseGallery() {
  const gallery = document.getElementById('primeira-fase-gallery');
  if (!gallery) return;

  renderPrimeiraFaseGallery();
  restartPrimeiraFaseGallery();
  gallery.addEventListener('mouseenter', () => {
    if (primeiraFaseGalleryTimer) clearInterval(primeiraFaseGalleryTimer);
  });
  gallery.addEventListener('mouseleave', restartPrimeiraFaseGallery);
  gallery.addEventListener('focusin', () => {
    if (primeiraFaseGalleryTimer) clearInterval(primeiraFaseGalleryTimer);
  });
  gallery.addEventListener('focusout', restartPrimeiraFaseGallery);
}

function initCursorGlow() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
  if (reduceMotion || coarsePointer) return;

  let lastSparkleAt = 0;

  function createSparkle(x, y) {
    const sparkle = document.createElement('span');
    const size = 4 + Math.random() * 7;
    const dx = (Math.random() - 0.5) * 36;
    const dy = (Math.random() - 0.5) * 36;
    sparkle.className = 'cursor-sparkle';
    sparkle.style.setProperty('--sparkle-size', `${size}px`);
    sparkle.style.setProperty('--sparkle-x', `${x - size / 2}px`);
    sparkle.style.setProperty('--sparkle-y', `${y - size / 2}px`);
    sparkle.style.setProperty('--sparkle-dx', `${dx}px`);
    sparkle.style.setProperty('--sparkle-dy', `${dy}px`);
    document.body.appendChild(sparkle);
    sparkle.addEventListener('animationend', () => sparkle.remove(), { once: true });
  }

  document.addEventListener('pointermove', event => {
    const now = performance.now();
    if (now - lastSparkleAt > 24) {
      createSparkle(event.clientX + 18, event.clientY + 6);
      lastSparkleAt = now;
    }
  });
}

    /* ─── DADOS DAS SEDES ─── */
const sedesData = {
  brasil: [
    {
      logo: "",           // ex: "logos/unicamp.png" — deixe vazio para usar emoji
      emoji: "🎓",
      nome: "Unicamp - Campus Barão Geraldo",
      nomeCompleto: "Universidade Estadual de Campinas",
      cidade: "Campinas", estado: "SP",
      embaixadorNome: "Gabriela Coppo",
      embaixadorContato: "ZzE2NzE2M0BkYWMudW5pY2FtcC5icg==",
    },
    {
      logo: "/logos/ifce-campus-crato.png", emoji: "🎓",
      nome: "IFCE - Campus Crato",
      nomeCompleto: "Instituto Federal de Educação, Ciência e Tecnologia do Ceará",
      cidade: "Crato", estado: "CE",
      embaixadorNome: "João Vilian de Moraes Lima Marinus",
      embaixadorContato: "am9hby52aWxpYW5AaWZjZS5lZHUuYnI=",
    },
    {
      logo: "", emoji: "🎓",
      nome: "Unioeste",
      nomeCompleto: "Universidade Estadual do Oeste do Paraná",
      cidade: "Foz do Iguaçu", estado: "PR",
      embaixadorNome: "Dyogo Romagna Bendo",
      embaixadorContato: "ZHlvZ29yb21hZ25hYmVuZG9AZ21haWwuY29t",
    },
    {
      logo: "", emoji: "🎓",
      nome: "IFAM - Campus Parintins",
      nomeCompleto: "Instituto Federal de Educação, Ciência e Tecnologia do Amazonas - Campus Parintins",
      cidade: "Parintins", estado: "AM",
      embaixadorNome: "Matheus Henrique Vieira Ramos Nobre",
      embaixadorContato: "MjAyMzAwOTE2M0BpZmFtLmVkdS5icg==",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFFS - Campus Chapecó/SC",
      nomeCompleto: "Universidade Federal da Fronteira Sul (UFFS) - Campus Chapecó/SC",
      cidade: "Chapecó", estado: "SC",
      embaixadorNome: "Andrei de Almeida Sampaio Braga",
      embaixadorContato: "YW5kcmVpLmJyYWdhQHVmZnMuZWR1LmJy",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFSM - Campus Camobi",
      nomeCompleto: "Universidade Federal de Santa Maria - Campus Camobi",
      cidade: "Santa Maria", estado: "RS",
      embaixadorNome: "Nathália de Almeida Zófoli",
      embaixadorContato: "bnpvZm9saUBpbmYudWZzbS5icg==",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFCG",
      nomeCompleto: "Universidade Federal de Campina Grande",
      cidade: "Campina Grande", estado: "PB",
      embaixadorNome: "Thais Denise Espinola Rocine de Almeida",
      embaixadorContato: "dGhhaXMuYWxtZWlkYWNjQGdtYWlsLmNvbQ==",
    },
    {
      logo: "", emoji: "🎓",
      nome: "IFRN - Campus Natal Central",
      nomeCompleto: "Instituto Federal de Educação, Ciência e Tecnologia do Rio Grande do Norte",
      cidade: "Natal", estado: "RN",
      embaixadorNome: "Luana Souza",
      embaixadorContato: "bHVhbmEudEBlc2NvbGFyLmlmcm4uZWR1LmJy",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFPR - Campus Politécnico, Departamento de Informática",
      nomeCompleto: "Universidade Federal do Paraná - Campus Politécnico, Departamento de Informática",
      cidade: "Curitiba", estado: "PR",
      embaixadorNome: "Antonio da Ressurreição Filho",
      embaixadorContato: "YXJmMjRAaW5mLnVmcHIuYnI=",
    },
    {
      logo: "", emoji: "🎓",
      nome: "IMPA Tech",
      nomeCompleto: "Instituto de Matemática Pura e Aplicada e Tecnologia",
      cidade: "Rio de Janeiro", estado: "RJ",
      embaixadorNome: "Nara Bobko",
      embaixadorContato: "bmFyYS5ib2Jrb0BpbXBhdGVjaC5lZHUuYnI=",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UEPB - Campus Patos",
      nomeCompleto: "Universidade Estadual da Paraíba - Campus Patos",
      cidade: "Patos", estado: "PB",
      embaixadorNome: "Rebeca Barbosa Lourenço",
      embaixadorContato: "cmViZWNhLmJhcmJvc2FAc2Vydmlkb3IudWVwYi5lZHUuYnI=",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFC - Campus Quixadá",
      nomeCompleto: "Universidade Federal do Ceará - Campus Quixadá",
      cidade: "Quixadá", estado: "CE",
      embaixadorNome: "Maria Viviane de Menezes",
      embaixadorContato: "dml2aWFuZW1lbmV6ZXNAdWZjLmJy",
    },
    {
      logo: "", emoji: "🎓",
      nome: "Inteli",
      nomeCompleto: "Instituto de Tecnologia e Liderança",
      cidade: "São Paulo", estado: "SP",
      embaixadorNome: "Crishna Irion",
      embaixadorContato: "Y3Jpc2huYS5pcmlvbkBwcm9mLmludGVsaS5lZHUuYnI=",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFSC - Campus Trindade/CTC/INE",
      nomeCompleto: "Universidade Federal de Santa Catarina - Campus Trindade/Centro Tecnológico (CTC)/Departamento de Informática e Estatística (INE)",
      cidade: "Florianópolis", estado: "SC",
      embaixadorNome: "Maicon Rafael Zatelli",
      embaixadorContato: "bWFpY29uLnphdGVsbGlAdWZzYy5icg==",
    },
    {
      logo: "/logos/inf-ufg.png", emoji: "🎓",
      nome: "INF - UFG",
      nomeCompleto: "Instituto de Informática - Universidade Federal de Goiás",
      cidade: "Goiânia", estado: "GO",
      embaixadorNome: "Erika Morais Martins Coelho",
      embaixadorContato: "ZXJpa2FfY29lbGhvQHVmZy5icg==",
    },
    {
      logo: "", emoji: "🎓",
      nome: "IFS - Campus Propriá",
      nomeCompleto: "Instituto Federal de Sergipe",
      cidade: "Propriá ", estado: "SE",
      embaixadorNome: "Paola Beatriz Muniz Gois",
      embaixadorContato: "cGFvbGFtYXJsbGV0QGdtYWlsLmNvbQ==",
    },
    {
      logo: "", emoji: "🎓",
      nome: "Senai Cimatec",
      nomeCompleto: "Universidade Senai Cimatec",
      cidade: "Salvador", estado: "BA",
      embaixadorNome: "Sanval Ebert de Freitas Santos",
      embaixadorContato: "c2FudmFsLnNhbnRvc0BmaWViLm9yZy5icg==",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFAL - Campus A C Simões/IC",
      nomeCompleto: "Universidade Federal de Alagoas - Campus A C Simões/Instituto da Computação",
      cidade: "Maceió", estado: "AL",
      embaixadorNome: "Beatriz Rodrigues Cavalcante",
      embaixadorContato: "YnJjQGljLnVmYWwuYnI=",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFAC",
      nomeCompleto: "Universidade Federal do Acre",
      cidade: "Rio Branco", estado: "AC",
      embaixadorNome: "Manoel Limeira de Lima Júnior",
      embaixadorContato: "bWFub2VsLmxpbWVpcmFAdWZhYy5icg==",
    },
    {
      logo: "", emoji: "🎓",
      nome: "Unicamp - Campus Limeira",
      nomeCompleto: "Universidade Estadual de Campinas - Campus Limeira",
      cidade: "Limeira", estado: "SP",
      embaixadorNome: "Jordana Santos",
      embaixadorContato: "ajI0OTI2NUBkYWMudW5pY2FtcC5icg==",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFMG - Campus Pampulha",
      nomeCompleto: "Universidade Federal de Minas Gerais",
      cidade: "Belo Horizonte", estado: "MG",
      embaixadorNome: "Guilherme de Castro Mendes Gomes",
      embaixadorContato: "Z2NtLmdvbWVzQGRjYy51Zm1nLmJy",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UnB - Sede FCTE",
      nomeCompleto: "Universidade de Brasília",
      cidade: "Brasília", estado: "DF",
      embaixadorNome: "Laryssa de Oliveira Ferreira",
      embaixadorContato: "Y29udGF0by5sYXJ5c3NhZkBnbWFpbC5jb20=",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFPE - CIn",
      nomeCompleto: "Universidade Federal de Pernambuco - Centro de Informática",
      cidade: "Recife", estado: "PE",
      embaixadorNome: "Alany Vitória Borba de Siqueira",
      embaixadorContato: "YXZiczJAY2luLnVmcGUuYnI=",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFPB - Centro de Informática",
      nomeCompleto: "Universidade Federal da Paraíba - Campus I (Unidade de Mangabeira)",
      cidade: "João Pessoa", estado: "PB",
      embaixadorNome: "Ana Cecília Bezerra Mota",
      embaixadorContato: "YW5hY2VjaWxpYWJlemVycmExMEBnbWFpbC5jb20=",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFC - Campus Crateús",
      nomeCompleto: "Universidade Federal do Ceará - Campus de Crateús",
      cidade: "Crateús", estado: "CE",
      embaixadorNome: "Rennan Ferreira Dantas",
      embaixadorContato: "cmVubmFuQGNyYXRldXMudWZjLmJy",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFMS - Cidade Universitária",
      nomeCompleto: "Universidade Federal de Mato Grosso do Sul",
      cidade: "Campo Grande", estado: "MS",
      embaixadorNome: "Letícia Batista Rocha",
      embaixadorContato: "YmF0aXN0YS5yb2NoYUB1Zm1zLmJy",
    },
    {
      logo: "", emoji: "🎓",
      nome: "IFPI - Campus Parnaíba",
      nomeCompleto: "Instituto Federal do Piauí - Campus Parnaíba",
      cidade: "Parnaíba", estado: "PI",
      embaixadorNome: "Maria Fernanda Rodrigues Costa",
      embaixadorContato: "bWZlcm5hbmRhcm9jb3N0YUBnbWFpbC5jb20=",
    },
    {
      logo: "/logos/ifpi-campus-parnaiba.png", emoji: "🎓",
      nome: "IFPI - Campus Angical",
      nomeCompleto: "Instituto Federal do Piauí - Campus Angical",
      cidade: "Angical do Piauí", estado: "PI",
      embaixadorNome: "Mike Christian de Sousa Araujo",
      embaixadorContato: "bWlrZUBpZnBpLmVkdS5icg==",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFS - DCOMP",
      nomeCompleto: "Departamento de Computação - Universidade Federal de Sergipe",
      cidade: "São Cristóvão", estado: "SE",
      embaixadorNome: "Mai Ly Vanessa Almeida Saucedo Faro",
      embaixadorContato: "bWFpbHlAZGNvbXAudWZzLmJy",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UNOESC - Joaçaba Campus II",
      nomeCompleto: "Universidade do Oeste de Santa Catarina - Campus Joaçaba",
      cidade: "Joaçaba", estado: "SC",
      embaixadorNome: "Kleyton Hoffmann",
      embaixadorContato: "a2xleXRvbi5ob2ZmbWFubkB1bm9lc2MuZWR1LmJy",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UNIRIO",
      nomeCompleto: "Universidade Federal do Estado do Rio de Janeiro",
      cidade: "Rio de Janeiro", estado: "RJ",
      embaixadorNome: "Jefferson Elbert Simões",
      embaixadorContato: "ZWlhQHVuaXJpb3RlYy5icg==",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFC - Campus Russas",
      nomeCompleto: "Universidade Federal do Ceará - Campus Russas",
      cidade: "Russas", estado: "CE",
      embaixadorNome: "Valéria Maria da Silva Pinheiro",
      embaixadorContato: "dmFsZXJpYS5waW5oZWlyb0B1ZmMuYnI=",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFRN - Instituto Metrópole Digital",
      nomeCompleto: "Universidade Federal do Rio Grande do Norte - Instituto Metrópole Digital",
      cidade: "Natal", estado: "RN",
      embaixadorNome: "Ian Gabriel Silva Dias",
      embaixadorContato: "aWFuZWlnb3IxMkBnbWFpbC5jb20=",
    },
    {
      logo: "", emoji: "🎓",
      nome: "IFBA - Campus Feira de Santana",
      nomeCompleto: "Instituto Federal da Bahia - Campus Feira de Santana",
      cidade: "Feira de Santana", estado: "BA",
      embaixadorNome: "Maria Alice Pimentel Costa de Oliveira",
      embaixadorContato: "bWFyaWFhbGljZXBjbzEwQGdtYWlsLmNvbQ==",
    },
    {
      logo: "", emoji: "🎓",
      nome: "Escola Politécnica de Pernambuco",
      nomeCompleto: "Universidade de Pernambuco - Escola Politécnica de Pernambuco",
      cidade: "Recife", estado: "PE",
      embaixadorNome: "Luis Carlos de Sousa Menezes",
      embaixadorContato: "bGNzbUBwb2xpLmJy",
    },
    {
      logo: "", emoji: "🎓",
      nome: "ITA",
      nomeCompleto: "Instituto Tecnológico da Aeronáutica",
      cidade: "São José dos Campos", estado: "SP",
      embaixadorNome: "Cauani Naiara França Carvalho de Araújo",
      embaixadorContato: "bGU5cG9udGVzQGdtYWlsLmNvbQ==",
    },
    {
      logo: "", emoji: "🎓",
      nome: "ICMC - USP São Carlos",
      nomeCompleto: "Instituto de Ciências Matemáticas e de Computação - Universidade de São Paulo",
      cidade: "São Carlos", estado: "SP",
      embaixadorNome: "Dante Brito Lourenço",
      embaixadorContato: "ZGFuYnJpbG91QGdtYWlsLmNvbQ==",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFPI - Departamento de Computação",
      nomeCompleto: "Universidade Federal do Piauí - Campus Ministro Petrônio Portella",
      cidade: "Teresina", estado: "PI",
      embaixadorNome: "Rosianni de Oliveira Cruz Fortes",
      embaixadorContato: "cm9zaWFubmljcnV6QHVmcGkuZWR1LmJy",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFES - Campus São Mateus",
      nomeCompleto: "Universidade Federal do Espírito Santo - Campus São Mateus",
      cidade: "São Mateus", estado: "ES",
      embaixadorNome: "Ana Clara Sesana Moreira",
      embaixadorContato: "YW5hLnMubW9yZWlyYUBlZHUudWZlcy5icg==",
    },
    {
      logo: "", emoji: "🎓",
      nome: "IFSul - Câmpus Passo Fundo",
      nomeCompleto: "Instituto Federal Sul-rio-grandense - Câmpus Passo Fundo",
      cidade: "Passo Fundo", estado: "RS",
      embaixadorNome: "Leonardo Deliyannis Constantin",
      embaixadorContato: "bGVvbmFyZG9jb25zdGFudGluQGlmc3VsLmVkdS5icg==",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UNIPAMPA - Campus Alegrete",
      nomeCompleto: "Universidade Federal do Pampa - Campus Alegrete",
      cidade: "Alegrete", estado: "RS",
      embaixadorNome: "Mariana Rodrigues Padilha",
      embaixadorContato: "bWFyaWFuYXJwLmFsdW5vQHVuaXBhbXBhLmVkdS5icg==",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UEPA - Campus Parauapebas",
      nomeCompleto: "Universidade do Estado do Pará - Campus XXIII Parauapebas",
      cidade: "Parauapebas", estado: "PA",
      embaixadorNome: "Alan Cloves Silva Barreto",
      embaixadorContato: "YWxhbi5iYXJyZXRvQHVlcGEuYnI=",
    },
    {
      logo: "/logos/escola-municipal-hermann-gneiner.png", emoji: "🎓",
      nome: "Escola Municipal Hermann Gneiner",
      nomeCompleto: "Escola Municipal Hermann Gneiner",
      cidade: "Caicó", estado: "RN",
      embaixadorNome: "Julia Andrade de Medeiros",
      embaixadorContato: "anVsaWFhbmRyYWRlZGVtZWRlaXJvczIwMTFAZ21haWwuY29t",
    },
    {
      logo: "", emoji: "🎓",
      nome: "IFCE - Campus Iguatu",
      nomeCompleto: "Instituto Federal de Educação, Ciência e Tecnologia do Ceará - Campus Iguatu",
      cidade: "Iguatu", estado: "CE",
      embaixadorNome: "Rogerio Lopes Vieira Cesar",
      embaixadorContato: "cm9nZXJpby5jZXNhckBpZmNlLmVkdS5icg==",
    },
    {
      logo: "/logos/fgv-rio.png", emoji: "🎓",
      nome: "FGV Rio",
      nomeCompleto: "Fundação Getúlio Vargas",
      cidade: "Rio de Janeiro", estado: "RJ",
      embaixadorNome: "Lucas Aguiar Pavanelli",
      embaixadorContato: "bHVjYXNhcGF2YUBnbWFpbC5jb20=",
    },
    {
      logo: "/logos/icomp-ufam.png", emoji: "🎓",
      nome: "IComp - UFAM",
      nomeCompleto: "Instituto de Computação - Universidade Federal do Amazonas",
      cidade: "Manaus", estado: "AM",
      embaixadorNome: "Rosiane FR",
      embaixadorContato: "cm9zaWFuZUBpY29tcC51ZmFtLmVkdS5icg==",
    },
    {
      logo: "/logos/inf-ufg.png", emoji: "🎓",
      nome: "UFG - Instituto de Gestão em Inovação",
      nomeCompleto: "Universidade Federal de Goiás - Instituto de Gestão em Inovação",
      cidade: "Cidade Ocidental", estado: "GO",
      embaixadorNome: "Lucas de Almeida Ribeiro",
      embaixadorContato: "bHVjYXMuZGVAdWZnLmJy",
    },
    
    // Adicione mais sedes aqui...
  ],
  exterior: [
    {
      logo: "", emoji: "🎓",
      nome: "UCN - Sede Coquimbo",
      nomeCompleto: "Universidad Católica del Norte - Sede Coquimbo",
      cidade: "Coquimbo", estado: "Chile",
      embaixadorNome: "Eric Ross",
      embaixadorContato: "ZXJvc3NAdWNuLmNs",
    },
    {
      logo: "", emoji: "🎓",
      nome: "Instituto Balseiro",
      nomeCompleto: "Instituto Balseiro",
      cidade: "Bariloche", estado: "Argentina",
      embaixadorNome: "Michel Romero",
      embaixadorContato: "bWljaGVsLnJvbWVyb0BpYi5lZHUuYXI=",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UNAM",
      nomeCompleto: "Facultad de Ingeniería UNAM - Campus Ciudad Universitaria",
      cidade: "Ciudad de México", estado: "México",
      embaixadorNome: "Jorge Alberto Solano Gálvez",
      embaixadorContato: "am9yZ2Uuc29sYW5vQGluZ2VuaWVyaWEudW5hbS5lZHU=",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UPC",
      nomeCompleto: "Universidad Peruana de Ciencias Aplicadas - Campus Monterrico",
      cidade: "Lima", estado: "Perú",
      embaixadorNome: "Rodolfo Mercado Gonzales",
      embaixadorContato: "dGNzaXJvbWVAdXBjLmVkdS5wZQ==",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UTEC",
      nomeCompleto: "Universidad de Ingeniería y Tecnología",
      cidade: "Lima", estado: "Perú",
      embaixadorNome: "Víctor Racsó Galván Oyola",
      embaixadorContato: "dmdhbHZhbkB1dGVjLmVkdS5wZQ==",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UCSP - Departamento de Computación",
      nomeCompleto: "Universidad Católica San Pablo - Departamento de Computación",
      cidade: "Arequipa", estado: "Perú",
      embaixadorNome: "Julissa Giuliana Villanueva Llerena",
      embaixadorContato: "amd2aWxsYW51ZXZhQHVjc3AuZWR1LnBl",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UNRC",
      nomeCompleto: "Universidad Nacional de Río Cuarto",
      cidade: "Río Cuarto", estado: "Argentina",
      embaixadorNome: "Francisco Bavera",
      embaixadorContato: "cGFuY2hvQGRjLmV4YS51bnJjLmVkdS5hcg==",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UPEC",
      nomeCompleto: "Universidad Politécnica Estatal del Carchi",
      cidade: "Tulcán", estado: "Ecuador",
      embaixadorNome: "Geovanny Basantes",
      embaixadorContato: "Z2dldGExM2Jhc2FudGVzQGdtYWlsLmNvbQ==",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UNLP - Facultad de Informática",
      nomeCompleto: "Facultad de Informática - Universidad Nacional de La Plata",
      cidade: "La Plata", estado: "Argentina",
      embaixadorNome: "Matías Miguel Fluxa",
      embaixadorContato: "bWF0aS5mbHV4YUBpY2xvdWQuY29t",
    },
    {
      logo: "", emoji: "🎓",
      nome: "TEC - Centro Académico de Alajuela",
      nomeCompleto: "Centro Académico de Alajuela - Instituto Tecnológico de Costa Rica",
      cidade: "Alajuela", estado: "Costa Rica",
      embaixadorNome: "Instituto Tecnológico de Costa Rica Centro Académico de Alajuela",
      embaixadorContato: "ZWRyYW1pcmV6QGl0Y3IuYWMuY3I=",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UACh - Campus Miraflores",
      nomeCompleto: "Universidad Austral de Chile - Campus Miraflores",
      cidade: "Valdivia", estado: "Chile",
      embaixadorNome: "Benjamín Letelier Lazo",
      embaixadorContato: "dmxldGVsaWVyQHVkZWMuY2w=",
    },
    {
      logo: "", emoji: "🎓",
      nome: "PUCP",
      nomeCompleto: "Pontificia Universidad Católica del Perú",
      cidade: "Lima", estado: "Perú",
      embaixadorNome: "Aranthza Lineke Mendez Saavedra",
      embaixadorContato: "bWVuZGV6LmFAcHVjcC5lZHUucGU=",
    },
    {
      logo: "", emoji: "🎓",
      nome: "Universidad de Chile - FCFM",
      nomeCompleto: "Universidad de Chile - Facultad de Ciencias Físicas y Matemáticas",
      cidade: "Santiago", estado: "Chile",
      embaixadorNome: "Dmitri Ramirez",
      embaixadorContato: "ZG1yYW1pcmVAZGNjLnVjaGlsZS5jbA==",
    },
    {
      logo: "", emoji: "🎓",
      nome: "EPN",
      nomeCompleto: "Escuela Politécnica Nacional",
      cidade: "Quito", estado: "Ecuador",
      embaixadorNome: "Michael Javier Yánez Vela",
      embaixadorContato: "bWljaGFlbC55YW5lekBlcG4uZWR1LmVj",
    },
    {
      logo: "", emoji: "🎓",
      nome: "UNSA Arequipa",
      nomeCompleto: "Universidad Nacional San Agustín de Arequipa",
      cidade: "Arequipa", estado: "Perú",
      embaixadorNome: "Juan Manuel Soto Begazo",
      embaixadorContato: "anNvdG9iZUB1bnNhLmVkdS5wZQ==",
    },
    {
      logo: "/logos/uaz-campus-siglo-xxi.svg", emoji: "🎓",
      nome: "UAZ - Campus Siglo XXI",
      nomeCompleto: "Universidad Autónoma de Zacatecas - Campus Siglo XXI, Unidad Académica de Ingeniería Eléctrica",
      cidade: "Zacatecas", estado: "México",
      embaixadorNome: "Roberto Solis Robles",
      embaixadorContato: "cnNvbGlzQHVhei5lZHUubXg=",
    },
    {
      logo: "/logos/unc-famaf.png", emoji: "🎓",
      nome: "UNC - FaMAF",
      nomeCompleto: "Facultad de Matemática, Astronomía, Física y Computación",
      cidade: "Córdoba", estado: "Argentina",
      embaixadorNome: "Sofia Martinelli",
      embaixadorContato: "c29maWEubWFydGluZWxsaUBtaS51bmMuZWR1LmFy",
    },
    {
      logo: "/logos/umss-departamento-de-informatica-y-sistemas.png", emoji: "🎓",
      nome: "UMSS - Departamento de Informática y Sistemas",
      nomeCompleto: "Universidad Mayor de San Simón - Departamento de Informática y Sistemas",
      cidade: "Cochabamba", estado: "Bolivia",
      embaixadorNome: "Fabiola Vanessa Aliaga Salvatierra",
      embaixadorContato: "ZmFiaXRhLmFsaWFnYUBnbWFpbC5jb20=",
      logoBackground: "#151515",
    },
    {
      logo: "/logos/uatf.png", emoji: "🎓",
      nome: "UATF",
      nomeCompleto: "Universidad Autónoma Tomás Frías",
      cidade: "Potosí", estado: "Bolivia",
      embaixadorNome: "Jhaneth Cruz Menacho",
      embaixadorContato: "ZmFiaXRhLmFsaWFnYUBnbWFpbC5jb20=",
    },

    // Adicione mais sedes internacionais aqui...
  ]
};

const sedeCoordinates = {
  "Unicamp - Campus Barão Geraldo": [-22.8184, -47.0647],
  "IFCE - Campus Crato": [-7.2291, -39.4087],
  "Unioeste": [-25.5427, -54.5827],
  "IFAM - Campus Parintins": [-2.6376, -56.7290],
  "UFFS - Campus Chapecó/SC": [-27.1136, -52.7091],
  "UFSM - Campus Camobi": [-29.7200, -53.7140],
  "UFCG": [-7.2139, -35.9075],
  "IFRN - Campus Natal Central": [-5.8116, -35.2035],
  "UFPR - Campus Politécnico, Departamento de Informática": [-25.4506, -49.2309],
  "IMPA Tech": [-22.8977507, -43.2034086],
  "UEPB - Campus Patos": [-7.0189, -37.2747],
  "UFC - Campus Quixadá": [-4.9778, -39.0567],
  "Inteli": [-23.5572, -46.7337],
  "UFSC - Campus Trindade/CTC/INE": [-27.6009, -48.5191],
  "INF - UFG": [-16.6037, -49.2666],
  "IFS - Campus Propriá": [-10.2158, -36.8407],
  "Senai Cimatec": [-12.9512, -38.3849],
  "UFAL - Campus A C Simões/IC": [-9.5550, -35.7750],
  "UFAC": [-9.9578, -67.8686],
  "Unicamp - Campus Limeira": [-22.5647, -47.4242],
  "UFMG - Campus Pampulha": [-19.8712, -43.9632],
  "UnB - Sede FCTE": [-15.9894, -48.0446],
  "UFPE - CIn": [-8.0506, -34.9510],
  "UFPB - Centro de Informática": [-7.1379, -34.8459],
  "UFC - Campus Crateús": [-5.1781, -40.6695],
  "UFMS - Cidade Universitária": [-20.5037, -54.6138],
  "IFPI - Campus Parnaíba": [-2.9327, -41.7548],
  "IFPI - Campus Angical": [-6.0877, -42.7400],
  "UFS - DCOMP": [-10.9230, -37.1038],
  "UNOESC - Joaçaba Campus II": [-27.1726, -51.5042],
  "UNIRIO": [-22.9550, -43.1688],
  "UFC - Campus Russas": [-4.9405, -37.9765],
  "UFRN - Instituto Metrópole Digital": [-5.8320, -35.2053],
  "IFBA - Campus Feira de Santana": [-12.2664, -38.9663],
  "Escola Politécnica de Pernambuco": [-8.0553, -34.9200],
  "ITA": [-23.2108, -45.8755],
  "ICMC - USP São Carlos": [-22.0061, -47.8977],
  "UFPI - Departamento de Computação": [-5.0553, -42.7956],
  "UFES - Campus São Mateus": [-18.7161, -39.8589],
  "IFSul - Câmpus Passo Fundo": [-28.2620, -52.4091],
  "UNIPAMPA - Campus Alegrete": [-29.7891, -55.7683],
  "UEPA - Campus Parauapebas": [-6.0737, -49.9035],
  "Escola Municipal Hermann Gneiner": [-6.4591, -37.0976],
  "IFCE - Campus Iguatu": [-6.3587, -39.2986],
  "FGV Rio": [-22.9430, -43.1822],
  "IComp - UFAM": [-3.1019, -59.9741],
  "UFG - Instituto de Gestão em Inovação": [-16.0766, -47.9250],
  "UCN - Sede Coquimbo": [-29.9668, -71.3517],
  "Instituto Balseiro": [-41.1448, -71.3465],
  "UNAM": [19.3322, -99.1860],
  "UPC": [-12.1044, -76.9637],
  "UTEC": [-12.1353, -77.0224],
  "UCSP - Departamento de Computación": [-16.4060, -71.5375],
  "UNRC": [-33.1105, -64.3026],
  "UPEC": [0.8119, -77.7171],
  "UNLP - Facultad de Informática": [-34.9038, -57.9382],
  "TEC - Centro Académico de Alajuela": [10.0163, -84.2162],
  "UACh - Campus Miraflores": [-39.8142, -73.2459],
  "PUCP": [-12.0696, -77.0797],
  "Universidad de Chile - FCFM": [-33.4578, -70.6634],
  "EPN": [-0.2102, -78.4881],
  "UNSA Arequipa": [-16.3989, -71.5369],
  "UAZ - Campus Siglo XXI": [22.7709, -102.5832],
  "UNC - FaMAF": [-31.4422, -64.1932],
  "UMSS - Departamento de Informática y Sistemas": [-17.3935, -66.1456],
  "UATF": [-19.5887, -65.7531]
};

const sedeLogoDomains = {
  "Unicamp - Campus Barão Geraldo": "unicamp.br",
  "IFCE - Campus Crato": "ifce.edu.br",
  "Unioeste": "unioeste.br",
  "IFAM - Campus Parintins": "ifam.edu.br",
  "UFFS - Campus Chapecó/SC": "uffs.edu.br",
  "UFSM - Campus Camobi": "ufsm.br",
  "UFCG": "ufcg.edu.br",
  "IFRN - Campus Natal Central": "ifrn.edu.br",
  "UFPR - Campus Politécnico, Departamento de Informática": "ufpr.br",
  "IMPA Tech": "impatech.edu.br",
  "UEPB - Campus Patos": "uepb.edu.br",
  "UFC - Campus Quixadá": "ufc.br",
  "Inteli": "inteli.edu.br",
  "UFSC - Campus Trindade/CTC/INE": "ufsc.br",
  "INF - UFG": "ufg.br",
  "IFS - Campus Propriá": "ifs.edu.br",
  "Senai Cimatec": "senaicimatec.com.br",
  "UFAL - Campus A C Simões/IC": "ufal.br",
  "UFAC": "ufac.br",
  "Unicamp - Campus Limeira": "unicamp.br",
  "UFMG - Campus Pampulha": "ufmg.br",
  "UnB - Sede FCTE": "unb.br",
  "UFPE - CIn": "ufpe.br",
  "UFPB - Centro de Informática": "ufpb.br",
  "UFC - Campus Crateús": "ufc.br",
  "UFMS - Cidade Universitária": "ufms.br",
  "IFPI - Campus Parnaíba": "ifpi.edu.br",
  "IFPI - Campus Angical": "ifpi.edu.br",
  "UFS - DCOMP": "ufs.br",
  "UNOESC - Joaçaba Campus II": "unoesc.edu.br",
  "UNIRIO": "unirio.br",
  "UFC - Campus Russas": "ufc.br",
  "UFRN - Instituto Metrópole Digital": "ufrn.br",
  "IFBA - Campus Feira de Santana": "ifba.edu.br",
  "Escola Politécnica de Pernambuco": "poli.br",
  "ITA": "ita.br",
  "ICMC - USP São Carlos": "icmc.usp.br",
  "UFPI - Departamento de Computação": "ufpi.br",
  "UFES - Campus São Mateus": "ufes.br",
  "IFSul - Câmpus Passo Fundo": "ifsul.edu.br",
  "UNIPAMPA - Campus Alegrete": "unipampa.edu.br",
  "UEPA - Campus Parauapebas": "uepa.br",
  "Escola Municipal Hermann Gneiner": "educacao.caico.rn.gov.br",
  "IFCE - Campus Iguatu": "ifce.edu.br",
  "FGV Rio": "fgv.br",
  "IComp - UFAM": "icomp.ufam.edu.br",
  "UFG - Instituto de Gestão em Inovação": "ufg.br",
  "UCN - Sede Coquimbo": "ucn.cl",
  "Instituto Balseiro": "ib.edu.ar",
  "UNAM": "unam.mx",
  "UPC": "upc.edu.pe",
  "UTEC": "utec.edu.pe",
  "UCSP - Departamento de Computación": "ucsp.edu.pe",
  "UNRC": "unrc.edu.ar",
  "UPEC": "upec.edu.ec",
  "UNLP - Facultad de Informática": "unlp.edu.ar",
  "TEC - Centro Académico de Alajuela": "itcr.ac.cr",
  "UACh - Campus Miraflores": "uach.cl",
  "PUCP": "pucp.edu.pe",
  "Universidad de Chile - FCFM": "uchile.cl",
  "EPN": "epn.edu.ec",
  "UNSA Arequipa": "unsa.edu.pe",
  "UAZ - Campus Siglo XXI": "uaz.edu.mx",
  "UNC - FaMAF": "unc.edu.ar",
  "UMSS - Departamento de Informática y Sistemas": "umss.edu.bo",
  "UATF": "uatf.edu.bo"
};

let sedesMap = null;
let sedesMapLayer = null;
let selectedSedeId = null;
let currentSedeShareCardId = null;
let sedeFiltersReady = false;
let sedeUrlFocusHandled = false;
const sedeFilters = { busca: '', pais: 'all', regiao: 'all' };
const sedesMarkers = new Map();
const brazilRegions = {
  AC: 'Norte',
  AM: 'Norte',
  PA: 'Norte',
  AL: 'Nordeste',
  BA: 'Nordeste',
  CE: 'Nordeste',
  PB: 'Nordeste',
  PE: 'Nordeste',
  RN: 'Nordeste',
  SE: 'Nordeste',
  DF: 'Centro-Oeste',
  GO: 'Centro-Oeste',
  MS: 'Centro-Oeste',
  ES: 'Sudeste',
  MG: 'Sudeste',
  RJ: 'Sudeste',
  SP: 'Sudeste',
  PI: 'Nordeste',
  PR: 'Sul',
  RS: 'Sul',
  SC: 'Sul'
};

function getSedeId(group, index) {
  return `${group}-${index}`;
}

function getSedeSlug(sede) {
  return slugifyLogoName(`${sede.nome}-${sede.cidade}-${sede.estado}`);
}

function escapeHTML(value) {
  return String(value || '').replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  }[char]));
}

// Contatos das pessoas embaixadoras ficam em base64 no codigo-fonte
// para nao expor os emails em texto puro no repositorio publico.
// A funcionalidade de copiar contato continua igual para quem visita o site.
function decodeContato(value) {
  try {
    return atob(String(value || ''));
  } catch (e) {
    return String(value || '');
  }
}

function getAllSedes() {
  return [
    ...sedesData.brasil.map((sede, index) => ({
      ...sede,
      id: getSedeId('brasil', index),
      group: 'brasil',
      pais: 'Brasil',
      regiao: brazilRegions[String(sede.estado).trim()] || 'Brasil',
      coords: sedeCoordinates[sede.nome],
      slug: getSedeSlug(sede)
    })),
    ...sedesData.exterior.map((sede, index) => ({
      ...sede,
      id: getSedeId('exterior', index),
      group: 'exterior',
      pais: String(sede.estado).trim(),
      regiao: String(sede.estado).trim() === 'México' ? 'América do Norte' : 'América do Sul',
      coords: sedeCoordinates[sede.nome],
      slug: getSedeSlug(sede)
    }))
  ];
}

function getSedeById(id) {
  return getAllSedes().find(sede => sede.id === id);
}

function getSedeBySlug(slug) {
  return getAllSedes().find(sede => sede.slug === slug);
}

function getFilteredSedes() {
  return getAllSedes().filter(sede => {
    const search = normalizeSearch(sedeFilters.busca);
    const searchable = normalizeSearch([
      sede.nome,
      sede.nomeCompleto,
      sede.cidade,
      sede.estado,
      sede.pais,
      sede.regiao,
      sede.embaixadorNome,
      decodeContato(sede.embaixadorContato)
    ].join(' '));
    const matchesBusca = !search || searchable.includes(search);
    const matchesPais = sedeFilters.pais === 'all' || sede.pais === sedeFilters.pais;
    const matchesRegiao = sedeFilters.regiao === 'all' || sede.regiao === sedeFilters.regiao;
    return matchesBusca && matchesPais && matchesRegiao;
  });
}

function normalizeSearch(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function getFilterLabel(value, lang) {
  if (value === 'all') return lang === 'es' ? 'Todos' : 'All';
  const labels = {
    'Norte': lang === 'es' ? 'Norte de Brasil' : lang === 'en' ? 'Northern Brazil' : 'Norte',
    'Nordeste': lang === 'es' ? 'Nordeste de Brasil' : lang === 'en' ? 'Northeastern Brazil' : 'Nordeste',
    'Centro-Oeste': lang === 'es' ? 'Centro-Oeste de Brasil' : lang === 'en' ? 'Central-West Brazil' : 'Centro-Oeste',
    'Sudeste': lang === 'es' ? 'Sudeste de Brasil' : lang === 'en' ? 'Southeastern Brazil' : 'Sudeste',
    'Sul': lang === 'es' ? 'Sur de Brasil' : lang === 'en' ? 'Southern Brazil' : 'Sul',
    'América do Sul': lang === 'es' ? 'América del Sur' : lang === 'en' ? 'South America' : 'América do Sul',
    'América do Norte': lang === 'es' ? 'América del Norte' : lang === 'en' ? 'North America' : 'América do Norte',
    'México': lang === 'es' ? 'México' : 'México',
    'Perú': lang === 'es' ? 'Perú' : 'Peru'
  };
  return labels[value] || value;
}

function populateSedeFilters() {
  const paisSelect = document.getElementById('filter-pais');
  const regiaoSelect = document.getElementById('filter-regiao');
  const buscaInput = document.getElementById('filter-busca');
  if (!paisSelect || !regiaoSelect) return;

  const lang = currentLang;
  const sedes = getAllSedes();
  const countries = [...new Set(sedes.map(sede => sede.pais))].sort((a, b) => a.localeCompare(b));
  const regions = [...new Set(sedes.map(sede => sede.regiao))];
  const regionOrder = ['Norte', 'Nordeste', 'Centro-Oeste', 'Sudeste', 'Sul', 'América do Sul', 'América do Norte'];
  regions.sort((a, b) => regionOrder.indexOf(a) - regionOrder.indexOf(b));

  const allCountries = lang === 'es' ? 'Todos los países' : lang === 'en' ? 'All countries' : 'Todos os países';
  const allRegions = lang === 'es' ? 'Todas las regiones' : lang === 'en' ? 'All regions' : 'Todas as regiões';

  paisSelect.innerHTML = [
    `<option value="all">${allCountries}</option>`,
    ...countries.map(country => `<option value="${escapeHTML(country)}">${getFilterLabel(country, lang)}</option>`)
  ].join('');

  regiaoSelect.innerHTML = [
    `<option value="all">${allRegions}</option>`,
    ...regions.map(region => `<option value="${escapeHTML(region)}">${getFilterLabel(region, lang)}</option>`)
  ].join('');

  paisSelect.value = sedeFilters.pais;
  regiaoSelect.value = sedeFilters.regiao;
  if (buscaInput) buscaInput.value = sedeFilters.busca;
  sedeFiltersReady = true;
}

function renderSedeOverview() {
  const overview = document.getElementById('sedes-overview');
  if (!overview) return;
  const sedes = getAllSedes();
  const brasil = sedes.filter(sede => sede.group === 'brasil').length;
  const exterior = sedes.length - brasil;
  const labels = currentLang === 'es'
    ? { total: 'sedes participantes', brasil: 'en Brasil', exterior: 'fuera de Brasil' }
    : currentLang === 'en'
      ? { total: 'participating sites', brasil: 'in Brazil', exterior: 'outside Brazil' }
      : { total: 'sedes participantes', brasil: 'no Brasil', exterior: 'fora do Brasil' };

  overview.innerHTML = `
    <div><strong>${sedes.length}</strong><span>${labels.total}</span></div>
    <div><strong>${brasil}</strong><span>${labels.brasil}</span></div>
    <div><strong>${exterior}</strong><span>${labels.exterior}</span></div>
  `;
}

function renderSedeFilterCount(filteredSedes) {
  const countEl = document.getElementById('sedes-filter-count');
  if (!countEl) return;

  const total = getAllSedes().length;
  const shown = filteredSedes.length;
  countEl.textContent = currentLang === 'es'
    ? `${shown} de ${total} sedes visibles.`
    : currentLang === 'en'
      ? `${shown} of ${total} sites visible.`
      : `${shown} de ${total} sedes visíveis.`;
}

function applySedeFilters() {
  const paisSelect = document.getElementById('filter-pais');
  const regiaoSelect = document.getElementById('filter-regiao');
  const buscaInput = document.getElementById('filter-busca');
  if (buscaInput) sedeFilters.busca = buscaInput.value;
  if (paisSelect) sedeFilters.pais = paisSelect.value;
  if (regiaoSelect) sedeFilters.regiao = regiaoSelect.value;
  selectedSedeId = null;
  renderSedes();
}

function resetSedeFilters() {
  sedeFilters.busca = '';
  sedeFilters.pais = 'all';
  sedeFilters.regiao = 'all';
  selectedSedeId = null;
  renderSedes();
}

function getSedeStatusMeta() {
  if (currentLang === 'es') return { label: 'Participó en la 1ª fase', className: 'soon' };
  if (currentLang === 'en') return { label: 'Joined the first phase', className: 'soon' };
  return { label: 'Participou da 1ª fase', className: 'soon' };
}

function getSedeStatusBadge(sede) {
  const status = getSedeStatusMeta(sede);
  return `<span class="sede-status-badge ${status.className}">${status.label}</span>`;
}

function getSedeShareUrl(sede) {
  const url = new URL(window.location.href);
  url.hash = '';
  url.searchParams.set('sede', sede.slug);
  return url.toString();
}

function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.setAttribute('readonly', '');
  textArea.style.position = 'fixed';
  textArea.style.opacity = '0';
  document.body.appendChild(textArea);
  textArea.select();
  document.execCommand('copy');
  textArea.remove();
  return Promise.resolve();
}

function getCopyFeedback(type) {
  if (currentLang === 'es') return type === 'share' ? 'Enlace copiado' : 'Contacto copiado';
  if (currentLang === 'en') return type === 'share' ? 'Link copied' : 'Contact copied';
  return type === 'share' ? 'Link copiado' : 'Contato copiado';
}

function copySedeContact(sedeId, event) {
  if (event) event.stopPropagation();
  const sede = getSedeById(sedeId);
  if (!sede) return;
  const contatoDecodificado = decodeContato(sede.embaixadorContato);
  copyTextToClipboard(contatoDecodificado).then(() => showSedeActionFeedback(sedeId, `${getCopyFeedback('contact')}: ${contatoDecodificado}`));
}

function copySedeShareLink(sedeId, event) {
  if (event) event.stopPropagation();
  const sede = getSedeById(sedeId);
  if (!sede) return;
  const shareUrl = getSedeShareUrl(sede);
  copyTextToClipboard(shareUrl).then(() => showSedeActionFeedback(sedeId, getCopyFeedback('share')));
}

function showSedeActionFeedback(sedeId, message) {
  document.querySelectorAll(`[data-sede-feedback="${CSS.escape(sedeId)}"]`).forEach(el => {
    el.textContent = message;
    el.classList.add('show');
    window.clearTimeout(el._feedbackTimer);
    el._feedbackTimer = window.setTimeout(() => el.classList.remove('show'), 1800);
  });
}

function getSedeCardLabels() {
  if (currentLang === 'es') {
    return {
      eyebrow: 'Sede local MFP 2026',
      movement: '¡Soy parte del movimiento MFP 2026!',
      firstPhase: 'Primera fase',
      postTitle: 'Mi sede en la primera fase',
      title: 'Card para compartir',
      ambassador: 'Embajadora(o)',
      signup: 'Sede participante de MFP 2026',
      fallback: 'Ver sede en el sitio',
      copy: 'Copiar enlace',
      share: 'Compartir',
      download: 'Descargar PNG',
      copied: 'Enlace copiado',
      ready: 'Card listo para descargar',
      shareUnavailable: 'Compartir imagen no está disponible en este navegador. Puedes descargar el PNG.'
    };
  }
  if (currentLang === 'en') {
    return {
      eyebrow: 'MFP 2026 local site',
      movement: 'I am part of the MFP 2026 movement!',
      firstPhase: 'First round',
      postTitle: 'My first-round site',
      title: 'Shareable card',
      ambassador: 'Ambassador',
      signup: 'Participating site in MFP 2026',
      fallback: 'See site page',
      copy: 'Copy link',
      share: 'Share',
      download: 'Download PNG',
      copied: 'Link copied',
      ready: 'Card ready to download',
      shareUnavailable: 'Image sharing is not available in this browser. You can download the PNG.'
    };
  }
  return {
    eyebrow: 'Sede local MFP 2026',
    movement: 'Eu faço parte do movimento MFP 2026!',
    firstPhase: 'Primeira fase',
    postTitle: 'Minha sede na 1ª fase',
    title: 'Card para compartilhar',
    ambassador: 'Embaixadora(o)',
    signup: 'Sede participante da MFP 2026',
    fallback: 'Ver sede no site',
    copy: 'Copiar link',
    share: 'Compartilhar',
    download: 'Baixar PNG',
    copied: 'Link copiado',
    ready: 'Card pronto para baixar',
    shareUnavailable: 'Compartilhamento de imagem indisponível neste navegador. Você pode baixar o PNG.'
  };
}

function openSedeShareCardModal(sedeId, event) {
  if (event) event.stopPropagation();
  const sede = getSedeById(sedeId);
  const modal = document.getElementById('sede-card-modal');
  if (!sede || !modal) return;

  currentSedeShareCardId = sedeId;
  const labels = getSedeCardLabels();
  const title = document.getElementById('sede-share-card-title');
  const eyebrow = document.getElementById('sede-share-card-eyebrow');
  const feedback = document.getElementById('sede-share-card-feedback');
  const downloadBtn = document.getElementById('sede-card-download-btn');
  if (title) title.textContent = `${labels.title}: ${sede.nome}`;
  if (eyebrow) eyebrow.textContent = labels.eyebrow;
  if (feedback) feedback.textContent = '';
  if (downloadBtn) downloadBtn.textContent = labels.download;

  modal.classList.add('open');
  renderSedeShareCard(sede).then(() => {
    if (feedback) feedback.textContent = labels.ready;
  });
}

function closeSedeShareCardModal() {
  const modal = document.getElementById('sede-card-modal');
  if (modal) modal.classList.remove('open');
}

function initCelebrationBannerConfetti() {
  const banner = document.getElementById('celebration-banner');
  const confettiLayer = document.getElementById('celebration-confetti');
  if (!banner || !confettiLayer) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return;

  const colors = ['#9405ad', '#f2668b', '#c000a8', '#ff8ab0'];
  let lastBurst = 0;

  const burstConfetti = (clientX, clientY) => {
    const now = Date.now();
    if (now - lastBurst < 260) return;
    lastBurst = now;

    const rect = banner.getBoundingClientRect();
    const originX = clientX - rect.left;
    const originY = clientY - rect.top;

    for (let i = 0; i < 18; i += 1) {
      const piece = document.createElement('span');
      const angle = Math.random() * Math.PI * 2;
      const distance = 46 + Math.random() * 86;
      piece.style.setProperty('--confetti-x', `${originX}px`);
      piece.style.setProperty('--confetti-y', `${originY}px`);
      piece.style.setProperty('--confetti-dx', `${Math.cos(angle) * distance}px`);
      piece.style.setProperty('--confetti-dy', `${Math.sin(angle) * distance - 28}px`);
      piece.style.setProperty('--confetti-size', `${6 + Math.random() * 6}px`);
      piece.style.setProperty('--confetti-rotation', `${Math.random() * 180}deg`);
      piece.style.setProperty('--confetti-color', colors[Math.floor(Math.random() * colors.length)]);
      confettiLayer.appendChild(piece);
      piece.addEventListener('animationend', () => piece.remove(), { once: true });
    }
  };

  document.addEventListener('pointermove', event => {
    const rect = banner.getBoundingClientRect();
    const proximity = 90;
    const nearX = event.clientX >= rect.left - proximity && event.clientX <= rect.right + proximity;
    const nearY = event.clientY >= rect.top - proximity && event.clientY <= rect.bottom + proximity;
    if (!nearX || !nearY) return;
    burstConfetti(
      Math.min(Math.max(event.clientX, rect.left + 18), rect.right - 18),
      Math.min(Math.max(event.clientY, rect.top + 18), rect.bottom - 18)
    );
  });
}

function getCurrentSedeShareCard() {
  return currentSedeShareCardId ? getSedeById(currentSedeShareCardId) : null;
}

function getSedeCardUrl() {
  return 'https://mfp.ic.unicamp.br/';
}

function getLocalLogoUrl(sede) {
  if (sede.logo && sede.logo.startsWith('/')) return sede.logo;
  return `/logos/${slugifyLogoName(sede.nome)}.png`;
}

function loadCanvasImage(src) {
  return new Promise(resolve => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = src;
  });
}

function drawRoundedRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function fillRoundedRect(ctx, x, y, width, height, radius, fillStyle) {
  ctx.save();
  drawRoundedRect(ctx, x, y, width, height, radius);
  ctx.fillStyle = fillStyle;
  ctx.fill();
  ctx.restore();
}

function strokeRoundedRect(ctx, x, y, width, height, radius, strokeStyle, lineWidth = 2) {
  ctx.save();
  drawRoundedRect(ctx, x, y, width, height, radius);
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = lineWidth;
  ctx.stroke();
  ctx.restore();
}

function drawImageContained(ctx, image, x, y, width, height) {
  if (!image) return;
  const scale = Math.min(width / image.width, height / image.height);
  const drawWidth = image.width * scale;
  const drawHeight = image.height * scale;
  ctx.drawImage(image, x + (width - drawWidth) / 2, y + (height - drawHeight) / 2, drawWidth, drawHeight);
}

function getCanvasTextLines(ctx, text, maxWidth, maxLines) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';

  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth || !line) {
      line = test;
    } else {
      lines.push(line);
      line = word;
      if (lines.length === maxLines) break;
    }
  }
  if (line && lines.length < maxLines) lines.push(line);
  if (words.length && lines.length === maxLines && words.join(' ') !== lines.join(' ')) {
    let last = lines[lines.length - 1];
    while (last.length > 3 && ctx.measureText(`${last}...`).width > maxWidth) last = last.slice(0, -1);
    lines[lines.length - 1] = `${last.trim()}...`;
  }

  return lines;
}

function drawCanvasTextLines(ctx, lines, x, y, lineHeight) {
  lines.forEach((canvasLine, index) => ctx.fillText(canvasLine, x, y + index * lineHeight));
  return lines.length * lineHeight;
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
  return drawCanvasTextLines(ctx, getCanvasTextLines(ctx, text, maxWidth, maxLines), x, y, lineHeight);
}

function drawEllipsizedCanvasText(ctx, text, x, y, maxWidth) {
  let value = String(text || '');
  if (ctx.measureText(value).width <= maxWidth) {
    ctx.fillText(value, x, y);
    return;
  }
  while (value.length > 3 && ctx.measureText(`${value}...`).width > maxWidth) {
    value = value.slice(0, -1);
  }
  ctx.fillText(`${value.trim()}...`, x, y);
}

function drawLocationPinIcon(ctx, centerX, centerY, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(centerX, centerY - 7, 14, Math.PI * 0.18, Math.PI * 0.82, true);
  ctx.quadraticCurveTo(centerX - 13, centerY + 7, centerX, centerY + 22);
  ctx.quadraticCurveTo(centerX + 13, centerY + 7, centerX + 13, centerY - 7);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(centerX, centerY - 7, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawAmbassadorIcon(ctx, centerX, centerY, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(centerX, centerY - 12, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(centerX - 20, centerY + 19);
  ctx.bezierCurveTo(centerX - 18, centerY + 4, centerX + 18, centerY + 4, centerX + 20, centerY + 19);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 0.72;
  ctx.beginPath();
  ctx.arc(centerX - 16, centerY - 3, 6, 0, Math.PI * 2);
  ctx.arc(centerX + 16, centerY - 3, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawExternalLinkIcon(ctx, x, y, size, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y + 9);
  ctx.lineTo(x, y + size);
  ctx.lineTo(x + size - 9, y + size);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 8, y);
  ctx.lineTo(x + size, y);
  ctx.lineTo(x + size, y + size - 8);
  ctx.moveTo(x + size, y);
  ctx.lineTo(x + 10, y + size - 10);
  ctx.stroke();
  ctx.restore();
}

function drawGlobeIcon(ctx, centerX, centerY, radius, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.moveTo(centerX - radius, centerY);
  ctx.lineTo(centerX + radius, centerY);
  ctx.moveTo(centerX, centerY - radius);
  ctx.bezierCurveTo(centerX - 10, centerY - 4, centerX - 10, centerY + 4, centerX, centerY + radius);
  ctx.moveTo(centerX, centerY - radius);
  ctx.bezierCurveTo(centerX + 10, centerY - 4, centerX + 10, centerY + 4, centerX, centerY + radius);
  ctx.stroke();
  ctx.restore();
}

async function renderSedeShareCard(sede) {
  const canvas = document.getElementById('sede-share-card-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const labels = getSedeCardLabels();
  const siteUrl = getSedeCardUrl();
  const displayUrl = siteUrl.replace(/^https?:\/\//, '').replace(/\/#$/, '');
  const mfpLogo = await loadCanvasImage('/alogomfp.png');
  const sedeLogo = await loadCanvasImage(getLocalLogoUrl(sede));

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 1080, 1080);

  ctx.fillStyle = '#f2668b';
  ctx.font = '900 28px Montserrat, Arial, sans-serif';
  ctx.fillText(labels.eyebrow.toUpperCase(), 88, 70);

  ctx.fillStyle = '#7b00d9';
  ctx.font = '900 55px Montserrat, Arial, sans-serif';
  wrapCanvasText(ctx, labels.movement, 88, 132, 705, 66, 3);
  drawImageContained(ctx, mfpLogo, 784, 66, 220, 194);
  ctx.fillStyle = '#f6b4d0';
  ctx.font = '900 25px Montserrat, Arial, sans-serif';
  ctx.fillText('+', 982, 118);
  ctx.fillText('+', 954, 166);

  const cardX = 56;
  const cardY = 270;
  const cardW = 968;
  const cardH = 700;
  const gradient = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + cardH);
  gradient.addColorStop(0, '#8d19d4');
  gradient.addColorStop(0.40, '#c000b3');
  gradient.addColorStop(0.72, '#f45d93');
  gradient.addColorStop(1, '#f7d06f');

  ctx.save();
  ctx.shadowColor = 'rgba(148,5,173,0.22)';
  ctx.shadowBlur = 34;
  ctx.shadowOffsetY = 22;
  fillRoundedRect(ctx, cardX, cardY, cardW, cardH, 32, gradient);
  ctx.restore();

  ctx.save();
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 32);
  ctx.clip();

  ctx.globalAlpha = 0.14;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(cardX + 60, cardY + 60, 250, 0, Math.PI * 2);
  ctx.arc(cardX + 900, cardY + 600, 240, 0, Math.PI * 2);
  ctx.arc(cardX + 900, cardY + 70, 105, 0, Math.PI * 2);
  ctx.fill();

  ctx.globalAlpha = 0.045;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  for (let x = cardX - 160; x < cardX + cardW + 160; x += 145) {
    ctx.beginPath();
    ctx.moveTo(x, cardY);
    ctx.lineTo(x + 290, cardY + cardH);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  for (let row = 0; row < 4; row += 1) {
    for (let col = 0; col < 5; col += 1) {
      ctx.beginPath();
      ctx.arc(cardX + 878 + col * 18, cardY + 50 + row * 18, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  strokeRoundedRect(ctx, cardX + 34, cardY + 34, cardW - 68, cardH - 68, 28, 'rgba(255,255,255,0.24)', 2);
  fillRoundedRect(ctx, 112, 306, 156, 42, 21, 'rgba(255,255,255,0.24)');
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 20px Montserrat, Arial, sans-serif';
  ctx.fillText('MFP 2026', 144, 333);

  ctx.save();
  ctx.shadowColor = 'rgba(76,0,95,0.16)';
  ctx.shadowBlur = 20;
  ctx.shadowOffsetY = 12;
  fillRoundedRect(ctx, 112, 390, 856, 272, 30, 'rgba(255,255,255,0.94)');
  ctx.restore();
  strokeRoundedRect(ctx, 112, 390, 856, 272, 30, 'rgba(255,255,255,0.44)', 2);

  fillRoundedRect(ctx, 156, 430, 190, 190, 24, '#ffffff');
  strokeRoundedRect(ctx, 156, 430, 190, 190, 24, 'rgba(242,102,139,0.18)', 2);
  if (sedeLogo) {
    drawImageContained(ctx, sedeLogo, 190, 468, 122, 112);
  } else {
    ctx.fillStyle = '#9405ad';
    ctx.font = '800 56px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('MFP', 251, 540);
    ctx.textAlign = 'left';
  }

  fillRoundedRect(ctx, 380, 414, 300, 34, 17, '#ffe0eb');
  ctx.fillStyle = '#f2668b';
  ctx.font = '800 17px Montserrat, Arial, sans-serif';
  ctx.fillText(labels.postTitle.toUpperCase(), 400, 436);

  ctx.fillStyle = '#9405ad';
  ctx.font = '900 44px Montserrat, Arial, sans-serif';
  const sedeNameLines = getCanvasTextLines(ctx, sede.nome, 530, 3);
  drawCanvasTextLines(ctx, sedeNameLines, 380, 510 - Math.max(0, sedeNameLines.length - 1) * 10, 48);

  ctx.fillStyle = '#4a4a4a';
  ctx.font = '700 23px Montserrat, Arial, sans-serif';
  wrapCanvasText(ctx, sede.nomeCompleto, 380, 594, 530, 30, 2);

  fillRoundedRect(ctx, 112, 694, 414, 90, 22, 'rgba(255,255,255,0.92)');
  fillRoundedRect(ctx, 554, 694, 414, 90, 22, 'rgba(255,255,255,0.92)');
  fillRoundedRect(ctx, 144, 716, 52, 52, 26, '#ffe5ee');
  fillRoundedRect(ctx, 586, 716, 52, 52, 26, '#ffe5ee');
  strokeRoundedRect(ctx, 144, 716, 52, 52, 26, '#ff9abc', 2);
  strokeRoundedRect(ctx, 586, 716, 52, 52, 26, '#ff9abc', 2);

  drawLocationPinIcon(ctx, 170, 742, '#f2668b');
  drawAmbassadorIcon(ctx, 612, 742, '#f2668b');

  ctx.fillStyle = '#f2668b';
  ctx.font = '800 16px Montserrat, Arial, sans-serif';
  ctx.fillText('LOCAL', 228, 730);
  ctx.fillText(labels.ambassador.toUpperCase(), 670, 730);

  ctx.fillStyle = '#1a1a1a';
  ctx.font = '800 24px Montserrat, Arial, sans-serif';
  drawEllipsizedCanvasText(ctx, `${sede.cidade}, ${sede.estado}`, 228, 762, 262);
  drawEllipsizedCanvasText(ctx, sede.embaixadorNome, 670, 762, 262);

  fillRoundedRect(ctx, 112, 810, 856, 64, 26, 'rgba(118,0,169,0.64)');
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 23px Montserrat, Arial, sans-serif';
  ctx.fillText(labels.signup, 206, 849);
  ctx.strokeStyle = 'rgba(255,255,255,0.72)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(548, 828);
  ctx.lineTo(548, 856);
  ctx.stroke();
  drawExternalLinkIcon(ctx, 152, 827, 30, '#ffffff');
  drawGlobeIcon(ctx, 622, 842, 15, '#ffffff');
  ctx.font = '700 22px Montserrat, Arial, sans-serif';
  drawEllipsizedCanvasText(ctx, displayUrl, 666, 849, 260);
  ctx.restore();
}

function getSedeCardFilename(sede) {
  return `mfp-2026-${getSedeSlug(sede)}.png`;
}

function canvasToBlob(canvas) {
  return new Promise(resolve => canvas.toBlob(resolve, 'image/png', 0.95));
}

async function downloadCurrentSedeCard(event) {
  if (event) event.stopPropagation();
  const sede = getCurrentSedeShareCard();
  const canvas = document.getElementById('sede-share-card-canvas');
  if (!sede || !canvas) return;
  const blob = await canvasToBlob(canvas);
  if (!blob) return;
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = getSedeCardFilename(sede);
  link.click();
  URL.revokeObjectURL(url);
}

async function shareCurrentSedeCard(event) {
  if (event) event.stopPropagation();
  const sede = getCurrentSedeShareCard();
  const canvas = document.getElementById('sede-share-card-canvas');
  const feedback = document.getElementById('sede-share-card-feedback');
  const labels = getSedeCardLabels();
  if (!sede || !canvas) return;
  const blob = await canvasToBlob(canvas);
  if (!blob) return;
  if (typeof File === 'function') {
    const file = new File([blob], getSedeCardFilename(sede), { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: sede.nome, text: getSedeCardUrl(sede) });
      } catch (error) {
        if (error && error.name === 'AbortError') return;
        if (feedback) feedback.textContent = labels.shareUnavailable;
      }
      return;
    }
  }
  if (navigator.share) {
    try {
      await navigator.share({ title: sede.nome, text: getSedeCardUrl(sede), url: getSedeCardUrl(sede) });
    } catch (error) {
      if (error && error.name === 'AbortError') return;
      if (feedback) feedback.textContent = labels.shareUnavailable;
    }
  } else if (feedback) {
    feedback.textContent = labels.shareUnavailable;
  }
}

function copyCurrentSedeCardLink(event) {
  if (event) event.stopPropagation();
  const sede = getCurrentSedeShareCard();
  const feedback = document.getElementById('sede-share-card-feedback');
  if (!sede) return;
  copyTextToClipboard(getSedeCardUrl(sede)).then(() => {
    if (feedback) feedback.textContent = getSedeCardLabels().copied;
  });
}

function getSedePopup(sede, lang) {
  return `
    <div class="sede-popup">
      <strong>${escapeHTML(sede.nome)}</strong>
      ${getSedeStatusBadge(sede)}
      <div>${escapeHTML(sede.cidade)}, ${escapeHTML(sede.estado)}</div>
      <div>${escapeHTML(sede.nomeCompleto)}</div>
    </div>`;
}

function getSedeLogoUrls(sede) {
  const domain = sedeLogoDomains[sede.nome];
  const localLogo = `/logos/${slugifyLogoName(sede.nome)}.png`;
  if (!domain) return [localLogo];

  const encodedDomain = encodeURIComponent(domain);
  return [
    localLogo,
    `https://logo.clearbit.com/${encodedDomain}?size=256`,
    `https://www.google.com/s2/favicons?domain=${encodedDomain}&sz=256`
  ];
}

function slugifyLogoName(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function getSedeLogoHtml(sede) {
  const logoUrls = sede.logo ? [sede.logo] : getSedeLogoUrls(sede);
  if (!logoUrls.length) return `<span class="sede-logo-placeholder">${sede.emoji}</span>`;

  const fallbackUrls = logoUrls.slice(1).map(escapeHTML).join('|');
  const logoStyle = sede.logoBackground ? ` style="background:${escapeHTML(sede.logoBackground)};border-radius:12px;"` : '';
  return `<img src="${escapeHTML(logoUrls[0])}" data-fallback-srcs="${fallbackUrls}" alt="Logo ${escapeHTML(sede.nome)}" loading="lazy" decoding="async"${logoStyle} onload="if(this.naturalWidth && this.naturalWidth < 96){this.classList.add('is-low-res-logo');}" onerror="const srcs=this.dataset.fallbackSrcs?this.dataset.fallbackSrcs.split('|').filter(Boolean):[];if(srcs.length){this.src=srcs.shift();this.dataset.fallbackSrcs=srcs.join('|');}else{this.replaceWith(Object.assign(document.createElement('span'),{className:'sede-logo-placeholder',textContent:'${sede.emoji}'}));}">`;
}

function highlightSedeMatch(value) {
  const rawValue = String(value || '');
  const search = normalizeSearch(sedeFilters.busca);
  if (!search) return escapeHTML(rawValue);

  const normalizedChars = [];
  for (let i = 0; i < rawValue.length; i += 1) {
    const normalized = normalizeSearch(rawValue[i]);
    for (let j = 0; j < normalized.length; j += 1) {
      normalizedChars.push({ char: normalized[j], index: i });
    }
  }
  const normalizedValue = normalizedChars.map(item => item.char).join('');
  const start = normalizedValue.indexOf(search);
  if (start < 0) return escapeHTML(rawValue);

  const end = start + search.length - 1;
  const originalStart = normalizedChars[start].index;
  const originalEnd = normalizedChars[end].index + 1;
  return [
    escapeHTML(rawValue.slice(0, originalStart)),
    `<mark>${escapeHTML(rawValue.slice(originalStart, originalEnd))}</mark>`,
    escapeHTML(rawValue.slice(originalEnd))
  ].join('');
}

function renderSedeMapDetails(sede) {
  const details = document.getElementById('sede-map-details');
  if (!details || !sede) return;

  const lang = currentLang;
  const localLabel = lang === 'es' ? 'Embajadora(o)' : lang === 'en' ? 'Ambassador' : 'Embaixadora(o)';
  const groupLabel = sede.group === 'brasil'
    ? (lang === 'es' ? 'Sede en Brasil' : lang === 'en' ? 'Site in Brazil' : 'Sede no Brasil')
    : (lang === 'es' ? 'Sede fuera de Brasil' : lang === 'en' ? 'Site outside Brazil' : 'Sede fora do Brasil');
  const cardLabel = lang === 'es' ? 'Generar card' : lang === 'en' ? 'Generate card' : 'Gerar card';

  details.innerHTML = `
    <div class="sedes-map-eyebrow">${groupLabel}</div>
    ${getSedeStatusBadge(sede)}
    <h3 class="sedes-map-title">${escapeHTML(sede.nome)}</h3>
    <p class="sedes-map-text">
      <strong>${escapeHTML(sede.cidade)}, ${escapeHTML(sede.estado)}</strong><br>
      ${escapeHTML(sede.nomeCompleto)}
    </p>
    <div class="sedes-map-contact">
      <strong>${localLabel}: ${escapeHTML(sede.embaixadorNome)}</strong>
      <button type="button" class="btn-copy-contact" onclick="copySedeContact('${escapeHTML(sede.id)}', event)">${lang === 'es' ? 'Copiar contacto' : lang === 'en' ? 'Copy contact' : 'Copiar contato'}</button>
    </div>
    <div class="sede-actions-row">
      <button type="button" class="btn-sede-secondary" onclick="copySedeShareLink('${escapeHTML(sede.id)}', event)">${lang === 'es' ? 'Copiar enlace de la sede' : lang === 'en' ? 'Copy site link' : 'Copiar link da sede'}</button>
      <button type="button" class="btn-sede-secondary" onclick="openSedeShareCardModal('${escapeHTML(sede.id)}', event)">${cardLabel}</button>
    </div>
    <span class="sede-action-feedback" data-sede-feedback="${escapeHTML(sede.id)}"></span>
  `;
}

function updateSelectedSede(id) {
  selectedSedeId = id;
  document.querySelectorAll('.sede-card').forEach(card => {
    card.classList.toggle('is-selected', card.dataset.sedeId === id);
  });
}

function focusSedeOnMap(id) {
  const sede = getSedeById(id);
  const marker = sedesMarkers.get(id);
  if (!sede || !marker || !sedesMap) return;

  updateSelectedSede(id);
  renderSedeMapDetails(sede);
  sedesMap.setView(sede.coords, 8, { animate: true });
  marker.openPopup();
}

function initSedesMap() {
  const mapEl = document.getElementById('sedes-map');
  if (!mapEl || typeof L === 'undefined') return;

  const sedes = getFilteredSedes().filter(sede => Array.isArray(sede.coords));

  if (!sedesMap) {
    sedesMap = L.map(mapEl, {
      scrollWheelZoom: false,
      worldCopyJump: true
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap'
    }).addTo(sedesMap);
  }

  if (sedesMapLayer) {
    sedesMapLayer.clearLayers();
  } else {
    sedesMapLayer = L.layerGroup().addTo(sedesMap);
  }

  sedesMarkers.clear();
  if (!sedes.length) {
    sedesMap.setView([-14.2350, -51.9253], 3);
    const details = document.getElementById('sede-map-details');
    if (details) {
      details.innerHTML = `
        <div class="sedes-map-eyebrow">${currentLang === 'es' ? 'Sin resultados' : currentLang === 'en' ? 'No results' : 'Sem resultados'}</div>
        <h3 class="sedes-map-title">${currentLang === 'es' ? 'Ninguna sede encontrada' : currentLang === 'en' ? 'No sites found' : 'Nenhuma sede encontrada'}</h3>
        <p class="sedes-map-text">${currentLang === 'es' ? 'Ajusta los filtros para ver más sedes.' : currentLang === 'en' ? 'Adjust the filters to see more sites.' : 'Ajuste os filtros para ver mais sedes.'}</p>
      `;
    }
    setTimeout(() => sedesMap.invalidateSize(), 80);
    return;
  }

  sedes.forEach(sede => {
    const icon = L.divIcon({
      className: '',
      html: `<span class="sedes-map-pin ${sede.group}"></span>`,
      iconSize: [24, 24],
      iconAnchor: [12, 24],
      popupAnchor: [0, -24]
    });
    const marker = L.marker(sede.coords, { icon })
      .bindPopup(getSedePopup(sede, currentLang))
      .on('click', () => {
        updateSelectedSede(sede.id);
        renderSedeMapDetails(sede);
      });

    marker.addTo(sedesMapLayer);
    sedesMarkers.set(sede.id, marker);
  });

  const bounds = L.latLngBounds(sedes.map(sede => sede.coords));
  sedesMap.fitBounds(bounds, { padding: [28, 28] });
  setTimeout(() => sedesMap.invalidateSize(), 80);

  const initialSede = sedes.find(sede => sede.id === selectedSedeId) || sedes[0];
  updateSelectedSede(initialSede.id);
  renderSedeMapDetails(initialSede);
}

function renderSedeCard(sede, lang) {
  const localLabel = lang === 'es' ? 'Embajadora(o)' : lang === 'en' ? 'Ambassador' : 'Embaixadora(o)';
  const copyLabel = lang === 'es' ? 'Copiar contacto' : lang === 'en' ? 'Copy contact' : 'Copiar contato';
  const shareLabel = lang === 'es' ? 'Compartir sede' : lang === 'en' ? 'Share site' : 'Compartilhar sede';
  const cardLabel = lang === 'es' ? 'Generar card' : lang === 'en' ? 'Generate card' : 'Gerar card';
  const logoHtml = getSedeLogoHtml(sede);

  return `
    <div class="sede-card" data-sede-id="${sede.id}" role="button" tabindex="0" aria-label="Ver ${escapeHTML(sede.nome)} no mapa">
      ${getSedeStatusBadge(sede)}
      <div class="sede-logo-wrap">${logoHtml}</div>
      <div class="sede-nome">${highlightSedeMatch(sede.nome)}</div>
      <div class="sede-instituicao">${highlightSedeMatch(sede.nomeCompleto)}</div>
      <div class="sede-local">📍 ${highlightSedeMatch(sede.cidade)}, ${highlightSedeMatch(sede.estado)}</div>
      <div class="sede-embaixador">
        <strong>${localLabel}: ${highlightSedeMatch(sede.embaixadorNome)}</strong>
        <button type="button" class="btn-copy-contact" onclick="copySedeContact('${escapeHTML(sede.id)}', event)">${copyLabel}</button>
      </div>
      <div class="sede-actions-row">
        <button type="button" class="btn-sede-secondary" onclick="copySedeShareLink('${escapeHTML(sede.id)}', event)">${shareLabel}</button>
        <button type="button" class="btn-sede-secondary" onclick="openSedeShareCardModal('${escapeHTML(sede.id)}', event)">${cardLabel}</button>
      </div>
      <span class="sede-action-feedback" data-sede-feedback="${escapeHTML(sede.id)}"></span>
    </div>`;
}

function sortSedesAlphabetically(sedes) {
  return [...sedes].sort((a, b) => a.nome.localeCompare(b.nome, currentLang === 'es' ? 'es' : currentLang === 'en' ? 'en' : 'pt-BR', {
    sensitivity: 'base',
    numeric: true
  }));
}

function renderSedes() {
  const lang = currentLang;
  const gridBR = document.getElementById('grid-brasil');
  const gridEX = document.getElementById('grid-exterior');
  populateSedeFilters();
  renderSedeOverview();
  const filteredSedes = getFilteredSedes();
  const filteredBR = filteredSedes.filter(sede => sede.group === 'brasil');
  const filteredEX = filteredSedes.filter(sede => sede.group === 'exterior');
  renderSedeFilterCount(filteredSedes);

  if (filteredBR.length > 0) {
    gridBR.innerHTML = sortSedesAlphabetically(filteredBR)
      .map(s => renderSedeCard(s, lang))
      .join('');
  } else {
    gridBR.innerHTML = `<p class="sedes-empty">${lang === 'es' ? 'No hay sedes de Brasil para estos filtros.' : lang === 'en' ? 'There are no Brazilian sites for these filters.' : 'Não há sedes do Brasil para estes filtros.'}</p>`;
  }

  if (filteredEX.length > 0) {
    gridEX.innerHTML = sortSedesAlphabetically(filteredEX)
      .map(s => renderSedeCard(s, lang))
      .join('');
  } else {
    gridEX.innerHTML = `<p class="sedes-empty">${lang === 'es' ? 'No hay sedes fuera de Brasil para estos filtros.' : lang === 'en' ? 'There are no sites outside Brazil for these filters.' : 'Não há sedes fora do Brasil para estes filtros.'}</p>`;
  }

  // Animação de entrada
  document.querySelectorAll('.sede-card').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.4s ${i * 0.06}s ease, transform 0.4s ${i * 0.06}s ease`;
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 50);
  });

  document.querySelectorAll('.sede-card[data-sede-id]').forEach(card => {
    card.addEventListener('click', event => {
      if (event.target.closest('a, button')) return;
      focusSedeOnMap(card.dataset.sedeId);
    });
    card.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        focusSedeOnMap(card.dataset.sedeId);
      }
    });
  });

  initSedesMap();
  focusSedeFromUrl();
}

function focusSedeFromUrl() {
  if (sedeUrlFocusHandled) return;
  const params = new URLSearchParams(window.location.search);
  const sedeSlug = params.get('sede');
  if (!sedeSlug) return;
  const sede = getSedeBySlug(sedeSlug);
  if (!sede) return;
  sedeUrlFocusHandled = true;
  selectedSedeId = sede.id;
  setTimeout(() => focusSedeOnMap(sede.id), 120);
}

const placarByYear = { 2026: placarData2026, 2025: placarData2025 };
let placarYear = 2026;

function setPlacarYear(year) {
  if (!placarByYear[year]) return;
  placarYear = year;
  renderPlacar();
}

function renderPlacar() {
  const t = translations[currentLang] || translations.pt;
  const tag = document.getElementById('placar-tag');
  const desc = document.getElementById('placar-desc');
  if (tag) tag.innerHTML = t[`placar_tag_${placarYear}`];
  if (desc) desc.innerHTML = t[`placar_desc_${placarYear}`];
  document.querySelectorAll('.placar-year-btn').forEach(btn => {
    const active = Number(btn.dataset.year) === placarYear;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  const tbody = document.getElementById('placar-body');
  tbody.innerHTML = placarByYear[placarYear].map((p, i) => {
    const rank = i + 1;
    const medal = getMedal(rank);
    return `
      <tr>
        <td><span class="rank-badge ${rank <= 3 ? 'rank-' + rank : rank <= 6 ? 'rank-prata' : 'rank-bronze'}">${rank}</span></td>
        <td><span class="medal-badge ${medal.cls}">${medal.emoji} ${medal.label}</span></td>
        <td><strong>${p.nome}</strong></td>
        <td>${p.inst}</td>
        <td>${p.pais}</td>
      </tr>`;
  }).join('');
}

/* ─── MANUAL INTERNACIONAL ─── */
let manualLang = 'pt';

function getManualContent() {
  const content = window.manualContent || {};
  return content[manualLang] || content.pt || content.es || null;
}

function renderManualList(block, ordered = false) {
  const tag = ordered ? 'ol' : 'ul';
  const items = Array.isArray(block.items) ? block.items : [];
  return `
    <div class="manual-list-block">
      ${block.title ? `<h4>${escapeHTML(block.title)}</h4>` : ''}
      <${tag}>
        ${items.map(item => `<li>${escapeHTML(item)}</li>`).join('')}
      </${tag}>
    </div>`;
}

function renderManualBlock(block) {
  if (!block || !block.type) return '';

  if (block.type === 'subheading') {
    return `<h3 class="manual-subheading">${escapeHTML(block.text)}</h3>`;
  }

  if (block.type === 'p') {
    return `<p>${escapeHTML(block.text)}</p>`;
  }

  if (block.type === 'list') {
    return renderManualList(block);
  }

  if (block.type === 'steps') {
    return renderManualList(block, true);
  }

  if (block.type === 'note') {
    return `
      <aside class="manual-note">
        ${block.title ? `<strong>${escapeHTML(block.title)}</strong>` : ''}
        <p>${escapeHTML(block.text)}</p>
      </aside>`;
  }

  if (block.type === 'schedule') {
    const items = Array.isArray(block.items) ? block.items : [];
    return `
      <div class="manual-schedule">
        ${block.title ? `<h3 class="manual-subheading">${escapeHTML(block.title)}</h3>` : ''}
        ${items.map(item => `
          <div class="manual-schedule-row">
            <time>${escapeHTML(item.time)}</time>
            <span>${escapeHTML(item.text)}</span>
          </div>
        `).join('')}
      </div>`;
  }

  if (block.type === 'campus-maps') {
    return renderManualCampusMaps(block);
  }

  return '';
}

function renderManualCampusPoint(point, mode, selected = false) {
  const title = mode === 'general' ? point.label : `${point.id} - ${point.title}`;
  const label = mode === 'general'
    ? `<span>${escapeHTML(point.label)}</span>`
    : `<strong>${escapeHTML(point.id)}</strong><span>${escapeHTML(point.title)}</span>`;

  return `
    <button
      type="button"
      class="manual-campus-point ${mode === 'general' ? 'general-point' : 'event-point'}${selected ? ' selected' : ''}"
      style="--x:${Number(point.x) || 50}%;--y:${Number(point.y) || 50}%;"
      data-title="${escapeHTML(title)}"
      data-description="${escapeHTML(point.description)}"
      data-map-url="${escapeHTML(point.mapUrl)}"
      onclick="selectManualCampusPoint(this)">
      ${label}
    </button>`;
}

function renderManualCampusHotspot(point, mode, selected = false) {
  const title = mode === 'general' ? point.label : `${point.id} - ${point.title}`;
  const label = mode === 'event'
    ? `<strong>${escapeHTML(point.id)}</strong><span>${escapeHTML(point.title)}</span>`
    : `<span>${escapeHTML(title)}</span>`;

  return `
    <button
      type="button"
      class="manual-campus-hotspot ${mode === 'general' ? 'general-hotspot' : 'event-hotspot'}${selected ? ' selected' : ''}"
      style="--x:${Number(point.x) || 50}%;--y:${Number(point.y) || 50}%;"
      data-title="${escapeHTML(title)}"
      data-description="${escapeHTML(point.description)}"
      data-map-url="${escapeHTML(point.mapUrl)}"
      aria-label="${escapeHTML(title)}"
      onclick="selectManualCampusPoint(this)">
      ${label}
    </button>`;
}

function getManualCampusMapPoints(map, generalPoints, eventPoints) {
  return map.pointSource === 'event' ? eventPoints : generalPoints;
}

function renderManualCampusMaps(block) {
  const generalPoints = Array.isArray(block.generalPoints) ? block.generalPoints : [];
  const eventPoints = Array.isArray(block.eventPoints) ? block.eventPoints : [];
  const maps = Array.isArray(block.maps) && block.maps.length
    ? block.maps
    : [
      { id: 'general', label: block.tabs?.general || 'Mapa geral', pointSource: 'general' },
      { id: 'event', label: block.tabs?.event || 'Pontos do evento', pointSource: 'event', defaultActive: true }
    ];
  const activeMap = maps.find(map => map.defaultActive) || maps[0] || {};
  const selectedPoints = getManualCampusMapPoints(activeMap, generalPoints, eventPoints);
  const selectedPoint = selectedPoints[0] || eventPoints[0] || generalPoints[0] || {};

  return `
    <div class="manual-campus-maps" data-campus-maps>
      <div class="manual-campus-tabs" role="group" aria-label="Mapas do campus">
        ${maps.map(map => `
          <button type="button" class="manual-campus-tab${map === activeMap ? ' active' : ''}" data-map-tab="${escapeHTML(map.id)}" onclick="setManualCampusTab(this)">
            ${escapeHTML(map.label)}
          </button>
        `).join('')}
      </div>

      <div class="manual-campus-grid">
        <div class="manual-campus-frame">
          ${maps.map(map => {
            const mode = map.pointSource === 'event' ? 'event' : 'general';
            const points = getManualCampusMapPoints(map, generalPoints, eventPoints);
            const active = map === activeMap;
            return `
              <div class="manual-campus-canvas ${mode}-map${active ? ' active' : ''}" data-campus-panel="${escapeHTML(map.id)}">
                ${map.asset
                  ? `<img class="manual-campus-image" src="${escapeHTML(map.asset)}" alt="${escapeHTML(map.alt || map.label)}" loading="lazy" decoding="async">`
                  : '<div class="manual-campus-network" aria-hidden="true"></div>'}
                ${points.map((point, index) => map.asset
                  ? renderManualCampusHotspot(point, mode, active && index === 0)
                  : renderManualCampusPoint(point, mode, active && index === 0)).join('')}
              </div>`;
          }).join('')}
        </div>

        <aside class="manual-campus-detail" aria-live="polite">
          <div class="manual-campus-detail-label">${escapeHTML(block.detailTitle || 'Local selecionado')}</div>
          <h3 class="manual-campus-detail-title">${escapeHTML(selectedPoint.id ? `${selectedPoint.id} - ${selectedPoint.title}` : selectedPoint.label || '')}</h3>
          <p class="manual-campus-detail-text">${escapeHTML(selectedPoint.description || '')}</p>
          <a class="manual-campus-detail-link" href="${escapeHTML(selectedPoint.mapUrl || '#')}" target="_blank" rel="noopener">
            ${escapeHTML(block.openMapLabel || 'Abrir no Google Maps')}
          </a>
        </aside>
      </div>

      <div class="manual-campus-legend">
        ${eventPoints.map(point => `
          <button type="button" class="manual-campus-legend-item" data-point-id="${escapeHTML(point.id)}" onclick="selectManualCampusLegendPoint(this)">
            <span>${escapeHTML(point.id)}</span>
            <strong>${escapeHTML(point.title)}</strong>
          </button>
        `).join('')}
      </div>
    </div>`;
}

function selectManualCampusPoint(button) {
  const wrapper = button.closest('[data-campus-maps]');
  if (!wrapper) return;

  wrapper.querySelectorAll('.manual-campus-point, .manual-campus-hotspot').forEach(point => point.classList.remove('selected'));
  button.classList.add('selected');

  const title = button.dataset.title || '';
  const description = button.dataset.description || '';
  const mapUrl = button.dataset.mapUrl || '#';
  const titleEl = wrapper.querySelector('.manual-campus-detail-title');
  const textEl = wrapper.querySelector('.manual-campus-detail-text');
  const linkEl = wrapper.querySelector('.manual-campus-detail-link');
  if (titleEl) titleEl.textContent = title;
  if (textEl) textEl.textContent = description;
  if (linkEl) {
    linkEl.href = mapUrl;
    linkEl.toggleAttribute('hidden', !mapUrl || mapUrl === '#');
  }
}

function setManualCampusTab(button) {
  const wrapper = button.closest('[data-campus-maps]');
  if (!wrapper) return;

  const tab = button.dataset.mapTab;
  wrapper.querySelectorAll('.manual-campus-tab').forEach(item => item.classList.toggle('active', item === button));
  wrapper.querySelectorAll('.manual-campus-canvas').forEach(panel => {
    panel.classList.toggle('active', panel.dataset.campusPanel === tab);
  });

  const nextPoint = wrapper.querySelector(`.manual-campus-canvas[data-campus-panel="${tab}"] .manual-campus-point, .manual-campus-canvas[data-campus-panel="${tab}"] .manual-campus-hotspot`);
  if (nextPoint) selectManualCampusPoint(nextPoint);
}

function selectManualCampusLegendPoint(button) {
  const wrapper = button.closest('[data-campus-maps]');
  if (!wrapper) return;

  const eventTab = wrapper.querySelector('.manual-campus-tab[data-map-tab="event"]');
  if (eventTab) setManualCampusTab(eventTab);

  const point = wrapper.querySelector(`.manual-campus-canvas[data-campus-panel="event"] .manual-campus-point[data-title^="${button.dataset.pointId} -"], .manual-campus-canvas[data-campus-panel="event"] .manual-campus-hotspot[data-title^="${button.dataset.pointId} -"]`);
  if (point) selectManualCampusPoint(point);
}

function renderManual() {
  const content = getManualContent();
  const quickGrid = document.getElementById('manual-quick-grid');
  const tocList = document.getElementById('manual-toc-list');
  const contentEl = document.getElementById('manual-content');
  if (!content || !quickGrid || !tocList || !contentEl) return;

  document.querySelectorAll('.manual-lang-btn').forEach(button => {
    const active = button.dataset.manualLang === manualLang;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  quickGrid.innerHTML = content.quick.map((item, index) => `
    <article class="manual-quick-card">
      <span class="manual-quick-number">${String(index + 1).padStart(2, '0')}</span>
      <div>
        <h2>${escapeHTML(item.label)}</h2>
        <strong>${escapeHTML(item.value)}</strong>
        <p>${escapeHTML(item.text)}</p>
      </div>
    </article>
  `).join('');

  tocList.innerHTML = content.sections.map(section => `
    <a href="#manual-${escapeHTML(section.id)}">
      <span>${escapeHTML(section.eyebrow)}</span>
      ${escapeHTML(section.title)}
    </a>
  `).join('');

  contentEl.innerHTML = content.sections.map(section => `
    <article class="manual-section-card" id="manual-${escapeHTML(section.id)}">
      <div class="manual-section-card-top">
        <span class="manual-section-number">${escapeHTML(section.eyebrow)}</span>
        <div>
          <h2>${escapeHTML(section.title)}</h2>
          <p>${escapeHTML(section.summary)}</p>
        </div>
      </div>
      <div class="manual-section-body">
        ${section.blocks.map(renderManualBlock).join('')}
      </div>
    </article>
  `).join('');
}

function setManualLang(lang) {
  if (!window.manualContent || !window.manualContent[lang]) return;
  manualLang = lang;
  renderManual();
}

/* ─── SECTION NAVIGATION ─── */
const sectionRoutes = {
  home: '/',
  edicao: '/edicao-anterior',
  sedes: '/sedes',
  'segunda-fase': '/segunda-fase',
  manual: '/manual-internacional'
};

let segundaFaseCelebrationFired = false;

function triggerSegundaFaseCelebration() {
  if (segundaFaseCelebrationFired) return;
  segundaFaseCelebrationFired = true;
  const container = document.getElementById('segunda-fase-celebration');
  if (!container || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const medals = ['🥇', '🥈', '🥉', '💜', '🩷', '💗'];
  for (let i = 0; i < 40; i += 1) {
    const el = document.createElement('span');
    el.textContent = medals[Math.floor(Math.random() * medals.length)];
    el.style.setProperty('--medal-size', `${1 + Math.random() * 1.5}rem`);
    el.style.setProperty('--medal-duration', `${2.5 + Math.random() * 3}s`);
    el.style.setProperty('--medal-delay', `${Math.random() * 2}s`);
    el.style.setProperty('--medal-rotation', `${Math.random() * 720 - 360}deg`);
    el.style.left = `${Math.random() * 100}%`;
    container.appendChild(el);
    el.addEventListener('animationend', () => el.remove(), { once: true });
  }
}

function showSection(id, updateUrl = true) {
  const section = document.getElementById('section-' + id);
  if (!section) return;
  document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
  section.classList.add('active');
  if (updateUrl && sectionRoutes[id] && window.location.pathname !== sectionRoutes[id]) {
    history.pushState({ section: id }, '', sectionRoutes[id]);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (id === 'sedes') renderSedes();
  if (id === 'segunda-fase') triggerSegundaFaseCelebration();
  if (id === 'manual') renderManual();
}

function scrollToSection(sectionId) {
  setTimeout(() => {
  const element = document.getElementById(sectionId);
if (element) {
  element.scrollIntoView({
    behavior: 'smooth', // Isso cria o deslize suave
    block: 'start'      // Alinha o topo da seção com o topo da tela
  });
}
  }, 120);
}

/* ─── INTERNACIONALIZAÇÃO ─── */
const translations = {
  pt: {
    idioma: "Idioma:",
    nav_sobre: "Sobre",
    nav_primeira_fase: "Primeira Fase",
    nav_segunda_fase: "Segunda Fase",
    nav_manual: "Manual",
    nav_placar: "Edições Anteriores",
    hero_badge: "4ª Edição · América Latina",
    hero_title_pre: "Maratona",
    hero_title_accent: "Feminina de",
    hero_title_pos: "Programação",
    hero_sub: "Um espaço para mulheres e meninas da América Latina resolverem desafios e aprenderem juntas.",
    hero_cta1: "Ver primeira fase",
    hero_cta2: "Ver edições anteriores",
    hero_cta3: "Ver segunda fase",
    stat1: "Edição", stat2: "América Latina", stat3: "Categorias",

    partners_tag: "PARCEIROS E PATROCINADORES",
    partners_title: "Uma maratona construída em comunidade",
    partners_desc: "A MFP é realizada pela Sociedade Brasileira de Computação e apoiada pelo Instituto de Computação da Unicamp, com empresas que já fortaleceram essa história.",
    partners_ic_title: "Instituto de Computação da Unicamp",
    partners_ic_desc: "Casa da fase final e apoio acadêmico essencial para a MFP.",
    partners_sbc_title: "Sociedade Brasileira de Computação",
    partners_sbc_desc: "Realização nacional e conexão com a comunidade de programação competitiva.",
    sponsors_2026_title: "Patrocinadores MFP 2026",
    sponsors_2026_desc: "Empresas que estão apoiando a 4ª edição da maratona.",
    sponsors_title: "Patrocinadores anteriores",

    // O que é?
    sobre_titulo: "O que é a MFP?",
    sobre_p1: "A <strong>Maratona Feminina da Programação (MFP)</strong> é uma competição de programação voltada exclusivamente para mulheres e meninas de toda a América Latina — uma iniciativa para reduzir a desigualdade de gênero na tecnologia.",
    sobre_p2: "Participantes resolvem problemas algorítmicos em um ambiente acolhedor, colaborativo e inspirador — seja como <strong>treineiras</strong> (ensino médio e técnico) ou <strong>competidoras</strong> (graduação e pós).",
    sobre_p3: "A MFP já impactou centenas de meninas e mulheres, criando redes de apoio que vão muito além da competição.",
    pill1:"🇧🇷 Brasil", pill2:"🌎 América Latina", pill3:"Algoritmos", pill4:"Colaboração", pill5:"Comunidade",

    // Novas adições: Fases da MFP
    fases_titulo: "As fases da MFP 2026",
    fases_p1: "A Maratona Feminina de Programação é dividida em duas etapas estratégicas. A <strong>primeira fase ocorreu no dia 23/05/2026 de forma online</strong>, com um diferencial importante: diversas universidades em todo o país atuaram como sedes locais. Isso permitiu que as competidoras vivessem a experiência presencial na instituição mais próxima, fortalecendo a comunidade regional antes mesmo da final.",
    fases_p2: "A <strong>grande final será realizada nos dias 1 e 2 de agosto, presencialmente, no Instituto de Computação da Unicamp</strong>. As 130 competidoras classificadas terão a oportunidade de mergulhar em uma imersão tecnológica com dinâmicas exclusivas, networking e palestras de empresas patrocinadoras.",
    fases_p3: "<strong>Atenção:</strong> Como forma de incentivo à integração regional, metade das vagas da final será destinada especificamente às participantes que realizarem a primeira fase de forma presencial em uma sede local.",

    primeira_fase_tag: "MFP 2026",
    primeira_fase_titulo: "Primeira Fase",
    primeira_fase_desc: "A etapa inicial da MFP 2026 aconteceu online, com a possibilidade de participação presencial em sedes locais oficiais.",
    primeira_fase_p1: "A etapa inicial da MFP 2026 aconteceu online, com a possibilidade de participação presencial em sedes locais oficiais.",
    primeira_fase_p2: "A primeira fase foi realizada em 23/05/2026 e reuniu participantes de toda a América Latina em uma experiência gratuita, acolhedora e colaborativa.",
    primeira_fase_p3: "As sedes locais aproximaram a comunidade e ajudaram a fortalecer a experiência regional da MFP antes da próxima etapa.",
    primeira_fase_card1_titulo: "Data da prova",
    primeira_fase_card1_desc: "A primeira fase foi realizada em 23/05/2026.",
    primeira_fase_card2_titulo: "Formato",
    primeira_fase_card2_desc: "A prova é online, e participantes podem se reunir presencialmente em uma sede local.",
    primeira_fase_card3_titulo: "Sedes locais",
    primeira_fase_card3_desc: "As sedes aproximam a comunidade e ajudam a fortalecer a experiência regional da MFP.",
    primeira_fase_btn_instrucoes: "Instruções da prova",
    primeira_fase_btn_instrucoes_es: "Instruções da prova (Espanhol)",
    primeira_fase_btn_codeforces: "Tutorial Codeforces",
    primeira_fase_btn_codeforces_es: "Tutorial Codeforces (Espanhol)",
    primeira_fase_btn_sedes: "Ver sedes locais",
    segunda_fase_tag: "MFP 2026",
    segunda_fase_titulo: "Segunda fase",
    segunda_fase_desc: "Parabéns às candidatas classificadas para a segunda etapa da MFP 2026! Nesta página, você encontrará todas as informações e orientações para as próximas fases do processo seletivo.",
    segunda_fase_desc2: "A segunda fase acontecerá nos dias <strong>1 e 2 de agosto de 2026</strong>, no <strong>Instituto de Computação da Unicamp</strong>, reunindo participantes de diferentes regiões para mais uma etapa de aprendizado, desafios e integração.",
    segunda_fase_desc3: "Agradecemos a todas que participaram da primeira etapa e fizeram parte de mais uma edição da nossa comunidade. Para quem não avançou desta vez, esperamos reencontrá-las em futuras edições da MFP, que acontece anualmente. 💜",
    segunda_fase_prazo_titulo: "Confirmação encerrada",
    segunda_fase_prazo_desc: "O prazo para preencher o formulário de confirmação de interesse encerrou em 20/06/2026.",
    segunda_fase_classificadas_titulo: "Classificadas para a segunda fase",
    segunda_fase_classificadas_desc: "Confira o documento oficial com a relação de candidatas classificadas para a segunda fase da MFP 2026.",
    segunda_fase_classificadas_btn: "Ver lista de classificadas",
    segunda_fase_classificadas_segunda_chamada_btn: "Ver lista de classificadas da Segunda Chamada",
    segunda_fase_classificadas_estado_pais_btn: "Classificação por país/estado",
    segunda_fase_auxilios_titulo: "Política de auxílios",
    segunda_fase_auxilios_desc: "Leia o edital com as regras, critérios e orientações sobre a política de auxílios.",
    segunda_fase_auxilios_btn: "Ler edital de auxílios",
    segunda_fase_auxilios_btn_pt: "Política de auxílios (Português)",
    segunda_fase_auxilios_btn_es: "Política de apoyo (Espanhol)",
    segunda_fase_confirmacao_titulo: "Confirmação de interesse",
    segunda_fase_confirmacao_desc: "O formulário de confirmação de interesse ficou disponível até 20/06/2026. O prazo já encerrou.",
    segunda_fase_confirmacao_btn: "Formulário encerrado",
    manual_tag: "MFP 2026 · FINAL",
    manual_title: "Manual internacional",
    manual_desc: "Guia para participantes classificadas: chegada a Campinas, sobrevivência no Brasil e orientações da fase final.",
    manual_language_label: "Idioma do manual",
    manual_download_pt: "Baixar PDF em português",
    manual_download_es: "Baixar PDF em espanhol",
    manual_toc_title: "Neste manual",
    como_tag: "COMO FUNCIONA",
    como_titulo: "Acolhedor e Inspirador.",
    como_desc: "Veja o passo a passo para participar da maior maratona feminina de programação da América Latina.",
    step1_titulo:"Escolha sua categoria", step1_desc:"Treineira (ensino médio/técnico) ou Competidora (graduação/pós-graduação). Cada uma tem seu próprio espaço na competição.",
    step2_titulo:"Participe da comunidade", step2_desc:"A primeira fase reuniu participantes de toda a América Latina em uma experiência gratuita, acolhedora e colaborativa.",
    step3_titulo:"Programe e vença", step3_desc:"No dia da competição, resolva o maior número de problemas no menor tempo possível. Boa sorte!",
    btn_edital: "Ver Edital Completo",
    url_edital: "pt_edital.pdf", // O nome real do arquivo no servidor

    placar_tag_2026:"4ª EDIÇÃO · RESULTADOS", placar_tag_2025:"3ª EDIÇÃO · RESULTADOS", placar_titulo:"Placar Individual", placar_desc_2026:"Confira as medalhistas da 4ª edição da MFP (2026).", placar_desc_2025:"Confira as medalhistas da 3ª edição da MFP (2025).", placar_year_label:"Edição", contests_titulo:"Provas das edições anteriores", contests_desc:"Quer treinar? Todas as provas das edições anteriores da MFP estão disponíveis no grupo do Codeforces.", contests_btn:"Ver provas no Codeforces",
    th_pos:"#", th_medal:"Medalha", th_nome:"Nome", th_inst:"Instituição", th_pais:"País",
    placar_note:"* Dados da 3ª edição. Substitua pelos dados reais.",
    gal_tag:"GALERIA", gal_titulo:"Memórias das Edições Anteriores", gal_desc:"Momentos que ficaram gravados na história da Maratona Feminina da Programação.",
    img_placeholder:"Adicione uma imagem aqui", img_ph_destaque:"Foto destaque (maior)", img_ph_2:"Foto 2", img_ph_3:"Foto 3", img_ph_4:"Foto 4", img_ph_5:"Foto 5 (panorâmica)",
    footer_desc:"Maratona Feminina da Programação · Instituto de Computação — UNICAMP",
    footer_copy:"© 2026 MFP — Todos os direitos reservados.",

    sedes_tag: "SEDES LOCAIS 2026",
    sedes_titulo: "Sedes que receberam a 1ª fase",
    sedes_desc: "Diversas universidades em toda a América Latina foram sedes oficiais da primeira fase da MFP 2026.",
    sedes_banner_titulo: "As fotos da MFP 2026 já estão disponíveis!",
    sedes_banner_desc: "<span class=\"banner-line banner-celebration-kicker\">Corre para dar uma olhada.</span><span class=\"banner-line banner-closing\">E não se esqueça de marcar a gente 💜🦜</span>",
    sedes_banner_btn: "Ver fotos",
    sedes_brasil: "🇧🇷 Sedes no Brasil",
    sedes_exterior: "🌎 Sedes fora do Brasil",
    sedes_mapa_tag: "Mapa interativo",
    sedes_mapa_titulo: "Escolha uma sede no mapa",
    sedes_mapa_desc: "Clique em um pin para ver a instituição, localização e contato da embaixadora ou embaixador.",
    sedes_filtro_busca: "Buscar sede",
    sedes_filtro_busca_placeholder: "Nome, cidade, instituição ou embaixadora(o)",
    sedes_filtro_pais: "País",
    sedes_filtro_regiao: "Região",
    sedes_filtro_limpar: "Limpar filtros",
    sedes_guia_1_titulo: "Sedes registradas",
    sedes_guia_1_desc: "As instituições listadas participaram como sedes locais da primeira fase.",
    sedes_guia_2_titulo: "Consulte por região",
    sedes_guia_2_desc: "Use os filtros para localizar instituições por nome, cidade, país ou região.",
    sedes_guia_3_titulo: "Veja os contatos locais",
    sedes_guia_3_desc: "Cada card apresenta a instituição, localização e contato da pessoa embaixadora.",
    nav_sedes: "Sedes Locais",
  },
  es: {
    idioma: "Idioma:",
    nav_sobre: "Sobre",
    nav_primeira_fase: "Primera Fase",
    nav_segunda_fase: "Segunda Fase",
    nav_manual: "Manual",
    nav_placar: "Ediciones Anteriores",
    hero_badge: "4ª Edición · América Latina",
    hero_title_pre: "Maratón",
    hero_title_accent: "Femenina de",
    hero_title_pos: "Programación",
    hero_sub: "Un espacio para que mujeres y niñas de América Latina resuelvan desafíos y aprendan juntas.",
    hero_cta1: "Ver primera fase",
    hero_cta2: "Ver ediciones anteriores",
    hero_cta3: "Ver segunda fase",
    stat1: "Edición", stat2: "América Latina", stat3: "Categorías",

    partners_tag: "ALIADOS Y PATROCINADORES",
    partners_title: "Una maratón construida en comunidad",
    partners_desc: "La MFP es realizada por la Sociedad Brasileña de Computación y apoyada por el Instituto de Computación de Unicamp, junto con empresas que ya fortalecieron esta historia.",
    partners_ic_title: "Instituto de Computación de Unicamp",
    partners_ic_desc: "Sede de la fase final y apoyo académico esencial para la MFP.",
    partners_sbc_title: "Sociedad Brasileña de Computación",
    partners_sbc_desc: "Realización nacional y conexión con la comunidad de programación competitiva.",
    sponsors_2026_title: "Patrocinadores MFP 2026",
    sponsors_2026_desc: "Empresas que apoyan la 4ª edición de la maratón.",
    sponsors_title: "Patrocinadores anteriores",

    // O que é?
    sobre_titulo: "¿Qué es la MFP?",
    sobre_p1: "La <strong>Maratón Femenina de Programación (MFP)</strong> es una competición de programación dirigida exclusivamente a mujeres y niñas de toda América Latina — una iniciativa para reducir la brecha de género en tecnología.",
    sobre_p2: "Las participantes resuelven problemas algorítmicos en un ambiente acogedor, colaborativo e inspirador — ya sea como <strong>aprendices</strong> (secundaria/técnico) o <strong>competidoras</strong> (universitarias/posgrado).",
    sobre_p3: "La MFP ya ha impactado a cientos de chicas y mujeres, creando redes de apoyo que van mucho más allá de la competición.",
    pill1:"🇧🇷 Brasil", pill2:"🌎 América Latina", pill3:"Algoritmos", pill4:"Colaboración", pill5:"Comunidad",

    // Nuevas adiciones: Fases de la MFP
    fases_titulo: "Las fases de la MFP 2026",
    fases_p1: "La Maratón Femenina de Programación se divide en dos etapas estratégicas. La <strong>primera fase se realizó el 23/05/2026 de forma online</strong>, con un diferencial importante: diversas universidades de todo el país actuaron como sedes locales. Esto permitió que las competidoras vivieran la experiencia presencial en la institución más cercana, fortaleciendo la comunidad regional incluso antes de la final.",
    fases_p2: "La gran <strong>final se realizará los días 1 y 2 de agosto, de forma presencial, en el Instituto de Computación de la Unicamp</strong>. Las 130 competidoras clasificadas tendrán la oportunidad de sumergirse en una inmersión tecnológica con dinámicas exclusivas, networking y charlas de empresas patrocinadoras.",
    fases_p3: "<strong>Atención:</strong> Como forma de incentivo a la integración regional, la mitad de los cupos de la final se destinará específicamente a las participantes que realicen la primera fase de forma presencial en una sede local.",

    primeira_fase_tag: "MFP 2026",
    primeira_fase_titulo: "Primera fase",
    primeira_fase_desc: "La etapa inicial de MFP 2026 se realizó online, con la posibilidad de participar presencialmente en sedes locales oficiales.",
    primeira_fase_p1: "La etapa inicial de MFP 2026 se realizó online, con la posibilidad de participar presencialmente en sedes locales oficiales.",
    primeira_fase_p2: "La primera fase se realizó el 23/05/2026 y reunió a participantes de toda América Latina en una experiencia gratuita, acogedora y colaborativa.",
    primeira_fase_p3: "Las sedes locales acercaron a la comunidad y ayudaron a fortalecer la experiencia regional de MFP antes de la próxima etapa.",
    primeira_fase_card1_titulo: "Fecha de la prueba",
    primeira_fase_card1_desc: "La primera fase se realizó el 23/05/2026.",
    primeira_fase_card2_titulo: "Formato",
    primeira_fase_card2_desc: "La prueba es online, y las participantes pueden reunirse presencialmente en una sede local.",
    primeira_fase_card3_titulo: "Sedes locales",
    primeira_fase_card3_desc: "Las sedes acercan a la comunidad y ayudan a fortalecer la experiencia regional de MFP.",
    primeira_fase_btn_instrucoes: "Instrucciones de la prueba",
    primeira_fase_btn_instrucoes_es: "Instrucciones de la prueba (Español)",
    primeira_fase_btn_codeforces: "Tutorial Codeforces",
    primeira_fase_btn_codeforces_es: "Tutorial Codeforces (Español)",
    primeira_fase_btn_sedes: "Ver sedes locales",
    segunda_fase_tag: "MFP 2026",
    segunda_fase_titulo: "Segunda fase",
    segunda_fase_desc: "¡Felicitaciones a las candidatas clasificadas para la segunda etapa de MFP 2026! En esta página encontrarán toda la información y orientaciones para las próximas fases del proceso selectivo.",
    segunda_fase_desc2: "La segunda fase se realizará los días <strong>1 y 2 de agosto de 2026</strong>, en el <strong>Instituto de Computación de la Unicamp</strong>, reuniendo a participantes de diferentes regiones para una etapa más de aprendizaje, desafíos e integración.",
    segunda_fase_desc3: "Agradecemos a todas las que participaron en la primera etapa y fueron parte de una edición más de nuestra comunidad. Para quienes no avanzaron esta vez, esperamos reencontrarlas en futuras ediciones de MFP, que ocurre anualmente. 💜",
    segunda_fase_prazo_titulo: "Confirmación cerrada",
    segunda_fase_prazo_desc: "El plazo para completar el formulario de confirmación de interés cerró el 20/06/2026.",
    segunda_fase_classificadas_titulo: "Clasificadas para la segunda fase",
    segunda_fase_classificadas_desc: "Consulta el documento oficial con la relación de candidatas clasificadas para la segunda fase de MFP 2026.",
    segunda_fase_classificadas_btn: "Ver lista de clasificadas",
    segunda_fase_classificadas_segunda_chamada_btn: "Ver lista de clasificadas de la Segunda Convocatoria",
    segunda_fase_classificadas_estado_pais_btn: "Clasificación por país/estado",
    segunda_fase_auxilios_titulo: "Política de ayudas",
    segunda_fase_auxilios_desc: "Lee la convocatoria con las reglas, criterios y orientaciones sobre la política de ayudas.",
    segunda_fase_auxilios_btn: "Leer convocatoria de ayudas",
    segunda_fase_auxilios_btn_pt: "Política de auxílios (Portugués)",
    segunda_fase_auxilios_btn_es: "Política de apoyo (Español)",
    segunda_fase_confirmacao_titulo: "Confirmación de interés",
    segunda_fase_confirmacao_desc: "El formulario de confirmación de interés estuvo disponible hasta el 20/06/2026. El plazo ya cerró.",
    segunda_fase_confirmacao_btn: "Formulario cerrado",
    manual_tag: "MFP 2026 · FINAL",
    manual_title: "Manual internacional",
    manual_desc: "Guía para participantes clasificadas: llegada a Campinas, supervivencia en Brasil y orientaciones de la fase final.",
    manual_language_label: "Idioma del manual",
    manual_download_pt: "Descargar PDF en portugués",
    manual_download_es: "Descargar PDF en español",
    manual_toc_title: "En este manual",
    como_tag: "CÓMO FUNCIONA",
    como_titulo: "Acogedor y Inspirador.",
    como_desc: "Conoce el paso a paso para participar en la mayor maratón femenina de programación de América Latina.",
    step1_titulo:"Elige tu categoría", step1_desc:"Aprendiz (secundaria/técnico) o Competidora (universitaria/posgrado). Cada una tiene su propio espacio en la competición.",
    step2_titulo:"Participa en la comunidad", step2_desc:"La primera fase reunió a participantes de toda América Latina en una experiencia gratuita, acogedora y colaborativa.",
    step3_titulo:"Programa y gana", step3_desc:"El día de la competición, resuelve el mayor número de problemas en el menor tiempo posible. ¡Buena suerte!",
    btn_edital: "Ver Convocatoria Completa",
    url_edital: "es_edital.pdf", // O nome real do arquivo no servidor

    placar_tag_2026:"4ª EDICIÓN · RESULTADOS", placar_tag_2025:"3ª EDICIÓN · RESULTADOS", placar_titulo:"Tabla de Posiciones", placar_desc_2026:"Consulta las medallistas de la 4ª edición de la MFP (2026).", placar_desc_2025:"Consulta las medallistas de la 3ª edición de la MFP (2025).", placar_year_label:"Edición", contests_titulo:"Pruebas de ediciones anteriores", contests_desc:"¿Quieres entrenar? Todas las pruebas de las ediciones anteriores de la MFP están disponibles en el grupo de Codeforces.", contests_btn:"Ver pruebas en Codeforces",
    th_pos:"#", th_medal:"Medalla", th_nome:"Nombre", th_inst:"Institución", th_pais:"País",
    placar_note:"* Datos de la 3ª edición. Reemplaza con los datos reales.",
    gal_tag:"GALERÍA", gal_titulo:"Memorias de las Ediciones Anteriores", gal_desc:"Momentos que quedaron grabados en la historia de la Maratón Femenina de Programación.",
    img_placeholder:"Añade una imagen aquí", img_ph_destaque:"Foto destacada (grande)", img_ph_2:"Foto 2", img_ph_3:"Foto 3", img_ph_4:"Foto 4", img_ph_5:"Foto 5 (panorámica)",
    footer_desc:"Maratón Femenina de Programación · Instituto de Computación — UNICAMP",
    footer_copy:"© 2026 MFP — Todos los derechos reservados.",

    sedes_tag: "SEDES LOCALES 2026",
    sedes_titulo: "Sedes que recibieron la 1ª fase",
    sedes_desc: "Diversas universidades de toda América Latina fueron sedes oficiales de la primera fase de MFP 2026.",
    sedes_banner_titulo: "¡Las fotos de MFP 2026 ya están disponibles!",
    sedes_banner_desc: "<span class=\"banner-line banner-celebration-kicker\">Corre a echarles un vistazo.</span><span class=\"banner-line banner-closing\">Y no te olvides de etiquetarnos 💜🦜</span>",
    sedes_banner_btn: "Ver fotos",
    sedes_brasil: "🇧🇷 Sedes en Brasil",
    sedes_exterior: "🌎 Sedes fuera de Brasil",
    sedes_mapa_tag: "Mapa interactivo",
    sedes_mapa_titulo: "Elige una sede en el mapa",
    sedes_mapa_desc: "Haz clic en un pin para ver la institución, ubicación y contacto de la embajadora o embajador.",
    sedes_filtro_busca: "Buscar sede",
    sedes_filtro_busca_placeholder: "Nombre, ciudad, institución o embajadora(o)",
    sedes_filtro_pais: "País",
    sedes_filtro_regiao: "Región",
    sedes_filtro_limpar: "Limpiar filtros",
    sedes_guia_1_titulo: "Sedes registradas",
    sedes_guia_1_desc: "Las instituciones listadas participaron como sedes locales de la primera fase.",
    sedes_guia_2_titulo: "Consulta por región",
    sedes_guia_2_desc: "Usa los filtros para localizar instituciones por nombre, ciudad, país o región.",
    sedes_guia_3_titulo: "Consulta los contactos locales",
    sedes_guia_3_desc: "Cada tarjeta presenta la institución, ubicación y contacto de la persona embajadora.",
    nav_sedes: "Sedes Locales",
  },
  en: {
    idioma: "Language:",
    nav_sobre: "About",
    nav_primeira_fase: "First Phase",
    nav_segunda_fase: "Second Phase",
    nav_manual: "Manual",
    nav_placar: "Previous Editions",
    hero_badge: "4th Edition · Latin America",
    hero_title_pre: "Women's",
    hero_title_accent: "Programming",
    hero_title_pos: "Marathon",
    hero_sub: "A space for women and girls from Latin America to solve challenges and learn together.",
    hero_cta1: "View first phase",
    hero_cta2: "See previous editions",
    hero_cta3: "View second phase",
    stat1: "Edition", stat2: "Latin America", stat3: "Categories",

    partners_tag: "PARTNERS AND SPONSORS",
    partners_title: "A marathon built by community",
    partners_desc: "MFP is organized by the Brazilian Computer Society and supported by Unicamp's Institute of Computing, together with companies that have strengthened this story.",
    partners_ic_title: "Unicamp Institute of Computing",
    partners_ic_desc: "Home of the final phase and essential academic support for MFP.",
    partners_sbc_title: "Brazilian Computer Society",
    partners_sbc_desc: "National organization and connection with the competitive programming community.",
    sponsors_2026_title: "MFP 2026 sponsors",
    sponsors_2026_desc: "Companies supporting the 4th edition of the marathon.",
    sponsors_title: "Previous sponsors",

    sobre_titulo: "What is MFP?",
    sobre_p1: "The <strong>Women's Programming Marathon (MFP)</strong> is a programming contest exclusively for women and girls across Latin America — an initiative to reduce the gender gap in technology.",
    sobre_p2: "Participants solve algorithmic problems in a welcoming, collaborative and inspiring environment — either as <strong>trainees</strong> (high school/technical education) or <strong>competitors</strong> (undergraduate and graduate students).",
    sobre_p3: "MFP has already impacted hundreds of girls and women, creating support networks that go far beyond the contest.",
    pill1:"🇧🇷 Brazil", pill2:"🌎 Latin America", pill3:"Algorithms", pill4:"Collaboration", pill5:"Community",

    fases_titulo: "MFP 2026 phases",
    fases_p1: "The Women's Programming Marathon is divided into two strategic phases. The <strong>first phase took place on 05/23/2026 online</strong>, with an important difference: several universities acted as local sites. This allowed competitors to experience the event in person at the nearest institution, strengthening the regional community even before the final.",
    fases_p2: "The <strong>grand final will take place on August 1 and 2, in person, at Unicamp's Institute of Computing</strong>. The 130 qualified competitors will have the opportunity to dive into a technology immersion with exclusive activities, networking and talks from sponsor companies.",
    fases_p3: "<strong>Attention:</strong> As an incentive for regional integration, half of the final spots will be reserved specifically for participants who complete the first phase in person at a local site.",

    primeira_fase_tag: "MFP 2026",
    primeira_fase_titulo: "First phase",
    primeira_fase_desc: "The opening stage of MFP 2026 took place online, with the option to participate in person at official local sites.",
    primeira_fase_p1: "The opening stage of MFP 2026 took place online, with the option to participate in person at official local sites.",
    primeira_fase_p2: "The first phase took place on 05/23/2026 and brought together participants from across Latin America in a free, welcoming and collaborative experience.",
    primeira_fase_p3: "Local sites brought the community closer and helped strengthen MFP's regional experience before the next stage.",
    primeira_fase_card1_titulo: "Contest date",
    primeira_fase_card1_desc: "The first phase took place on 05/23/2026.",
    primeira_fase_card2_titulo: "Format",
    primeira_fase_card2_desc: "The contest is online, and participants may gather in person at a local site.",
    primeira_fase_card3_titulo: "Local sites",
    primeira_fase_card3_desc: "Local sites bring the community closer and help strengthen MFP's regional experience.",
    primeira_fase_btn_instrucoes: "Contest instructions",
    primeira_fase_btn_instrucoes_es: "Contest instructions (Spanish)",
    primeira_fase_btn_codeforces: "Codeforces tutorial",
    primeira_fase_btn_codeforces_es: "Codeforces tutorial (Spanish)",
    primeira_fase_btn_sedes: "View local sites",
    segunda_fase_tag: "MFP 2026",
    segunda_fase_titulo: "Second phase",
    segunda_fase_desc: "Congratulations to the candidates qualified for the second stage of MFP 2026! On this page you will find all the information and guidance for the next phases of the selection process.",
    segunda_fase_desc2: "The second phase will take place on <strong>August 1 and 2, 2026</strong>, at the <strong>Institute of Computing - Unicamp</strong>, bringing together participants from different regions for another stage of learning, challenges and integration.",
    segunda_fase_desc3: "We thank everyone who participated in the first stage and were part of yet another edition of our community. For those who did not advance this time, we hope to see you again in future editions of MFP, which takes place annually. 💜",
    segunda_fase_prazo_titulo: "Confirmation closed",
    segunda_fase_prazo_desc: "The deadline to complete the interest confirmation form ended on 20/06/2026.",
    segunda_fase_classificadas_titulo: "Qualified for the second phase",
    segunda_fase_classificadas_desc: "Check the official document with the list of candidates qualified for the second phase of MFP 2026.",
    segunda_fase_classificadas_btn: "View qualified list",
    segunda_fase_classificadas_segunda_chamada_btn: "View qualified list Second Call",
    segunda_fase_classificadas_estado_pais_btn: "Ranking by country/state",
    segunda_fase_auxilios_titulo: "Aid policy",
    segunda_fase_auxilios_desc: "Read the notice with the rules, criteria and guidance about the aid policy.",
    segunda_fase_auxilios_btn: "Read aid notice",
    segunda_fase_auxilios_btn_pt: "Aid policy (Portuguese)",
    segunda_fase_auxilios_btn_es: "Aid policy (Spanish)",
    segunda_fase_confirmacao_titulo: "Interest confirmation",
    segunda_fase_confirmacao_desc: "The interest confirmation form was available until 20/06/2026. The deadline has passed.",
    segunda_fase_confirmacao_btn: "Form closed",
    manual_tag: "MFP 2026 · FINAL",
    manual_title: "International manual",
    manual_desc: "Guide for qualified participants: arriving in Campinas, practical life in Brazil and final phase guidance.",
    manual_language_label: "Manual language",
    manual_download_pt: "Download PDF in Portuguese",
    manual_download_es: "Download PDF in Spanish",
    manual_toc_title: "In this manual",
    como_tag: "HOW IT WORKS",
    como_titulo: "Welcoming and Inspiring.",
    como_desc: "See the steps to join the largest women's programming marathon in Latin America.",
    step1_titulo:"Choose your category", step1_desc:"Trainee (high school/technical education) or Competitor (undergraduate/graduate). Each category has its own place in the contest.",
    step2_titulo:"Join the community", step2_desc:"The first phase brought together participants from across Latin America in a free, welcoming and collaborative experience.",
    step3_titulo:"Code and win", step3_desc:"On contest day, solve as many problems as possible in the shortest time. Good luck!",
    btn_edital: "See Full Rules",
    url_edital: "es_edital.pdf",

    placar_tag_2026:"4th EDITION · RESULTS", placar_tag_2025:"3rd EDITION · RESULTS", placar_titulo:"Individual Standings", placar_desc_2026:"See the medalists of the 4th MFP edition (2026).", placar_desc_2025:"See the medalists of the 3rd MFP edition (2025).", placar_year_label:"Edition", contests_titulo:"Past edition contests", contests_desc:"Want to practice? All contests from previous MFP editions are available in the Codeforces group.", contests_btn:"See contests on Codeforces",
    th_pos:"#", th_medal:"Medal", th_nome:"Name", th_inst:"Institution", th_pais:"Country",
    placar_note:"* 3rd edition data. Replace with real data.",
    gal_tag:"GALLERY", gal_titulo:"Memories from Previous Editions", gal_desc:"Moments that became part of the Women's Programming Marathon history.",
    img_placeholder:"Add an image here", img_ph_destaque:"Featured photo (larger)", img_ph_2:"Photo 2", img_ph_3:"Photo 3", img_ph_4:"Photo 4", img_ph_5:"Photo 5 (panoramic)",
    footer_desc:"Women's Programming Marathon · Institute of Computing — UNICAMP",
    footer_copy:"© 2026 MFP — All rights reserved.",

    sedes_tag: "LOCAL SITES 2026",
    sedes_titulo: "Sites that hosted the first phase",
    sedes_desc: "Several universities across Latin America were official sites for the first phase of MFP 2026.",
    sedes_banner_titulo: "MFP 2026 photos are now available!",
    sedes_banner_desc: "<span class=\"banner-line banner-celebration-kicker\">Go take a look.</span><span class=\"banner-line banner-closing\">And don't forget to tag us 💜🦜</span>",
    sedes_banner_btn: "View photos",
    sedes_brasil: "🇧🇷 Sites in Brazil",
    sedes_exterior: "🌎 Sites outside Brazil",
    sedes_mapa_tag: "Interactive map",
    sedes_mapa_titulo: "Choose a site on the map",
    sedes_mapa_desc: "Click a pin to see the institution, location and ambassador contact.",
    sedes_filtro_busca: "Search site",
    sedes_filtro_busca_placeholder: "Name, city, institution or ambassador",
    sedes_filtro_pais: "Country",
    sedes_filtro_regiao: "Region",
    sedes_filtro_limpar: "Clear filters",
    sedes_guia_1_titulo: "Registered sites",
    sedes_guia_1_desc: "The listed institutions participated as local sites in the first phase.",
    sedes_guia_2_titulo: "Browse by region",
    sedes_guia_2_desc: "Use the filters to find institutions by name, city, country or region.",
    sedes_guia_3_titulo: "View local contacts",
    sedes_guia_3_desc: "Each card presents the institution, location and ambassador contact.",
    nav_sedes: "Local Sites",
  }
};

let currentLang = 'pt';

function setLang(lang) {
  if (!translations[lang]) lang = 'pt';
  currentLang = lang;
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  const activeButton = document.querySelector(`.lang-btn[onclick="setLang('${lang}')"]`);
  if (activeButton) activeButton.classList.add('active');
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : 'en';

  const t = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.innerHTML = t[key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (t[key] !== undefined) el.placeholder = t[key];
  });

  document.querySelectorAll('[data-i18n-link]').forEach(el => {
    const chaveLink = el.getAttribute('data-i18n-link');
    const urlTraduzida = t[chaveLink];
    if (urlTraduzida) {
      el.href = urlTraduzida;
    }
  });

  localStorage.setItem('preferredLang', lang);

  renderPlacar();

  if (lang === 'pt' || lang === 'es') {
    manualLang = lang;
  }

  const sedesSection = document.getElementById('section-sedes');
  if (sedesSection && sedesSection.classList.contains('active')) {
    renderSedes();
  }

  const manualSection = document.getElementById('section-manual');
  if (manualSection && manualSection.classList.contains('active')) {
    renderManual();
  }
}

/* ─── ANIMATE ON SCROLL (lightweight) ─── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.step-card, .gallery-item, .primeira-fase-card, .segunda-fase-prazo, .manual-quick-card, .manual-section-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('pointermove', event => {
    const bounds = item.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    item.style.setProperty('--hover-x', `${x}%`);
    item.style.setProperty('--hover-y', `${y}%`);
  });
});

// Garante que os links e textos sejam carregados assim que abrir o site
window.addEventListener('DOMContentLoaded', () => {
  // Tenta pegar o idioma salvo, se não tiver, usa 'pt' como padrão
  const savedLang = localStorage.getItem('preferredLang') || 'pt';
  
  // Chama a função que você criou para aplicar a tradução e os links
  setLang(savedLang);
  const params = new URLSearchParams(window.location.search);
  const page = params.get('page');
  if (window.location.pathname === '/manual-internacional' || page === 'manual') {
    showSection('manual', false);
  } else if (window.location.pathname === '/segunda-fase' || page === 'segunda-fase') {
    showSection('segunda-fase', false);
  } else if (window.location.pathname === '/sedes' || params.has('sede')) {
    showSection('sedes', false);
  } else if (window.location.pathname === '/edicao-anterior') {
    showSection('edicao', false);
  }
  initCursorGlow();
  initCelebrationBannerConfetti();
  initPrimeiraFaseGallery();
  const sedeCardModal = document.getElementById('sede-card-modal');
  if (sedeCardModal) {
    sedeCardModal.addEventListener('click', event => {
      if (event.target === sedeCardModal) closeSedeShareCardModal();
    });
  }
});

window.addEventListener('popstate', () => {
  if (window.location.pathname === '/manual-internacional') {
    showSection('manual', false);
  } else if (window.location.pathname === '/segunda-fase') {
    showSection('segunda-fase', false);
  } else if (window.location.pathname === '/sedes') {
    showSection('sedes', false);
  } else if (window.location.pathname === '/edicao-anterior') {
    showSection('edicao', false);
  } else {
    showSection('home', false);
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeSedeShareCardModal();
  }
});
