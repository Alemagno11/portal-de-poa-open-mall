# Portal de Poá Open Mall — novo site

Site institucional estático (HTML + CSS + JS puro, sem build e sem dependências).
Basta abrir o `index.html` no navegador ou subir a pasta inteira em qualquer
hospedagem (Vercel, Netlify, Hostinger, S3, cPanel…).

## Estrutura

```
novo site portal open mall/
├── index.html              página única com todas as seções
├── css/style.css           design system + componentes + responsivo
├── js/main.js              efeitos e interações (zero libs)
├── assets/img/             logos e fotos
│   ├── logo-portal-branco.png
│   ├── logo-portal.png
│   ├── historia/           fundadores, álbum da família e fotos da linha do tempo
│   ├── local/              fotos do prédio, projeção artística e ilustração da fachada
│   ├── marcas/             logos dos lojistas (WebP com fundo transparente)
│   └── novidades/          ← coloque aqui as fotos dos cards de novidades
└── referencias/            os 4 slides do carrossel que originaram o texto
```

## Seções

| Âncora         | Seção                                                            |
|----------------|------------------------------------------------------------------|
| `#inicio`      | Hero com o manifesto ("de posto a espaço de experiências") sobre foto do prédio, com o seletor "Open Mall \| Posto" no topo |
| `#conceito`    | O que é o open mall + 3 pilares + carrossel "O Open Mall hoje" (fotos e destaques) |
| `#historia`    | Fundadores + linha do tempo 1976 → memórias (álbum) → 2005 → 2009 → 2023 → 2025/26 |
| `#marcas`      | Capa com o prédio e os 7 logos + cards de Skyfit Academia, Natura, HP Portal Eletroposto, Swift, OMO Lavanderia, Brasileiríssimo Temperos e Portal Live Studio (com link do Instagram) + "sua marca aqui" |
| `#futuro`      | Projeção artística + vislumbre do futuro (entretenimento, gastronomia, 24h, serviços) |
| `#novidades`   | Cards com filtro por categoria (obra / marcas / comunidade)      |
| `#eventos`     | Agenda de eventos                                                |
| `#posto`       | Capa (foto de arquivo do posto) + posicionamento (desde 1976, 24h, Rodoanel) + quadro de avisos e promoções |
| `#lojista`     | "Quero ser lojista": benefícios + formulário comercial           |
| `#localizacao` | Endereço + mapa                                                  |

O conteúdo veio do site atual (wixsite) somado aos textos do carrossel de
história que está em `referencias/`.

## Efeitos implementados

- Preloader com a assinatura da marca
- Foto real do prédio no fundo do hero, em duotone vinho (cinza + transparência)
- Carrossel "O Open Mall hoje": arrasta no dedo, setas e bolinhas, avança
  sozinho a cada 6s (inclusive com animações desligadas no aparelho, só que
  sem animação), espera 10s depois de um toque e tem botão de pausa. Para acrescentar um slide,
  copie um `<li class="slide">` no `index.html` (`slide--foto` para foto,
  `slide--card` para destaque em texto); as bolinhas se ajustam sozinhas
- Entrada do título do hero linha a linha (máscara + slide)
- Reveal progressivo no scroll com atraso em cascata (`data-delay`)
- Parallax no fundo do hero e glow flutuante
- Barra de progresso de leitura no topo
- Header que encolhe e ganha blur ao rolar + link da seção ativa
- Contadores animados (1976, 50+, 24h)
- Linha do tempo com traço que preenche conforme o scroll e pontos que acendem
- Ticker infinito de marcas (pausa no hover)
- Tilt 3D nos cards e botões magnéticos (só em mouse, nunca no toque)
- Filtro de novidades com re-animação dos cards
- Labels flutuantes e máscara de telefone no formulário
- Menu mobile em painel lateral (abaixo de 880px)
- Seletor "Open Mall | Posto" no topo: quem só rola segue no Open Mall; "Posto"
  leva para `#posto`. Um ponto dourado acende no "Posto" quando há aviso ativo
- Avisos do posto que somem sozinhos depois da validade

Tudo respeita `prefers-reduced-motion` e o site continua legível com o JS desligado.

## Imagens: regras adotadas

- **Placas de carro** ficam borradas nas fotos do prédio (LGPD). Ao trocar
  uma foto do local, confira se alguma placa ficou legível.
- **A projeção do entardecer** (`local/projecao-entardecer.jpg`) é uma imagem
  gerada a partir do prédio real: aparece sempre com o selo "Projeção
  artística", para ninguém confundir com foto.
- Fotos e logos de lojistas levam `width`/`height` reais no `<img>` (evita que
  o layout "pule" ao carregar) e `loading="lazy"` quando estão abaixo da
  primeira dobra.
- Logos dos lojistas em WebP com fundo transparente; a ilustração da fachada
  (seção de localização) é traço vinho, também sobre fundo transparente.

## Avisos do posto: como atualizar

O quadro "Avisos e promoções" fica na seção `#posto` do `index.html`. Para
divulgar, use o link direto: `seusite.com.br/#posto`.

1. Procure o comentário `AVISOS DO POSTO` no `index.html`.
2. Cada aviso é um bloco `<li class="aviso">`. Copie um, troque o texto e
   coloque o mais importante primeiro:

   ```html
   <li class="aviso" data-de="2027-03-01" data-ate="2027-03-07">
     <span class="aviso__tag aviso__tag--promo">Promoção</span>
     <h4 class="aviso__title">Título curto</h4>
     <p>Uma ou duas frases: o quê, para quem e a condição.</p>
   </li>
   ```

3. `data-ate` é o último dia do aviso, sempre no formato **AAAA-MM-DD**. No dia
   seguinte o aviso some sozinho, e o "Válido até" aparece automaticamente.
