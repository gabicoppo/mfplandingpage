/* ─── PLACAR DATA (substitua pelos dados reais) ─── */
const placarData = [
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
      embaixadorContato: "g167163@dac.unicamp.br",
      linkInscricao: "https://forms.gle/whzCpBMApkG7Cbah7"
    },
    {
      logo: "/logos/ifce-campus-crato.png", emoji: "🎓",
      nome: "IFCE - Campus Crato",
      nomeCompleto: "Instituto Federal de Educação, Ciência e Tecnologia do Ceará",
      cidade: "Crato", estado: "CE",
      embaixadorNome: "João Vilian de Moraes Lima Marinus",
      embaixadorContato: "joao.vilian@ifce.edu.br",
      linkInscricao: "https://forms.gle/cq2BmEo5zb3aiYKr6"
    },
    {
      logo: "", emoji: "🎓",
      nome: "Unioeste",
      nomeCompleto: "Universidade Estadual do Oeste do Paraná",
      cidade: "Foz do Iguaçu", estado: "PR",
      embaixadorNome: "Dyogo Romagna Bendo",
      embaixadorContato: "dyogoromagnabendo@gmail.com",
      linkInscricao: "https://forms.gle/b5pVx4N5PEp2afzD7"
    },
    {
      logo: "", emoji: "🎓",
      nome: "IFAM - Campus Parintins",
      nomeCompleto: "Instituto Federal de Educação, Ciência e Tecnologia do Amazonas - Campus Parintins",
      cidade: "Parintins", estado: "AM",
      embaixadorNome: "Matheus Henrique Vieira Ramos Nobre",
      embaixadorContato: "2023009163@ifam.edu.br",
      linkInscricao: "https://docs.google.com/forms/d/e/1FAIpQLSctNqBXLAlREOysDyvt74DmsaNL_qjsZHTEqEUQoR9p7If4kg/viewform"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFFS - Campus Chapecó/SC",
      nomeCompleto: "Universidade Federal da Fronteira Sul (UFFS) - Campus Chapecó/SC",
      cidade: "Chapecó", estado: "SC",
      embaixadorNome: "Andrei de Almeida Sampaio Braga",
      embaixadorContato: "andrei.braga@uffs.edu.br",
      linkInscricao: "https://forms.gle/omQa7cDy3mnWCo746"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFSM - Campus Camobi",
      nomeCompleto: "Universidade Federal de Santa Maria - Campus Camobi",
      cidade: "Santa Maria", estado: "RS",
      embaixadorNome: "Nathália de Almeida Zófoli",
      embaixadorContato: "nzofoli@inf.ufsm.br",
      linkInscricao: "https://forms.gle/tosFHUTbxUyYTXQt8"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFCG",
      nomeCompleto: "Universidade Federal de Campina Grande",
      cidade: "Campina Grande", estado: "PB",
      embaixadorNome: "Thais Denise Espinola Rocine de Almeida",
      embaixadorContato: "thais.almeidacc@gmail.com",
      linkInscricao: "https://forms.gle/rDw1QNUbai3dXchw6"
    },
    {
      logo: "", emoji: "🎓",
      nome: "IFRN - Campus Natal Central",
      nomeCompleto: "Instituto Federal de Educação, Ciência e Tecnologia do Rio Grande do Norte",
      cidade: "Natal", estado: "RN",
      embaixadorNome: "Luana Souza",
      embaixadorContato: "luana.t@escolar.ifrn.edu.br",
      linkInscricao: "https://forms.gle/fBruqxtgYCARtw3g8"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFPR - Campus Politécnico, Departamento de Informática",
      nomeCompleto: "Universidade Federal do Paraná - Campus Politécnico, Departamento de Informática",
      cidade: "Curitiba", estado: "PR",
      embaixadorNome: "Antonio da Ressurreição Filho",
      embaixadorContato: "arf24@inf.ufpr.br",
      linkInscricao: "https://docs.google.com/forms/d/1-EGn3ZK6mmD_kzmn3qRYK88zbExZltUbF0BHD_PpSRI/viewform?edit_requested=true"
    },
    {
      logo: "", emoji: "🎓",
      nome: "IMPA Tech",
      nomeCompleto: "Instituto de Matemática Pura e Aplicada e Tecnologia",
      cidade: "Rio de Janeiro", estado: "RJ",
      embaixadorNome: "Nara Bobko",
      embaixadorContato: "nara.bobko@impatech.edu.br",
      linkInscricao: "https://forms.gle/nF8EVBp6nNfNzasB9"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UEPB - Campus Patos",
      nomeCompleto: "Universidade Estadual da Paraíba - Campus Patos",
      cidade: "Patos", estado: "PB",
      embaixadorNome: "Rebeca Barbosa Lourenço",
      embaixadorContato: "rebeca.barbosa@servidor.uepb.edu.br",
      linkInscricao: "https://forms.gle/Lh6Vktyt9srM2ccg9"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFC - Campus Quixadá",
      nomeCompleto: "Universidade Federal do Ceará - Campus Quixadá",
      cidade: "Quixadá", estado: "CE",
      embaixadorNome: "Maria Viviane de Menezes",
      embaixadorContato: "vivianemenezes@ufc.br",
      linkInscricao: "https://forms.gle/aevE4iTc2rUKYzJk6"
    },
    {
      logo: "", emoji: "🎓",
      nome: "Inteli",
      nomeCompleto: "Instituto de Tecnologia e Liderança",
      cidade: "São Paulo", estado: "SP",
      embaixadorNome: "Crishna Irion",
      embaixadorContato: "crishna.irion@prof.inteli.edu.br",
      linkInscricao: "https://forms.gle/H2oHMWAfq5N1FNQ29"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFSC - Campus Trindade/CTC/INE",
      nomeCompleto: "Universidade Federal de Santa Catarina - Campus Trindade/Centro Tecnológico (CTC)/Departamento de Informática e Estatística (INE)",
      cidade: "Florianópolis", estado: "SC",
      embaixadorNome: "Maicon Rafael Zatelli",
      embaixadorContato: "maicon.zatelli@ufsc.br",
      linkInscricao: "https://forms.gle/rK9SyxeocK3mP1cGA"
    },
    {
      logo: "/logos/inf-ufg.png", emoji: "🎓",
      nome: "INF - UFG",
      nomeCompleto: "Instituto de Informática - Universidade Federal de Goiás",
      cidade: "Goiânia", estado: "GO",
      embaixadorNome: "Erika Morais Martins Coelho",
      embaixadorContato: "erika_coelho@ufg.br",
      linkInscricao: "https://forms.gle/4J23i2AYMkGsohLh7"
    },
    {
      logo: "", emoji: "🎓",
      nome: "IFS - Campus Propriá",
      nomeCompleto: "Instituto Federal de Sergipe",
      cidade: "Propriá ", estado: "SE",
      embaixadorNome: "Paola Beatriz Muniz Gois",
      embaixadorContato: "paolamarllet@gmail.com",
      linkInscricao: "https://docs.google.com/forms/d/e/1FAIpQLSdGinp-JkOllG8QK-juk76RA0stLAt_pniYyaTvOnITGoGzlw/viewform"
    },
    {
      logo: "", emoji: "🎓",
      nome: "Senai Cimatec",
      nomeCompleto: "Universidade Senai Cimatec",
      cidade: "Salvador", estado: "BA",
      embaixadorNome: "Sanval Ebert de Freitas Santos",
      embaixadorContato: "sanval.santos@fieb.org.br",
      linkInscricao: "https://forms.gle/E5ZFKj5CpyFd2xP38"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFAL - Campus A C Simões/IC",
      nomeCompleto: "Universidade Federal de Alagoas - Campus A C Simões/Instituto da Computação",
      cidade: "Maceió", estado: "AL",
      embaixadorNome: "Beatriz Rodrigues Cavalcante",
      embaixadorContato: "brc@ic.ufal.br",
      linkInscricao: "https://forms.gle/MgYi1aa2h3FGyK4h9"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFAC",
      nomeCompleto: "Universidade Federal do Acre",
      cidade: "Rio Branco", estado: "AC",
      embaixadorNome: "Manoel Limeira de Lima Júnior",
      embaixadorContato: "manoel.limeira@ufac.br",
      linkInscricao: "https://docs.google.com/forms/d/e/1FAIpQLSeASBQolJ7ksQGZPEi8Z90Xo5N62SsmCgBwkRA4LVJeWPlIvg/viewform"
    },
    {
      logo: "", emoji: "🎓",
      nome: "Unicamp - Campus Limeira",
      nomeCompleto: "Universidade Estadual de Campinas - Campus Limeira",
      cidade: "Limeira", estado: "SP",
      embaixadorNome: "Jordana Santos",
      embaixadorContato: "j249265@dac.unicamp.br",
      linkInscricao: "https://docs.google.com/forms/d/e/1FAIpQLSd0im_A3dspm8vO9RUBdWJoh4lrvgFmo01xNoLvERMcgRQ7Rg/viewform"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFMG - Campus Pampulha",
      nomeCompleto: "Universidade Federal de Minas Gerais",
      cidade: "Belo Horizonte", estado: "MG",
      embaixadorNome: "Guilherme de Castro Mendes Gomes",
      embaixadorContato: "gcm.gomes@dcc.ufmg.br",
      linkInscricao: "https://forms.gle/xYV4PmEi9krU239G8"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UnB - Sede FCTE",
      nomeCompleto: "Universidade de Brasília",
      cidade: "Brasília", estado: "DF",
      embaixadorNome: "Laryssa de Oliveira Ferreira",
      embaixadorContato: "contato.laryssaf@gmail.com",
      linkInscricao: "https://docs.google.com/forms/d/e/1FAIpQLSesFWJLcf84v68KQ4VESrnY0brZOhrnjxE6yXWkWgS6Ra0NKA/viewform?usp=dialog"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFPE - CIn",
      nomeCompleto: "Universidade Federal de Pernambuco - Centro de Informática",
      cidade: "Recife", estado: "PE",
      embaixadorNome: "Alany Vitória Borba de Siqueira",
      embaixadorContato: "avbs2@cin.ufpe.br",
      linkInscricao: "https://docs.google.com/forms/d/e/1FAIpQLScIHvztrSSpZLBWtPT1vyu-D3q-Clr37W6emjJ-XEJgTD-5gA/viewform"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFPB - Centro de Informática",
      nomeCompleto: "Universidade Federal da Paraíba - Campus I (Unidade de Mangabeira)",
      cidade: "João Pessoa", estado: "PB",
      embaixadorNome: "Ana Cecília Bezerra Mota",
      embaixadorContato: "anaceciliabezerra10@gmail.com",
      linkInscricao: "https://docs.google.com/forms/d/e/1FAIpQLSd473TL31CT2S-_57qAKcvXcxtjICy1AsFJffUCaPdnD0Yjvw/viewform?usp=dialog"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFC - Campus Crateús",
      nomeCompleto: "Universidade Federal do Ceará - Campus de Crateús",
      cidade: "Crateús", estado: "CE",
      embaixadorNome: "Rennan Ferreira Dantas",
      embaixadorContato: "rennan@crateus.ufc.br",
      linkInscricao: "https://forms.gle/Q4QeP3dqArzSTpmUA"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFMS - Cidade Universitária",
      nomeCompleto: "Universidade Federal de Mato Grosso do Sul",
      cidade: "Campo Grande", estado: "MS",
      embaixadorNome: "Letícia Batista Rocha",
      embaixadorContato: "batista.rocha@ufms.br",
      linkInscricao: "https://forms.gle/4g3WVigesFnaCrN89"
    },
    {
      logo: "", emoji: "🎓",
      nome: "IFPI - Campus Parnaíba",
      nomeCompleto: "Instituto Federal do Piauí - Campus Parnaíba",
      cidade: "Parnaíba", estado: "PI",
      embaixadorNome: "Maria Fernanda Rodrigues Costa",
      embaixadorContato: "mfernandarocosta@gmail.com",
      linkInscricao: "https://forms.gle/9mVfkhPYELCJGXHC8"
    },
    {
      logo: "/logos/ifpi-campus-parnaiba.png", emoji: "🎓",
      nome: "IFPI - Campus Angical",
      nomeCompleto: "Instituto Federal do Piauí - Campus Angical",
      cidade: "Angical do Piauí", estado: "PI",
      embaixadorNome: "Mike Christian de Sousa Araujo",
      embaixadorContato: "mike@ifpi.edu.br",
      linkInscricao: ""
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFS - DCOMP",
      nomeCompleto: "Departamento de Computação - Universidade Federal de Sergipe",
      cidade: "São Cristóvão", estado: "SE",
      embaixadorNome: "Mai Ly Vanessa Almeida Saucedo Faro",
      embaixadorContato: "maily@dcomp.ufs.br",
      linkInscricao: "http://bit.ly/4cBRe5y"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UNOESC - Joaçaba Campus II",
      nomeCompleto: "Universidade do Oeste de Santa Catarina - Campus Joaçaba",
      cidade: "Joaçaba", estado: "SC",
      embaixadorNome: "Kleyton Hoffmann",
      embaixadorContato: "kleyton.hoffmann@unoesc.edu.br",
      linkInscricao: "https://forms.gle/yQM1xMupATMu4D4S6"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UNIRIO",
      nomeCompleto: "Universidade Federal do Estado do Rio de Janeiro",
      cidade: "Rio de Janeiro", estado: "RJ",
      embaixadorNome: "Jefferson Elbert Simões",
      embaixadorContato: "eia@uniriotec.br",
      linkInscricao: "https://forms.gle/7mEAFXbJ2yssebLC9"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFC - Campus Russas",
      nomeCompleto: "Universidade Federal do Ceará - Campus Russas",
      cidade: "Russas", estado: "CE",
      embaixadorNome: "Valéria Maria da Silva Pinheiro",
      embaixadorContato: "valeria.pinheiro@ufc.br",
      linkInscricao: "https://forms.gle/4keVJtkRkWVvpPwa8"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFRN - Instituto Metrópole Digital",
      nomeCompleto: "Universidade Federal do Rio Grande do Norte - Instituto Metrópole Digital",
      cidade: "Natal", estado: "RN",
      embaixadorNome: "Ian Gabriel Silva Dias",
      embaixadorContato: "ianeigor12@gmail.com",
      linkInscricao: "https://docs.google.com/forms/d/e/1FAIpQLSeK7L7BfKsJZHBgp0ZqG6EeVi6otel6hXsLHY96cKQUI-EzKw/viewform?usp=dialog"
    },
    {
      logo: "", emoji: "🎓",
      nome: "IFBA - Campus Feira de Santana",
      nomeCompleto: "Instituto Federal da Bahia - Campus Feira de Santana",
      cidade: "Feira de Santana", estado: "BA",
      embaixadorNome: "Maria Alice Pimentel Costa de Oliveira",
      embaixadorContato: "mariaalicepco10@gmail.com",
      linkInscricao: "https://forms.gle/5juuidDYK89yAM6H7"
    },
    {
      logo: "", emoji: "🎓",
      nome: "Escola Politécnica de Pernambuco",
      nomeCompleto: "Universidade de Pernambuco - Escola Politécnica de Pernambuco",
      cidade: "Recife", estado: "PE",
      embaixadorNome: "Luis Carlos de Sousa Menezes",
      embaixadorContato: "lcsm@poli.br",
      linkInscricao: "https://docs.google.com/forms/d/e/1FAIpQLSeDwfi0NAvZWBWRFAUQUYQnIsIuvljPJUeTkS168FqEhwpHbA/viewform?usp=dialog"
    },
    {
      logo: "", emoji: "🎓",
      nome: "ITA",
      nomeCompleto: "Instituto Tecnológico da Aeronáutica",
      cidade: "São José dos Campos", estado: "SP",
      embaixadorNome: "Cauani Naiara França Carvalho de Araújo",
      embaixadorContato: "le9pontes@gmail.com",
      linkInscricao: ""
    },
    {
      logo: "", emoji: "🎓",
      nome: "ICMC - USP São Carlos",
      nomeCompleto: "Instituto de Ciências Matemáticas e de Computação - Universidade de São Paulo",
      cidade: "São Carlos", estado: "SP",
      embaixadorNome: "Dante Brito Lourenço",
      embaixadorContato: "danbrilou@gmail.com",
      linkInscricao: "https://forms.gle/roFCnr8jyiYfvAbP7"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFPI - Departamento de Computação",
      nomeCompleto: "Universidade Federal do Piauí - Campus Ministro Petrônio Portella",
      cidade: "Teresina", estado: "PI",
      embaixadorNome: "Rosianni de Oliveira Cruz Fortes",
      embaixadorContato: "rosiannicruz@ufpi.edu.br",
      linkInscricao: "https://forms.gle/u1QUutjyAfNKWDR97"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UFES - Campus São Mateus",
      nomeCompleto: "Universidade Federal do Espírito Santo - Campus São Mateus",
      cidade: "São Mateus", estado: "ES",
      embaixadorNome: "Ana Clara Sesana Moreira",
      embaixadorContato: "ana.s.moreira@edu.ufes.br",
      linkInscricao: "https://docs.google.com/forms/d/e/1FAIpQLSfzSlDlTrtZ50JOP1kDQlHOUCeZiorE1wj4N0TmoVfw1K1Gzw/viewform?usp=publish-editor"
    },
    {
      logo: "", emoji: "🎓",
      nome: "IFSul - Câmpus Passo Fundo",
      nomeCompleto: "Instituto Federal Sul-rio-grandense - Câmpus Passo Fundo",
      cidade: "Passo Fundo", estado: "RS",
      embaixadorNome: "Leonardo Deliyannis Constantin",
      embaixadorContato: "leonardoconstantin@ifsul.edu.br",
      linkInscricao: "https://docs.google.com/forms/d/e/1FAIpQLSc0ma88s_P14dOojFilY6uKAaJYMQRRzUZqXZJAWlps_0eHXg/viewform"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UNIPAMPA - Campus Alegrete",
      nomeCompleto: "Universidade Federal do Pampa - Campus Alegrete",
      cidade: "Alegrete", estado: "RS",
      embaixadorNome: "Mariana Rodrigues Padilha",
      embaixadorContato: "marianarp.aluno@unipampa.edu.br",
      linkInscricao: "https://forms.gle/RcigZKV86WeQkLyF8"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UEPA - Campus Parauapebas",
      nomeCompleto: "Universidade do Estado do Pará - Campus XXIII Parauapebas",
      cidade: "Parauapebas", estado: "PA",
      embaixadorNome: "Alan Cloves Silva Barreto",
      embaixadorContato: "alan.barreto@uepa.br",
      linkInscricao: ""
    },
    {
      logo: "/logos/escola-municipal-hermann-gneiner.png", emoji: "🎓",
      nome: "Escola Municipal Hermann Gneiner",
      nomeCompleto: "Escola Municipal Hermann Gneiner",
      cidade: "Caicó", estado: "RN",
      embaixadorNome: "Julia Andrade de Medeiros",
      embaixadorContato: "juliaandradedemedeiros2011@gmail.com",
      linkInscricao: ""
    },
    {
      logo: "", emoji: "🎓",
      nome: "IFCE - Campus Iguatu",
      nomeCompleto: "Instituto Federal de Educação, Ciência e Tecnologia do Ceará - Campus Iguatu",
      cidade: "Iguatu", estado: "CE",
      embaixadorNome: "Rogerio Lopes Vieira Cesar",
      embaixadorContato: "rogerio.cesar@ifce.edu.br",
      linkInscricao: ""
    },
    {
      logo: "/logos/fgv-rio.png", emoji: "🎓",
      nome: "FGV Rio",
      nomeCompleto: "Fundação Getúlio Vargas",
      cidade: "Rio de Janeiro", estado: "RJ",
      embaixadorNome: "Lucas Aguiar Pavanelli",
      embaixadorContato: "lucasapava@gmail.com",
      linkInscricao: ""
    },
    {
      logo: "/logos/icomp-ufam.png", emoji: "🎓",
      nome: "IComp - UFAM",
      nomeCompleto: "Instituto de Computação - Universidade Federal do Amazonas",
      cidade: "Manaus", estado: "AM",
      embaixadorNome: "Rosiane FR",
      embaixadorContato: "rosiane@icomp.ufam.edu.br",
      linkInscricao: "https://forms.gle/2efup4vZ8V2XXjy3A"
    },
    {
      logo: "/logos/inf-ufg.png", emoji: "🎓",
      nome: "UFG - Instituto de Gestão em Inovação",
      nomeCompleto: "Universidade Federal de Goiás - Instituto de Gestão em Inovação",
      cidade: "Cidade Ocidental", estado: "GO",
      embaixadorNome: "Lucas de Almeida Ribeiro",
      embaixadorContato: "lucas.de@ufg.br",
      linkInscricao: ""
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
      embaixadorContato: "eross@ucn.cl",
      linkInscricao: "https://docs.google.com/forms/d/e/1FAIpQLScctZM-jJx9EWOe2P7BNI6YNlRAjfhV--8t8VPCkUFztiH1lg/viewform"
    },
    {
      logo: "", emoji: "🎓",
      nome: "Instituto Balseiro",
      nomeCompleto: "Instituto Balseiro",
      cidade: "Bariloche", estado: "Argentina",
      embaixadorNome: "Michel Romero",
      embaixadorContato: "michel.romero@ib.edu.ar",
      linkInscricao: "https://forms.gle/ktfHSqnqHthvVzzF7"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UNAM",
      nomeCompleto: "Facultad de Ingeniería UNAM - Campus Ciudad Universitaria",
      cidade: "Ciudad de México", estado: "México",
      embaixadorNome: "Jorge Alberto Solano Gálvez",
      embaixadorContato: "jorge.solano@ingenieria.unam.edu",
      linkInscricao: "https://docs.google.com/forms/d/e/1FAIpQLSedHepsFrScpk2R8xATHbMIzGBAPchK1KeitOsP8jEaONDjWQ/viewform"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UPC",
      nomeCompleto: "Universidad Peruana de Ciencias Aplicadas - Campus Monterrico",
      cidade: "Lima", estado: "Perú",
      embaixadorNome: "Rodolfo Mercado Gonzales",
      embaixadorContato: "tcsirome@upc.edu.pe",
      linkInscricao: "https://docs.google.com/forms/d/e/1FAIpQLSda84-QGM4TtCf1ZJHvotKm2PYVKiCdVuiFLMkY-LE23-vBFQ/viewform"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UTEC",
      nomeCompleto: "Universidad de Ingeniería y Tecnología",
      cidade: "Lima", estado: "Perú",
      embaixadorNome: "Víctor Racsó Galván Oyola",
      embaixadorContato: "vgalvan@utec.edu.pe",
      linkInscricao: "https://opi.utec.edu.pe/inscripciones/MFP2026"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UCSP - Departamento de Computación",
      nomeCompleto: "Universidad Católica San Pablo - Departamento de Computación",
      cidade: "Arequipa", estado: "Perú",
      embaixadorNome: "Julissa Giuliana Villanueva Llerena",
      embaixadorContato: "jgvillanueva@ucsp.edu.pe",
      linkInscricao: "https://docs.google.com/forms/d/e/1FAIpQLScVGFJlyPFs8LoHvy1hFL5NARjoYVldZPQMQKLwHlBqvCISOw/viewform"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UNRC",
      nomeCompleto: "Universidad Nacional de Río Cuarto",
      cidade: "Río Cuarto", estado: "Argentina",
      embaixadorNome: "Francisco Bavera",
      embaixadorContato: "pancho@dc.exa.unrc.edu.ar",
      linkInscricao: "https://forms.gle/DM23boqRSzC3xTXc9"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UPEC",
      nomeCompleto: "Universidad Politécnica Estatal del Carchi",
      cidade: "Tulcán", estado: "Ecuador",
      embaixadorNome: "Geovanny Basantes",
      embaixadorContato: "ggeta13basantes@gmail.com",
      linkInscricao: ""
    },
    {
      logo: "", emoji: "🎓",
      nome: "UNLP - Facultad de Informática",
      nomeCompleto: "Facultad de Informática - Universidad Nacional de La Plata",
      cidade: "La Plata", estado: "Argentina",
      embaixadorNome: "Matías Miguel Fluxa",
      embaixadorContato: "mati.fluxa@icloud.com",
      linkInscricao: "https://docs.google.com/forms/d/1IgXSz_xNGFeq40VIZMYWihYzh-mllfgs5_C3X5xMRy0/edit?chromeless=1"
    },
    {
      logo: "", emoji: "🎓",
      nome: "TEC - Centro Académico de Alajuela",
      nomeCompleto: "Centro Académico de Alajuela - Instituto Tecnológico de Costa Rica",
      cidade: "Alajuela", estado: "Costa Rica",
      embaixadorNome: "Instituto Tecnológico de Costa Rica Centro Académico de Alajuela",
      embaixadorContato: "edramirez@itcr.ac.cr",
      linkInscricao: "https://forms.gle/2WW3YNmpC8odxZpH6"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UACh - Campus Miraflores",
      nomeCompleto: "Universidad Austral de Chile - Campus Miraflores",
      cidade: "Valdivia", estado: "Chile",
      embaixadorNome: "Benjamín Letelier Lazo",
      embaixadorContato: "vletelier@udec.cl",
      linkInscricao: "https://docs.google.com/forms/d/e/1FAIpQLSdef9jETiUoqXCbDU5yu7FtH7tRyJ7mMwDtJe_vIe0lkEcjxA/viewform?usp=dialog"
    },
    {
      logo: "", emoji: "🎓",
      nome: "PUCP",
      nomeCompleto: "Pontificia Universidad Católica del Perú",
      cidade: "Lima", estado: "Perú",
      embaixadorNome: "Aranthza Lineke Mendez Saavedra",
      embaixadorContato: "mendez.a@pucp.edu.pe",
      linkInscricao: "https://docs.google.com/forms/d/e/1FAIpQLSfpAzt4BepZfG3GW1ZgGMeZBJnNBnVcVclrtVwiBTB4F0dfsw/viewform?usp=publish-editor"
    },
    {
      logo: "", emoji: "🎓",
      nome: "Universidad de Chile - FCFM",
      nomeCompleto: "Universidad de Chile - Facultad de Ciencias Físicas y Matemáticas",
      cidade: "Santiago", estado: "Chile",
      embaixadorNome: "Dmitri Ramirez",
      embaixadorContato: "dmramire@dcc.uchile.cl",
      linkInscricao: "https://forms.gle/sxRMqcCeHCdHBHRf7"
    },
    {
      logo: "", emoji: "🎓",
      nome: "EPN",
      nomeCompleto: "Escuela Politécnica Nacional",
      cidade: "Quito", estado: "Ecuador",
      embaixadorNome: "Michael Javier Yánez Vela",
      embaixadorContato: "michael.yanez@epn.edu.ec",
      linkInscricao: "https://docs.google.com/forms/d/e/1FAIpQLSdHKLCJNhbzl8wdmkBJRsJkDMwXx4gSVtJS6dOPLRlk4mKHhg/viewform?usp=dialog"
    },
    {
      logo: "", emoji: "🎓",
      nome: "UNSA Arequipa",
      nomeCompleto: "Universidad Nacional San Agustín de Arequipa",
      cidade: "Arequipa", estado: "Perú",
      embaixadorNome: "Juan Manuel Soto Begazo",
      embaixadorContato: "jsotobe@unsa.edu.pe",
      linkInscricao: "https://forms.gle/Y4vHUpefSPgAdURW8"
    },
    {
      logo: "/logos/uaz-campus-siglo-xxi.svg", emoji: "🎓",
      nome: "UAZ - Campus Siglo XXI",
      nomeCompleto: "Universidad Autónoma de Zacatecas - Campus Siglo XXI, Unidad Académica de Ingeniería Eléctrica",
      cidade: "Zacatecas", estado: "México",
      embaixadorNome: "Roberto Solis Robles",
      embaixadorContato: "rsolis@uaz.edu.mx",
      linkInscricao: "https://forms.gle/pgbhTh16f3wCCMjq7"
    },
    {
      logo: "/logos/unc-famaf.png", emoji: "🎓",
      nome: "UNC - FaMAF",
      nomeCompleto: "Facultad de Matemática, Astronomía, Física y Computación",
      cidade: "Córdoba", estado: "Argentina",
      embaixadorNome: "Sofia Martinelli",
      embaixadorContato: "sofia.martinelli@mi.unc.edu.ar",
      linkInscricao: "https://docs.google.com/forms/d/e/1FAIpQLSf8BrglrkZqveU2n9djlFrY0DQ-LEF9s7Ic54_UUBqKyxoODg/viewform"
    },
    {
      logo: "/logos/umss-departamento-de-informatica-y-sistemas.png", emoji: "🎓",
      nome: "UMSS - Departamento de Informática y Sistemas",
      nomeCompleto: "Universidad Mayor de San Simón - Departamento de Informática y Sistemas",
      cidade: "Cochabamba", estado: "Bolivia",
      embaixadorNome: "Fabiola Vanessa Aliaga Salvatierra",
      embaixadorContato: "fabita.aliaga@gmail.com",
      logoBackground: "#151515",
      linkInscricao: ""
    },
    {
      logo: "/logos/uatf.png", emoji: "🎓",
      nome: "UATF",
      nomeCompleto: "Universidad Autónoma Tomás Frías",
      cidade: "Potosí", estado: "Bolivia",
      embaixadorNome: "Olimpiada Femenina Boliviana de Informática",
      embaixadorContato: "fabita.aliaga@gmail.com",
      linkInscricao: ""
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
let sedeFiltersReady = false;
let sedeUrlFocusHandled = false;
const sedeFilters = { busca: '', pais: 'all', regiao: 'all', comForm: false };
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
      sede.embaixadorContato
    ].join(' '));
    const matchesBusca = !search || searchable.includes(search);
    const matchesPais = sedeFilters.pais === 'all' || sede.pais === sedeFilters.pais;
    const matchesRegiao = sedeFilters.regiao === 'all' || sede.regiao === sedeFilters.regiao;
    const matchesForm = !sedeFilters.comForm || hasSedeForm(sede);
    return matchesBusca && matchesPais && matchesRegiao && matchesForm;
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
  const formInput = document.getElementById('filter-com-form');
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
  if (formInput) formInput.checked = sedeFilters.comForm;
  sedeFiltersReady = true;
}

