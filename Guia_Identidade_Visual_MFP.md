# Guia de Identidade Visual MFP

Baseado na primeira página do site da **Maratona Feminina de Programação**.

---

## 1. Essência da marca

A primeira página apresenta a MFP como uma experiência vibrante, acolhedora e comunitária. A identidade visual deve comunicar:

- **Energia de competição:** uso forte de gradientes, contraste alto e chamadas diretas.
- **Acolhimento:** tons de rosa/lilás, formas arredondadas, linguagem próxima e visual lúdico.
- **Comunidade:** foco em mulheres e meninas da América Latina aprendendo, competindo e construindo juntas.
- **Protagonismo:** títulos grandes, presença marcante do nome da maratona e CTAs claros.

Palavras-chave da identidade:

> Vibrante · Feminina · Tecnológica · Comunitária · Latina · Acolhedora · Celebrativa

---

## 2. Paleta de cores

A paleta principal vem das variáveis CSS usadas no site.

| Nome | HEX | Uso recomendado |
|---|---:|---|
| Roxo MFP | `#9405AD` | Cor institucional principal, títulos, botões ativos, links e destaques. |
| Roxo profundo | `#6B00A8` | Gradientes, fundos escuros e profundidade visual. |
| Lilás | `#DBAAEA` | Apoio visual, bordas, estatísticas e detalhes suaves. |
| Rosa energia | `#F2668B` | Acentos, hover, elementos celebrativos e chamadas secundárias. |
| Rosa claro | `#FFDAE4` | Fundos leves, bordas de cards, divisórias e áreas acolhedoras. |
| Branco | `#FFFFFF` | Superfícies, texto sobre fundo escuro e respiro visual. |
| Cinza escuro | `#1A1A1A` | Texto principal em fundos claros. |
| Cinza médio | `#4A4A4A` | Navegação, descrições e textos auxiliares. |
| Cinza claro | `#F5F5F5` | Fundos neutros e áreas de apoio. |

### Proporção sugerida

- **60%** branco e fundos claros.
- **25%** roxo MFP ou roxo profundo.
- **10%** rosa/lilás como acentos.
- **5%** cinzas para texto e estrutura.

### Gradiente principal

Use o gradiente do hero como assinatura visual para peças de alto impacto:

```css
background: linear-gradient(135deg, #9405AD 0%, #6B00A8 40%, #F2668B 100%);
```

---

## 3. Tipografia

| Uso | Fonte | Diretriz |
|---|---|---|
| Títulos, marca e botões | `Righteous` | Use para títulos curtos, números de impacto, CTAs e assinatura “MFP”. |
| Corpo, navegação e descrições | `Arial` | Use para leitura longa, menus, labels e textos informativos. |

### Hierarquia recomendada

- **H1:** `Righteous`, grande, alto contraste, preferencialmente branco sobre roxo/gradiente.
- **H2:** `Righteous`, roxo MFP.
- **Subtítulos:** `Arial`, peso regular, cinza médio ou branco com opacidade.
- **Botões:** `Righteous`, caixa normal, letter-spacing leve.
- **Texto corrido:** `Arial`, confortável, direto e escaneável.

Evite blocos longos em `Righteous`; ela funciona melhor como voz de destaque.

---

## 4. Logo e assinatura

Na primeira página, a assinatura aparece na barra superior com:

- símbolo/mascote à esquerda;
- texto `MFP` em `Righteous`;
- cor principal roxa;
- composição compacta e horizontal.

### Boas práticas

- Usar a logo sobre fundo branco ou fundos muito claros.
- Manter respiro mínimo equivalente à altura do símbolo ao redor da marca.
- Preservar proporção original.
- Preferir roxo MFP para o texto da assinatura.

### Evitar

- Distorcer a logo.
- Aplicar sombras pesadas.
- Usar sobre fundos com pouco contraste.
- Recriar a marca com outra fonte.

---

## 5. Mascote Ada

A mascote Ada é um elemento importante da personalidade visual. Ela torna a experiência mais próxima, leve e memorável.

### Uso recomendado

- Hero e peças de boas-vindas.
- Posts comemorativos.
- Avisos amigáveis para participantes.
- Materiais voltados a comunidade e engajamento.

### Cuidados

- Não substituir a marca principal pela mascote.
- Não cobrir informações essenciais.
- Não usar em excesso em peças institucionais mais formais.

---

## 6. Elementos gráficos

### Formas e movimento

A primeira página usa elementos “gooey”, bolhas/balões, brilho e confete. Eles comunicam celebração e energia.

Use em:

- banners;
- capas de apresentações;
- posts comemorativos;
- áreas de chamada para inscrição;
- peças de evento.

Evite quando:

- o conteúdo exigir sobriedade;
- houver muita informação textual;
- o fundo competir com a leitura.

### Cantos e bordas