4. `data-de` é opcional: o aviso só aparece a partir desse dia. Serve para
   deixar a promoção da semana que vem agendada.
5. Etiqueta dourada: `aviso__tag aviso__tag--promo`. Etiqueta de contorno
   (avisos gerais, como horário ou obra na pista): só `aviso__tag`.
6. Se nenhum aviso estiver valendo, o quadro mostra "Nenhum aviso no momento"
   e o ponto dourado do seletor apaga. Nada fica quebrado.

Os 3 avisos atuais são **exemplos** e vencem em 31/01/2027. Quando entrarem os
avisos reais, apague também a linha "Avisos de exemplo, para mostrar o formato".

## O que falta preencher (conteúdo real)

1. **Fotos da história** — o que veio do Drive (pasta `Historia/`) já está em
   boa resolução: a foto dos fundadores (600px) e o álbum "Memórias", com 3
   fotos de até 720px. As 4 fotos dos marcos 1976, 2005, 2009 e 2023 ainda são
   **recortes dos slides do carrossel** (212 a 318px de largura, já
   comprimidas): seguram bem no tamanho atual, mas vale pedir os originais
   para a família. Também falta confirmar:
   - quem é a mulher da foto de blusa amarela (por isso a legenda não dá nome);
   - o ano das duas fotos do posto no álbum. Com a data, elas podem virar
     marcos próprios na linha do tempo.

   Para trocar, basta substituir o arquivo pelo de mesmo nome e atualizar
   `width`/`height` no `index.html`.

2. **Fotos das novidades** — o card da obra já usa foto real do prédio
   (`assets/img/local/predio-ceu-azul.jpg`); os outros 3 ainda usam
   placeholders da marca (fundo vinho com legenda). Para usar foto real,
   acrescente a classe `has-img` e o `background-image` **no próprio HTML**:

   ```html
   <!-- antes -->
   <div class="news-card__media" data-label="Foto da obra"></div>
   <!-- depois -->
   <div class="news-card__media has-img" style="background-image:url('assets/img/novidades/obra.jpg')"></div>
   ```

   > A URL precisa ficar no HTML, não no CSS: dentro do `style.css` ela seria
   > resolvida a partir da pasta `css/` e quebraria.

   Para ajustar o enquadramento, acrescente `background-position` no mesmo
   `style` (o card da obra usa `50% 88%` para mostrar a fachada).

3. **Novidades e eventos** — as 4 novidades e os 4 eventos são exemplos com a
   estrutura final. Textos, datas e imagens precisam ser confirmados.

4. **Formulário** — hoje valida e mostra mensagem de sucesso no front, mas não
   envia para lugar nenhum. Em `js/main.js`, seção 9, há o ponto marcado com
   `TODO` para plugar o endpoint (Formspree, n8n, API própria ou WhatsApp).

5. **Contato** — faltam telefone, e-mail e links reais de Instagram/Facebook
   (os `href="#"` do rodapé).

6. **Logos das marcas** — as 6 lojas já usam o logo oficial (WebP com fundo
   transparente em `assets/img/marcas/`). A Skyfit tem letra branca, então
   o quadro dela usa o azul da marca (`.brand-card__logo--skyfit`). Os
   arquivos de Brasileiríssimo (297px) e OMO (256px) vieram pequenos: seguram
   bem no card, mas vale pedir a versão em SVG ou PNG grande.

   Para uma loja nova sem logo, use o bloco de texto e troque depois:

   ```html
   <!-- sem logo ainda -->
   <div class="brand-card__logo brand-card__logo--text" aria-hidden="true">
     <span>Nome</span><small>Segmento</small>
   </div>
   <!-- com logo -->
   <div class="brand-card__logo">
     <img src="assets/img/marcas/nome.webp" alt="" width="400" height="200" loading="lazy">
   </div>
   ```

   O `alt` fica vazio porque o nome da loja já está no título do card, logo
   abaixo. `width`/`height` devem ser os do arquivo.

7. **Logo do Portal** — `logo-portal-branco.png` já é a marca oficial (a mesma
   do arquivo `LOGO OFICIAL PORTAL OPEN MALL.png` do Drive), em branco com
   fundo transparente; `logo-portal.png` é a versão escura usada no favicon.
   Se quiserem, falta só uma versão em SVG para ficar nítida em qualquer
   tamanho.

8. **Posto** — a seção usa só o que já estava confirmado (desde 1976, aberto
   24 horas, acesso pelo Rodoanel). Faltam: os serviços do posto (loja de
   conveniência, lavagem, troca de óleo…), a bandeira, WhatsApp e Instagram do
   posto, uma foto atual (a capa usa uma foto de arquivo da família, granulada) e
   os primeiros avisos reais (veja "Avisos do posto:
   como atualizar").

9. **Mascotes** — ficaram fora do site por ora (decisão de deixar para 2027,
   com a capivara). A arte já tratada (fundo recortado e logo da camiseta
   recolorido para o dourado) está no histórico do git, no commit `65d36a1`:
   `git show 65d36a1:assets/img/mascotes.webp > mascotes.webp`.

## Paleta

| Token        | Hex       | Uso                          |
|--------------|-----------|------------------------------|
| `--wine-900` | `#2E0810` | fundos escuros               |
| `--wine-700` | `#5E1222` | base da marca                |
| `--crimson`  | `#C32A42` | realces quentes              |
| `--gold`     | `#C9A66B` | CTAs, detalhes, eyebrow      |
| `--cream`    | `#F7F4F1` | fundo claro e texto no escuro|
| `--ink`      | `#171013` | texto no claro               |

Tipografia: **Outfit** (texto) + **Cormorant Garamond** itálico (acentos, no
espírito da assinatura "Portal de Poá").