function renderSedeOverview() {
  const overview = document.getElementById('sedes-overview');
  if (!overview) return;
  const sedes = getAllSedes();
  const brasil = sedes.filter(sede => sede.group === 'brasil').length;
  const exterior = sedes.length - brasil;
  const abertas = sedes.filter(hasSedeForm).length;

  const labels = currentLang === 'es'
    ? { total: 'sedes confirmadas', brasil: 'en Brasil', exterior: 'fuera de Brasil', abertas: 'con inscripción abierta' }
    : currentLang === 'en'
      ? { total: 'confirmed sites', brasil: 'in Brazil', exterior: 'outside Brazil', abertas: 'with open registration' }
      : { total: 'sedes confirmadas', brasil: 'no Brasil', exterior: 'fora do Brasil', abertas: 'com inscrição aberta' };

  overview.innerHTML = `
    <div><strong>${sedes.length}</strong><span>${labels.total}</span></div>
    <div><strong>${brasil}</strong><span>${labels.brasil}</span></div>
    <div><strong>${exterior}</strong><span>${labels.exterior}</span></div>
    <div><strong>${abertas}</strong><span>${labels.abertas}</span></div>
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
  const formInput = document.getElementById('filter-com-form');
  if (buscaInput) sedeFilters.busca = buscaInput.value;
  if (paisSelect) sedeFilters.pais = paisSelect.value;
  if (regiaoSelect) sedeFilters.regiao = regiaoSelect.value;
  if (formInput) sedeFilters.comForm = formInput.checked;
  selectedSedeId = null;
  renderSedes();
}

function resetSedeFilters() {
  sedeFilters.busca = '';
  sedeFilters.pais = 'all';
  sedeFilters.regiao = 'all';
  sedeFilters.comForm = false;
  selectedSedeId = null;
  renderSedes();
}

function hasSedeForm(sede) {
  return /^https?:\/\//i.test(String(sede.linkInscricao || '').trim());
}

function getSedeStatusMeta(sede) {
  const open = hasSedeForm(sede);
  if (currentLang === 'es') return open
    ? { label: 'Inscripción abierta', className: 'open' }
    : { label: 'Próximamente', className: 'soon' };
  if (currentLang === 'en') return open
    ? { label: 'Registration open', className: 'open' }
    : { label: 'Coming soon', className: 'soon' };
  return open
    ? { label: 'Inscrição aberta', className: 'open' }
    : { label: 'Em breve', className: 'soon' };
}

function getSedeStatusBadge(sede) {
  const status = getSedeStatusMeta(sede);
  return `<span class="sede-status-badge ${status.className}">${status.label}</span>`;
}

function getSedeSignupButton(sede, label, className = 'btn-sede') {
  if (hasSedeForm(sede)) {
    return `<a href="${escapeHTML(sede.linkInscricao)}" target="_blank" rel="noopener" class="${className}">${label}</a>`;
  }
  return `<button type="button" class="${className}" onclick="openSedeFormModal('${escapeHTML(sede.id)}')">${label}</button>`;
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
  copyTextToClipboard(sede.embaixadorContato).then(() => showSedeActionFeedback(sedeId, `${getCopyFeedback('contact')}: ${sede.embaixadorContato}`));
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

function openSedeFormModal(sedeId) {
  const modal = document.getElementById('sede-form-modal');
  if (!modal) return;
  const sede = getSedeById(sedeId);
  const text = document.getElementById('sede-form-modal-text');
  if (text && sede) {
    text.textContent = currentLang === 'es'
      ? `${sede.nome} aún no tiene formulario de inscripción. Pronto divulgaremos el enlace.`
      : currentLang === 'en'
        ? `${sede.nome} does not have a registration form yet. We will publish the link soon.`
        : `${sede.nome} ainda não tem formulário de inscrição. Em breve divulgaremos o link.`;
  }
  modal.classList.add('open');
}

function closeSedeFormModal() {
  const modal = document.getElementById('sede-form-modal');
  if (modal) modal.classList.remove('open');
}

function getSedePopup(sede, lang) {
  const btnLabel = lang === 'es' ? 'Inscribirse' : lang === 'en' ? 'Register' : 'Inscrever';
  return `
    <div class="sede-popup">
      <strong>${escapeHTML(sede.nome)}</strong>
      ${getSedeStatusBadge(sede)}
      <div>${escapeHTML(sede.cidade)}, ${escapeHTML(sede.estado)}</div>
      <div>${escapeHTML(sede.nomeCompleto)}</div>
      ${getSedeSignupButton(sede, btnLabel, '')}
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
  const btnLabel = lang === 'es' ? 'Inscribirse en esta sede' : lang === 'en' ? 'Register at this site' : 'Inscrever nesta sede';
  const groupLabel = sede.group === 'brasil'
    ? (lang === 'es' ? 'Sede en Brasil' : lang === 'en' ? 'Site in Brazil' : 'Sede no Brasil')
    : (lang === 'es' ? 'Sede fuera de Brasil' : lang === 'en' ? 'Site outside Brazil' : 'Sede fora do Brasil');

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
    </div>
    <span class="sede-action-feedback" data-sede-feedback="${escapeHTML(sede.id)}"></span>
    ${getSedeSignupButton(sede, btnLabel)}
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
  const t = translations[lang];
  const localLabel = lang === 'es' ? 'Embajadora(o)' : lang === 'en' ? 'Ambassador' : 'Embaixadora(o)';
  const btnLabel = lang === 'es' ? 'Inscribirse en esta sede' : lang === 'en' ? 'Register at this site' : 'Inscrever nesta sede';
  const copyLabel = lang === 'es' ? 'Copiar contacto' : lang === 'en' ? 'Copy contact' : 'Copiar contato';
  const shareLabel = lang === 'es' ? 'Compartir sede' : lang === 'en' ? 'Share site' : 'Compartilhar sede';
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
      </div>
      <span class="sede-action-feedback" data-sede-feedback="${escapeHTML(sede.id)}"></span>
      ${getSedeSignupButton(sede, btnLabel)}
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

function renderPlacar() {
  const tbody = document.getElementById('placar-body');
  tbody.innerHTML = placarData.map((p, i) => {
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
renderPlacar();

/* ─── SECTION NAVIGATION ─── */
function showSection(id) {
  document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
  document.getElementById('section-' + id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (id === 'sedes') renderSedes(); // ← adicione esta linha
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
    nav_inscricao: "Inscrição",
    nav_placar: "Edição Anterior",
    hero_badge: "4ª Edição · América Latina",
    hero_title_pre: "Maratona",
    hero_title_accent: "Feminina de",
    hero_title_pos: "Programação",
    hero_sub: "Um espaço para mulheres e meninas da América Latina resolverem desafios e aprenderem juntas.",
    hero_cta1: "Inscreva-se agora",
    hero_cta2: "Ver edição anterior",
    stat1: "Edição", stat2: "América Latina", stat3: "Categorias",

    partners_tag: "PARCEIROS E PATROCINADORES",
    partners_title: "Uma maratona construída em comunidade",
    partners_desc: "A MFP é realizada pela Sociedade Brasileira de Computação e apoiada pelo Instituto de Computação da Unicamp, com empresas que já fortaleceram essa história.",
    partners_ic_title: "Instituto de Computação da Unicamp",
    partners_ic_desc: "Casa da fase final e apoio acadêmico essencial para a MFP.",
    partners_sbc_title: "Sociedade Brasileira de Computação",
    partners_sbc_desc: "Realização nacional e conexão com a comunidade de programação competitiva.",
    sponsors_title: "Empresas que já patrocinaram a MFP",

    // O que é?
    sobre_titulo: "O que é a MFP?",
    sobre_p1: "A <strong>Maratona Feminina da Programação (MFP)</strong> é uma competição de programação voltada exclusivamente para mulheres e meninas de toda a América Latina — uma iniciativa para reduzir a desigualdade de gênero na tecnologia.",
    sobre_p2: "Participantes resolvem problemas algorítmicos em um ambiente acolhedor, colaborativo e inspirador — seja como <strong>treineiras</strong> (ensino médio e técnico) ou <strong>competidoras</strong> (graduação e pós).",
    sobre_p3: "A MFP já impactou centenas de meninas e mulheres, criando redes de apoio que vão muito além da competição.",
    pill1:"🇧🇷 Brasil", pill2:"🌎 América Latina", pill3:"Algoritmos", pill4:"Colaboração", pill5:"Comunidade",

    // Novas adições: Fases da MFP
    fases_titulo: "As fases da MFP 2026",
    fases_p1: "A Maratona Feminina de Programação é dividida em duas etapas estratégicas. A <strong>primeira fase ocorrerá no dia 23/05/2026 de forma online</strong>, mas com um diferencial importante: diversas universidades em todo o país atuarão como sedes locais. Isso permite que as competidoras vivam a experiência presencial na instituição mais próxima, fortalecendo a comunidade regional antes mesmo da final. Em breve, divulgaremos a lista completa de sedes confirmadas.",
    fases_p2: "A <strong>grande final será realizada nos dias 1 e 2 de agosto, presencialmente, no Instituto de Computação da Unicamp</strong>. As 130 competidoras classificadas terão a oportunidade de mergulhar em uma imersão tecnológica com dinâmicas exclusivas, networking e palestras de empresas patrocinadoras.",
    fases_p3: "<strong>Atenção:</strong> Como forma de incentivo à integração regional, metade das vagas da final será destinada especificamente às participantes que realizarem a primeira fase de forma presencial em uma sede local.",


    como_tag: "COMO FUNCIONA",
    como_titulo: "Acolhedor e Inspirador.",
    como_desc: "Veja o passo a passo para participar da maior maratona feminina de programação da América Latina.",
    step1_titulo:"Escolha sua categoria", step1_desc:"Treineira (ensino médio/técnico) ou Competidora (graduação/pós-graduação). Cada uma tem seu próprio espaço na competição.",
    step2_titulo:"Inscreva-se", step2_desc:"Preencha o formulário com seus dados. A inscrição é gratuita e aberta a participantes de toda a América Latina.",
    step3_titulo:"Programe e vença", step3_desc:"No dia da competição, resolva o maior número de problemas no menor tempo possível. Boa sorte!",
    insc_tag:"INSCRIÇÕES ABERTAS", insc_titulo:"Faça parte da 4ª edição!", insc_desc:"Escolha sua categoria e preencha o formulário de inscrição.",
    
    card_treineira_titulo:"Treineira", card_treineira_desc:"Para meninas que ainda não ingressaram na graduação. Ensino médio, técnico ou equivalente. Venha aprender e se inspirar!",
    card_treineira_btn:"Inscrever como Treineira",
    url_form_treineira: "https://forms.gle/Z8Pqm4fiYLVbmHAq7",

    btn_edital: "Ver Edital Completo",
    url_edital: "pt_edital.pdf", // O nome real do arquivo no servidor

    card_comp_titulo:"Competidora", card_comp_desc:"Para universitárias e pós-graduandas. Demonstre suas habilidades e compete com as melhores da América Latina!",
    card_comp_btn:"Inscrever como Competidora",
    url_form_competidoras: "https://forms.gle/TWb2ZfRkNrEPUcqD8",

    card_sedes_titulo: "Sedes Locais", card_sedes_desc:"Que tal realizar a primeira etapa presencialmente no seu campus? Torne sua faculdade uma sede oficial inscrevendo-se agora.",
    card_sedes_btn: "Inscrever Sede Local",
    url_form_sedes: "https://forms.gle/yqBhrRMnohgGLihx9", // link p forms
    card_comp_sedes_titulo: "Competidoras nas Sedes",
    card_comp_sedes_desc: "Vai fazer a 1ª fase presencialmente? Escolha a sede local mais próxima e garanta sua inscrição também na instituição.",
    card_comp_sedes_btn: "Inscrever em uma Sede",


    placar_tag:"3ª EDIÇÃO · RESULTADOS", placar_titulo:"Placar Individual", placar_desc:"Confira o desempenho das participantes na edição anterior da MFP.",
    th_pos:"#", th_medal:"Medalha", th_nome:"Nome", th_inst:"Instituição", th_pais:"País",
    placar_note:"* Dados da 3ª edição. Substitua pelos dados reais.",
    gal_tag:"GALERIA", gal_titulo:"Memórias da 3ª Edição", gal_desc:"Momentos que ficaram gravados na história da Maratona Feminina da Programação.",
    img_placeholder:"Adicione uma imagem aqui", img_ph_destaque:"Foto destaque (maior)", img_ph_2:"Foto 2", img_ph_3:"Foto 3", img_ph_4:"Foto 4", img_ph_5:"Foto 5 (panorâmica)",
    footer_desc:"Maratona Feminina da Programação · Instituto de Computação — UNICAMP",
    footer_copy:"© 2026 MFP — Todos os direitos reservados.",

    sedes_tag: "SEDES LOCAIS 2026",
    sedes_titulo: "Realize a 1ª fase perto de você!",
    sedes_desc: "Diversas universidades em toda a América Latina serão sedes oficiais da primeira fase da MFP 2026. Encontre a mais próxima de você!",
    sedes_banner_titulo: "🚨 As inscrições nas sedes locais já estão abertas!",
    sedes_banner_desc: "<span class=\"banner-line\">Quer participar presencialmente da 1ª fase? Então escolha a sede mais próxima de você e faça sua inscrição diretamente pelo link da instituição.</span><span class=\"banner-line banner-warning\">⚠️ Atenção: essa inscrição não substitui a da prova da MFP — você precisa garantir as duas!</span><span class=\"banner-line banner-closing\">Não deixe para depois e garanta sua participação agora mesmo!</span>",
    sedes_banner_btn: "Ver sedes e links",
    sedes_brasil: "🇧🇷 Sedes no Brasil",
    sedes_exterior: "🌎 Sedes fora do Brasil",
    sedes_em_breve: "Em breve! Novas sedes serão anunciadas.",
    sedes_mapa_tag: "Mapa interativo",
    sedes_mapa_titulo: "Escolha uma sede no mapa",
    sedes_mapa_desc: "Clique em um pin para ver a instituição, contato da embaixadora ou embaixador e link de inscrição.",
    sedes_filtro_busca: "Buscar sede",
    sedes_filtro_busca_placeholder: "Nome, cidade, instituição ou embaixadora(o)",
    sedes_filtro_pais: "País",
    sedes_filtro_regiao: "Região",
    sedes_filtro_com_form: "Somente com inscrição aberta",
    sedes_filtro_limpar: "Limpar filtros",
    sedes_guia_1_titulo: "Inscreva-se na prova da MFP",
    sedes_guia_1_desc: "A inscrição geral da MFP é obrigatória para todas as participantes.",
    sedes_guia_2_titulo: "Escolha uma sede local",
    sedes_guia_2_desc: "Use os filtros para encontrar a instituição mais próxima de você.",
    sedes_guia_3_titulo: "Faça a inscrição da sede",
    sedes_guia_3_desc: "Quando houver formulário aberto, preencha também o link da instituição.",
    sede_modal_titulo: "Essa sede ainda não tem formulário de inscrição!",
    sede_modal_desc: "Em breve o link será divulgado. Enquanto isso, acompanhe as atualizações da MFP.",
    sede_modal_btn: "Entendi",
    nav_sedes: "Sedes Locais",
  },
  es: {
    idioma: "Idioma:",
    nav_sobre: "Sobre",
    nav_inscricao: "Inscripción",
    nav_placar: "Edición Anterior",
    hero_badge: "4ª Edición · América Latina",
    hero_title_pre: "Maratón",
    hero_title_accent: "Femenina de",
    hero_title_pos: "Programación",
    hero_sub: "Un espacio para que mujeres y niñas de América Latina resuelvan desafíos y aprendan juntas.",
    hero_cta1: "Inscríbete ahora",
    hero_cta2: "Ver edición anterior",
    stat1: "Edición", stat2: "América Latina", stat3: "Categorías",

    partners_tag: "ALIADOS Y PATROCINADORES",
    partners_title: "Una maratón construida en comunidad",
    partners_desc: "La MFP es realizada por la Sociedad Brasileña de Computación y apoyada por el Instituto de Computación de Unicamp, junto con empresas que ya fortalecieron esta historia.",
    partners_ic_title: "Instituto de Computación de Unicamp",
    partners_ic_desc: "Sede de la fase final y apoyo académico esencial para la MFP.",
    partners_sbc_title: "Sociedad Brasileña de Computación",
    partners_sbc_desc: "Realización nacional y conexión con la comunidad de programación competitiva.",
    sponsors_title: "Empresas que ya patrocinaron la MFP",

    // O que é?
    sobre_titulo: "¿Qué es la MFP?",
    sobre_p1: "La <strong>Maratón Femenina de Programación (MFP)</strong> es una competición de programación dirigida exclusivamente a mujeres y niñas de toda América Latina — una iniciativa para reducir la brecha de género en tecnología.",
    sobre_p2: "Las participantes resuelven problemas algorítmicos en un ambiente acogedor, colaborativo e inspirador — ya sea como <strong>aprendices</strong> (secundaria/técnico) o <strong>competidoras</strong> (universitarias/posgrado).",
    sobre_p3: "La MFP ya ha impactado a cientos de chicas y mujeres, creando redes de apoyo que van mucho más allá de la competición.",
    pill1:"🇧🇷 Brasil", pill2:"🌎 América Latina", pill3:"Algoritmos", pill4:"Colaboración", pill5:"Comunidad",

    // Nuevas adiciones: Fases de la MFP
    fases_titulo: "Las fases de la MFP 2026",
    fases_p1: "La Maratón Femenina de Programación se divide en dos etapas estratégicas. La <strong>primera fase se llevará a cabo el 23/05/2026 de forma online</strong>, pero con un diferencial importante: diversas universidades de todo el país actuarán como sedes locales. Esto permite que las competidoras vivan la experiencia presencial en la institución más cercana, fortaleciendo la comunidad regional incluso antes de la final. Pronto publicaremos la lista completa de sedes confirmadas.",
    fases_p2: "La gran <strong>final se realizará los días 1 y 2 de agosto, de forma presencial, en el Instituto de Computación de la Unicamp</strong>. Las 130 competidoras clasificadas tendrán la oportunidad de sumergirse en una inmersión tecnológica con dinámicas exclusivas, networking y charlas de empresas patrocinadoras.",
    fases_p3: "<strong>Atención:</strong> Como forma de incentivo a la integración regional, la mitad de los cupos de la final se destinará específicamente a las participantes que realicen la primera fase de forma presencial en una sede local.",


    como_tag: "CÓMO FUNCIONA",
    como_titulo: "Acogedor y Inspirador.",
    como_desc: "Conoce el paso a paso para participar en la mayor maratón femenina de programación de América Latina.",
    step1_titulo:"Elige tu categoría", step1_desc:"Aprendiz (secundaria/técnico) o Competidora (universitaria/posgrado). Cada una tiene su propio espacio en la competición.",
    step2_titulo:"Inscríbete", step2_desc:"Completa el formulario con tus datos. La inscripción es gratuita y está abierta a participantes de toda América Latina.",
    step3_titulo:"Programa y gana", step3_desc:"El día de la competición, resuelve el mayor número de problemas en el menor tiempo posible. ¡Buena suerte!",
    insc_tag:"INSCRIPCIONES ABIERTAS", insc_titulo:"¡Sé parte de la 4ª edición!", insc_desc:"Elige tu categoría y completa el formulario de inscripción.",
    
    card_treineira_titulo:"Aprendiz", card_treineira_desc:"Para chicas que aún no han ingresado a la universidad. Secundaria, técnico o equivalente. ¡Ven a aprender e inspirarte!",
    card_treineira_btn:"Inscribirse como Aprendiz",
    url_form_treineira: "https://forms.gle/YPfAt5tRoWhhdEiv8",

    btn_edital: "Ver Convocatoria Completa",
    url_edital: "es_edital.pdf", // O nome real do arquivo no servidor

    card_comp_titulo:"Competidora", card_comp_desc:"Para universitarias y estudiantes de posgrado. ¡Demuestra tus habilidades y compite con las mejores de América Latina!",
    card_comp_btn:"Inscribirse como Competidora",
    url_form_competidoras: "https://forms.gle/eoQqo1TnztUkMX6b6",

    card_sedes_titulo: "Sedes Locales", card_sedes_desc:"¿Le interessaría realizar la primera fase de forma presencial en su universidad? Inscriba su sede local aquí.",
    card_sedes_btn: "Inscreba su Sede Locale",
    url_form_sedes: "https://forms.gle/f4Ba4udcntEp7Dav8", // link p forms
    card_comp_sedes_titulo: "Competidoras en Sedes",
    card_comp_sedes_desc: "¿Harás la 1ª fase presencialmente? Elige la sede local más cercana y garantiza también tu inscripción en la institución.",
    card_comp_sedes_btn: "Inscribirse en una Sede",

    placar_tag:"3ª EDICIÓN · RESULTADOS", placar_titulo:"Tabla de Posiciones", placar_desc:"Consulta el desempeño de las participantes en la edición anterior de la MFP.",
    th_pos:"#", th_medal:"Medalla", th_nome:"Nombre", th_inst:"Institución", th_pais:"País",
    placar_note:"* Datos de la 3ª edición. Reemplaza con los datos reales.",
    gal_tag:"GALERÍA", gal_titulo:"Memorias de la 3ª Edición", gal_desc:"Momentos que quedaron grabados en la historia de la Maratón Femenina de Programación.",
    img_placeholder:"Añade una imagen aquí", img_ph_destaque:"Foto destacada (grande)", img_ph_2:"Foto 2", img_ph_3:"Foto 3", img_ph_4:"Foto 4", img_ph_5:"Foto 5 (panorámica)",
    footer_desc:"Maratón Femenina de Programación · Instituto de Computación — UNICAMP",
    footer_copy:"© 2026 MFP — Todos los derechos reservados.",

    sedes_tag: "SEDES LOCALES 2026",
    sedes_titulo: "¡Realiza la 1ª fase cerca de ti!",
    sedes_desc: "Diversas universidades de toda América Latina serán sedes oficiales de la primera fase de la MFP 2026. ¡Encuentra la más cercana a ti!",
    sedes_banner_titulo: "🚨 ¡Las inscripciones en sedes locales ya están abiertas!",
    sedes_banner_desc: "<span class=\"banner-line\">¿Quieres participar presencialmente en la 1ª fase? Entonces elige la sede más cercana y realiza tu inscripción directamente en el enlace de la institución.</span><span class=\"banner-line banner-warning\">⚠️ Atención: esta inscripción no sustituye la de la prueba de la MFP; ¡debes garantizar ambas!</span><span class=\"banner-line banner-closing\">¡No lo dejes para después y asegura tu participación ahora mismo!</span>",
    sedes_banner_btn: "Ver sedes y enlaces",
    sedes_brasil: "🇧🇷 Sedes en Brasil",
    sedes_exterior: "🌎 Sedes fuera de Brasil",
    sedes_em_breve: "¡Próximamente! Se anunciarán más sedes.",
    sedes_mapa_tag: "Mapa interactivo",
    sedes_mapa_titulo: "Elige una sede en el mapa",
    sedes_mapa_desc: "Haz clic en un pin para ver la institución, contacto de la embajadora o embajador y enlace de inscripción.",
    sedes_filtro_busca: "Buscar sede",
    sedes_filtro_busca_placeholder: "Nombre, ciudad, institución o embajadora(o)",
    sedes_filtro_pais: "País",
    sedes_filtro_regiao: "Región",
    sedes_filtro_com_form: "Solo con inscripción abierta",
    sedes_filtro_limpar: "Limpiar filtros",
    sedes_guia_1_titulo: "Inscríbete en la prueba de la MFP",
    sedes_guia_1_desc: "La inscripción general de la MFP es obligatoria para todas las participantes.",
    sedes_guia_2_titulo: "Elige una sede local",
    sedes_guia_2_desc: "Usa los filtros para encontrar la institución más cercana a ti.",
    sedes_guia_3_titulo: "Inscríbete en la sede",
    sedes_guia_3_desc: "Cuando haya formulario abierto, completa también el enlace de la institución.",
    sede_modal_titulo: "¡Esta sede aún no tiene formulario de inscripción!",
    sede_modal_desc: "Pronto se publicará el enlace. Mientras tanto, sigue las actualizaciones de la MFP.",
    sede_modal_btn: "Entendido",
    nav_sedes: "Sedes Locales",
  },
  en: {
    idioma: "Language:",
    nav_sobre: "About",
    nav_inscricao: "Registration",
    nav_placar: "Previous Edition",
    hero_badge: "4th Edition · Latin America",
    hero_title_pre: "Women's",
    hero_title_accent: "Programming",
    hero_title_pos: "Marathon",
    hero_sub: "A space for women and girls from Latin America to solve challenges and learn together.",
    hero_cta1: "Register now",
    hero_cta2: "See previous edition",
    stat1: "Edition", stat2: "Latin America", stat3: "Categories",

    partners_tag: "PARTNERS AND SPONSORS",
    partners_title: "A marathon built by community",
    partners_desc: "MFP is organized by the Brazilian Computer Society and supported by Unicamp's Institute of Computing, together with companies that have strengthened this story.",
    partners_ic_title: "Unicamp Institute of Computing",
    partners_ic_desc: "Home of the final phase and essential academic support for MFP.",
    partners_sbc_title: "Brazilian Computer Society",
    partners_sbc_desc: "National organization and connection with the competitive programming community.",
    sponsors_title: "Companies that have sponsored MFP",

    sobre_titulo: "What is MFP?",
    sobre_p1: "The <strong>Women's Programming Marathon (MFP)</strong> is a programming contest exclusively for women and girls across Latin America — an initiative to reduce the gender gap in technology.",
    sobre_p2: "Participants solve algorithmic problems in a welcoming, collaborative and inspiring environment — either as <strong>trainees</strong> (high school/technical education) or <strong>competitors</strong> (undergraduate and graduate students).",
    sobre_p3: "MFP has already impacted hundreds of girls and women, creating support networks that go far beyond the contest.",
    pill1:"🇧🇷 Brazil", pill2:"🌎 Latin America", pill3:"Algorithms", pill4:"Collaboration", pill5:"Community",

    fases_titulo: "MFP 2026 phases",
    fases_p1: "The Women's Programming Marathon is divided into two strategic phases. The <strong>first phase will take place on 05/23/2026 online</strong>, with an important difference: several universities will act as local sites. This allows competitors to experience the event in person at the nearest institution, strengthening the regional community even before the final. We will soon publish the full list of confirmed sites.",
    fases_p2: "The <strong>grand final will take place on August 1 and 2, in person, at Unicamp's Institute of Computing</strong>. The 130 qualified competitors will have the opportunity to dive into a technology immersion with exclusive activities, networking and talks from sponsor companies.",
    fases_p3: "<strong>Attention:</strong> As an incentive for regional integration, half of the final spots will be reserved specifically for participants who complete the first phase in person at a local site.",

    como_tag: "HOW IT WORKS",
    como_titulo: "Welcoming and Inspiring.",
    como_desc: "See the steps to join the largest women's programming marathon in Latin America.",
    step1_titulo:"Choose your category", step1_desc:"Trainee (high school/technical education) or Competitor (undergraduate/graduate). Each category has its own place in the contest.",
    step2_titulo:"Register", step2_desc:"Fill out the form with your information. Registration is free and open to participants from all Latin America.",
    step3_titulo:"Code and win", step3_desc:"On contest day, solve as many problems as possible in the shortest time. Good luck!",
    insc_tag:"REGISTRATION OPEN", insc_titulo:"Join the 4th edition!", insc_desc:"Choose your category and fill out the registration form.",
    
    card_treineira_titulo:"Trainee", card_treineira_desc:"For girls who have not yet started undergraduate studies. High school, technical education or equivalent. Come learn and get inspired!",
    card_treineira_btn:"Register as Trainee",
    url_form_treineira: "https://forms.gle/YPfAt5tRoWhhdEiv8",

    btn_edital: "See Full Rules",
    url_edital: "es_edital.pdf",

    card_comp_titulo:"Competitor", card_comp_desc:"For undergraduate and graduate students. Show your skills and compete with the best in Latin America!",
    card_comp_btn:"Register as Competitor",
    url_form_competidoras: "https://forms.gle/eoQqo1TnztUkMX6b6",

    card_sedes_titulo: "Local Sites", card_sedes_desc:"Would your university like to host the first phase in person? Register your local site here.",
    card_sedes_btn: "Register Local Site",
    url_form_sedes: "https://forms.gle/f4Ba4udcntEp7Dav8",
    card_comp_sedes_titulo: "Competitors at Local Sites",
    card_comp_sedes_desc: "Will you take the 1st phase in person? Choose the nearest local site and also secure your registration with that institution.",
    card_comp_sedes_btn: "Register at a Site",

    placar_tag:"3rd EDITION · RESULTS", placar_titulo:"Individual Standings", placar_desc:"Check participants' performance in the previous MFP edition.",
    th_pos:"#", th_medal:"Medal", th_nome:"Name", th_inst:"Institution", th_pais:"Country",
    placar_note:"* 3rd edition data. Replace with real data.",
    gal_tag:"GALLERY", gal_titulo:"Memories from the 3rd Edition", gal_desc:"Moments that became part of the Women's Programming Marathon history.",
    img_placeholder:"Add an image here", img_ph_destaque:"Featured photo (larger)", img_ph_2:"Photo 2", img_ph_3:"Photo 3", img_ph_4:"Photo 4", img_ph_5:"Photo 5 (panoramic)",
    footer_desc:"Women's Programming Marathon · Institute of Computing — UNICAMP",
    footer_copy:"© 2026 MFP — All rights reserved.",

    sedes_tag: "LOCAL SITES 2026",
    sedes_titulo: "Take the 1st phase near you!",
    sedes_desc: "Several universities across Latin America will be official sites for the first phase of MFP 2026. Find the closest one to you!",
    sedes_banner_titulo: "🚨 Local site registrations are now open!",
    sedes_banner_desc: "<span class=\"banner-line\">Want to participate in the 1st phase in person? Choose the nearest site and register directly through the institution's link.</span><span class=\"banner-line banner-warning\">⚠️ Attention: this registration does not replace the MFP contest registration — you need to complete both!</span><span class=\"banner-line banner-closing\">Do not leave it for later. Secure your participation now!</span>",
    sedes_banner_btn: "See sites and links",
    sedes_brasil: "🇧🇷 Sites in Brazil",
    sedes_exterior: "🌎 Sites outside Brazil",
    sedes_em_breve: "Coming soon! More sites will be announced.",
    sedes_mapa_tag: "Interactive map",
    sedes_mapa_titulo: "Choose a site on the map",
    sedes_mapa_desc: "Click a pin to see the institution, ambassador contact and registration link.",
    sedes_filtro_busca: "Search site",
    sedes_filtro_busca_placeholder: "Name, city, institution or ambassador",
    sedes_filtro_pais: "Country",
    sedes_filtro_regiao: "Region",
    sedes_filtro_com_form: "Only open registrations",
    sedes_filtro_limpar: "Clear filters",
    sedes_guia_1_titulo: "Register for the MFP contest",
    sedes_guia_1_desc: "The main MFP registration is required for every participant.",
    sedes_guia_2_titulo: "Choose a local site",
    sedes_guia_2_desc: "Use the filters to find the closest institution to you.",
    sedes_guia_3_titulo: "Register at the site",
    sedes_guia_3_desc: "When a form is available, also complete the institution's registration link.",
    sede_modal_titulo: "This site does not have a registration form yet!",
    sede_modal_desc: "The link will be published soon. Meanwhile, follow MFP updates.",
    sede_modal_btn: "Got it",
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

  const sedesSection = document.getElementById('section-sedes');
  if (sedesSection && sedesSection.classList.contains('active')) {
    renderSedes();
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

document.querySelectorAll('.step-card, .inscricao-card, .gallery-item').forEach(el => {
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
  if (new URLSearchParams(window.location.search).has('sede')) {
    showSection('sedes');
  }
  initCursorGlow();
  const sedeModal = document.getElementById('sede-form-modal');
  if (sedeModal) {
    sedeModal.addEventListener('click', event => {
      if (event.target === sedeModal) closeSedeFormModal();
    });
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeSedeFormModal();
});
