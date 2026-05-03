# MFP Landing Page

Site estático da Maratona Feminina de Programação, publicado pelo Firebase Hosting.

## Estrutura do projeto

```text
mfplandingpage/
├── public/
│   ├── index.html      # Estrutura HTML do site
│   ├── styles.css      # Estilos visuais e responsividade
│   ├── main.js         # Dados, traduções, filtros, mapa e interações
│   ├── logos/          # Logos de sedes, parceiros e patrocinadores
│   └── assets/imagens  # Imagens usadas pelo site
├── firebase.json       # Configuração do Firebase Hosting
├── .firebaserc         # Projeto Firebase configurado
└── README.md
```

## Pré-requisitos

- Node.js instalado, para validar o JavaScript e usar o Firebase CLI.
- Firebase CLI instalado globalmente:

```bash
npm install -g firebase-tools
```

- Acesso ao projeto Firebase `mfp-unicamp`.

Para confirmar o login no Firebase:

```bash
firebase login
```

## Como rodar localmente

Entre na pasta do projeto:

```bash
cd mfplandingpage
```

Opção simples, usando Python:

```bash
python3 -m http.server 5000 --directory public
```

Depois abra:

```text
http://localhost:5000
```

Opção com Firebase Hosting Emulator:

```bash
firebase emulators:start --only hosting
```

O terminal mostrará a URL local, normalmente:

```text
http://127.0.0.1:5000
```

## Validação antes de publicar

Sempre que alterar `public/main.js`, valide a sintaxe:

```bash
node --check public/main.js
```

Também confira manualmente no navegador:

- troca de idioma PT/ES/EN
- navegação entre Home, Inscrição, Edição Anterior e Sedes
- busca e filtros de sedes
- links dos formulários
- versão mobile

## Como publicar no Firebase

Dentro da pasta `mfplandingpage`, rode:

```bash
firebase deploy --only hosting
```

O Firebase usará a configuração de `firebase.json`, que publica tudo que está em:

```text
public/
```

Projeto configurado em `.firebaserc`:

```text
mfp-unicamp
```

## Onde editar conteúdos principais

- Textos e traduções: `public/main.js`, objeto `translations`.
- Sedes locais: `public/main.js`, objeto `sedesData`.
- Coordenadas do mapa: `public/main.js`, objeto `sedeCoordinates`.
- Domínios/logos automáticas de sedes: `public/main.js`, objeto `sedeLogoDomains`.
- Estrutura das seções: `public/index.html`.
- Aparência, hover, responsividade e animações: `public/styles.css`.
- Logos: `public/logos/`.

## Observações

Este projeto não tem etapa de build. Toda alteração feita em `public/` já é o conteúdo final que será servido pelo Firebase Hosting.

Antes de subir mudanças importantes, rode localmente e teste o fluxo principal do site.