Valores usados no site:

```css
--radius: 16px;
--radius-sm: 8px;
```

Diretriz:

- Use `8px` para cards, logos e componentes utilitários.
- Use `16px` para blocos maiores e elementos mais expressivos.
- Use botões em formato pill para CTAs principais.

---

## 7. Componentes principais

### Barra superior

Características:

- fixa no topo;
- fundo branco quase opaco;
- blur suave;
- borda inferior rosa claro;
- logo à esquerda;
- navegação central;
- seletor de idioma à direita.

Diretriz:

> A barra deve parecer leve, organizada e confiável. Ela sustenta a navegação sem competir com o hero.

### Hero

Características:

- fundo em gradiente roxo/rosa;
- título centralizado e muito grande;
- subtítulo acolhedor;
- CTA primário claro;
- CTA secundário outline;
- estatísticas abaixo da chamada;
- mascote Ada como apoio visual.

Diretriz:

> O hero deve ser a área mais expressiva da identidade. Ele concentra energia, marca e convite.

### Botões

Características:

- fonte `Righteous`;
- bordas arredondadas em formato pill;
- padding generoso;
- hover com leve elevação;
- contraste alto.

Exemplo:

```css
font-family: 'Righteous', sans-serif;
border-radius: 50px;
padding: 14px 32px;
```

### Cards

Características:

- fundo branco;
- borda rosa claro;
- raio de 8px;
- sombra roxa sutil;
- hover com leve elevação.

Use cards para:

- parceiros;
- patrocinadores;
- sedes;
- blocos de informação;
- destaques institucionais.

---

## 8. Fotografia

A identidade deve usar fotos reais sempre que possível, especialmente para mostrar:

- participantes;
- ambientes acadêmicos;
- momentos de colaboração;
- competição;
- final presencial;
- comunidade latino-americana.

### Tratamento recomendado

- Fotos claras e humanas.
- Enquadramentos que mostrem pessoas e contexto.
- Bordas arredondadas quando a foto estiver em cards ou blocos editoriais.
- Evitar filtros muito escuros ou genéricos.

### Evitar

- Imagens de banco muito abstratas.
- Fotos sem presença humana quando o objetivo for comunidade.
- Recortes que escondam a experiência real do evento.

---

## 9. Tom de voz

O tom da primeira página é direto, convidativo e celebrativo.

### Características

- **Acolhedor:** “aprenderem juntas”, “comunidade”, “rede de apoio”.
- **Ativo:** “Inscreva-se agora”, “resolver desafios”, “competir”.
- **Celebrativo:** “Celebramos 1000 inscritas novamente”.
- **Inclusivo:** fala com mulheres e meninas, de diferentes etapas de formação.
- **Latino-americano:** reforça território, diversidade e comunidade regional.

### Exemplos de frases alinhadas

- “Aprenda, compita e construa esse movimento com a gente.”
- “Uma maratona feita para mulheres e meninas da América Latina.”
- “Desafios de programação em um ambiente acolhedor e colaborativo.”
- “A comunidade MFP cresceu de novo.”

---

## 10. Diretrizes por tipo de peça

### Site e landing pages

- Começar com marca forte e CTA claro.
- Usar gradiente principal em áreas hero.
- Priorizar navegação simples.
- Destacar inscrição, fases, sedes e comunidade.

### Redes sociais

- Usar roxo como base.
- Aplicar rosa/lilás em chamadas, stickers e detalhes.
- Incluir Ada em posts leves ou comemorativos.
- Usar títulos curtos em `Righteous`.

### Apresentações

- Capa com gradiente principal.
- Títulos grandes em `Righteous`.
- Slides internos com fundo branco e detalhes roxos/rosas.
- Evitar excesso de texto por slide.

### Documentos institucionais

- Usar fundo branco.
- Aplicar roxo em títulos e seções.
- Usar rosa claro para boxes de destaque.
- Manter tom mais limpo e menos lúdico.

---

## 11. Checklist de aplicação

Antes de finalizar uma peça, verifique:

- A peça usa roxo MFP como cor estrutural?
- Rosa e lilás aparecem como acentos, sem dominar tudo?
- O título principal usa `Righteous`?
- O texto corrido está em `Arial` ou fonte equivalente simples?
- Há contraste suficiente entre texto e fundo?
- A mascote Ada ajuda a mensagem sem competir com o conteúdo?
- O CTA é curto, claro e visualmente dominante?
- A peça reforça comunidade, aprendizado e protagonismo feminino?
- As imagens mostram pessoas, evento ou contexto real sempre que possível?

---

## 12. Resumo visual

A identidade da MFP deve parecer:

> Uma maratona viva: tecnológica, acolhedora, colorida e organizada.

O visual pode ser divertido, mas deve manter hierarquia clara, boa leitura e foco na experiência das participantes.

