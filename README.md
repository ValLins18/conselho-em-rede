# Conselho em Rede

Site acadêmico informativo sobre o Conselho Tutelar, o Estatuto da Criança e do Adolescente (ECA) e os caminhos oficiais para buscar orientação, proteção ou atendimento emergencial.

> **Aviso:** este projeto é demonstrativo, não possui vínculo oficial com um Conselho Tutelar, não recebe denúncias e não substitui canais oficiais de atendimento, denúncia ou emergência.

## Tecnologias

- React 19 e TypeScript para interface e tipagem;
- Vite para desenvolvimento e build;
- React Router para navegação entre páginas;
- CSS próprio e responsivo, sem framework visual;
- ESLint com regras TypeScript;
- dados locais em arquivos TypeScript.

A única dependência funcional além do React é `react-router-dom`, necessária para as rotas solicitadas. O plugin `@openai/sites-vite-plugin` integra o projeto ao ambiente de publicação do OpenAI Sites. Não há backend, banco de dados, autenticação, analytics ou coleta de dados.

## Executar localmente

Requisitos: Node.js 22.13 ou superior e npm.

```bash
npm install
npm run dev
```

O terminal exibirá o endereço local, normalmente `http://localhost:5173`.

## Verificações

```bash
npm run lint
npm run build
npm run preview
```

O build de produção é gerado na pasta `dist/`.

## Páginas

- Início;
- Sobre o Conselho Tutelar;
- Direitos previstos no ECA;
- Quando procurar ajuda;
- Canais de ajuda;
- Perguntas frequentes;
- Materiais educativos;
- Contato institucional;
- Página 404 para rotas inexistentes.

## Componentes reutilizáveis

Os principais componentes ficam em `src/components/`: `Header`, `Footer`, `Navigation`, `Hero`, `SectionTitle`, `InformationCard`, `RightCard`, `HelpChannelCard`, `FAQAccordion`, `AlertBanner`, `Breadcrumb`, `BackToTop` e `AccessibilityMenu`.

## Acessibilidade

O projeto inclui:

- HTML semântico e regiões identificáveis;
- link “Pular para o conteúdo”;
- foco visível;
- menu móvel acionável por teclado e com `aria-expanded`;
- acordeão de perguntas com `aria-expanded` e associação ao painel;
- controles para aumentar/diminuir texto e ativar alto contraste;
- preferências de acessibilidade persistidas no `localStorage`;
- mensagens que não dependem somente de cor;
- respeito a `prefers-reduced-motion`;
- contraste e hierarquia tipográfica responsivos.

## Como alterar cores

Edite as variáveis no início de `src/styles/site.css`:

```css
:root {
  --blue-950: #082f49;
  --blue-900: #0c3b5b;
  --blue-700: #075985;
  --orange: #f0a04b;
  --cream: #f7f4ee;
}
```

As cores do modo de alto contraste ficam no bloco `:root[data-contrast="high"]`.

## Como alterar textos e dados

- Dados institucionais: `src/config/institution.ts`;
- canais de ajuda: `src/data/helpChannels.ts`;
- perguntas e respostas: `src/data/faq.ts`;
- categorias de direitos: `src/data/rights.ts`;
- materiais educativos: `src/data/materials.ts`;
- textos mais extensos das páginas: `src/pages/`.

Campos vazios representam informações ainda não confirmadas. Depois da revisão, preencha os valores e altere `reviewStatus: "pending"` para `reviewStatus: "reviewed"` apenas no item efetivamente aprovado.

## Conteúdos que precisam de validação institucional

Antes de qualquer publicação oficial, a instituição parceira deve revisar:

1. nome da instituição responsável e eventual apresentação institucional;
2. endereço, telefone, e-mail, horário, mapa e redes sociais;
3. contato e horário do Conselho Tutelar local;
4. atualidade, abrangência territorial e disponibilidade de todos os canais;
5. unidade da delegacia especializada, Ministério Público, CRAS e CREAS;
6. explicações sobre função, atribuições e limites do Conselho Tutelar;
7. resumos das categorias de direitos do ECA;
8. situações exemplificativas da página “Quando procurar ajuda”;
9. todas as respostas das perguntas frequentes;
10. autoria, atualização, acessibilidade, link e autorização de uso dos materiais;
11. linguagem, fluxos e encaminhamentos adequados à rede de proteção local;
12. política editorial e responsável por futuras atualizações.

O arquivo `VALIDACAO.md` fornece um checklist estruturado para essa revisão.

## Segurança e privacidade

O site não possui formulários, upload, usuários, cookies de rastreamento ou banco de dados. Não há campos para CPF, relatos, documentos, informações de saúde, endereços ou dados de crianças e adolescentes. Botões de contato só são ativados quando um endereço ou número foi configurado.

## Publicação no GitHub Pages

O projeto inclui o workflow `.github/workflows/deploy-pages.yml`. Todo envio para a branch `main` executa lint, build e publicação automática no GitHub Pages.

Para a primeira publicação:

1. conclua o checklist de `VALIDACAO.md` e confirme os dados institucionais;
2. no GitHub, abra **Settings → Pages**;
3. em **Build and deployment → Source**, selecione **GitHub Actions**;
4. envie os arquivos para a branch `main`;
5. acompanhe o workflow **Publicar no GitHub Pages** na aba **Actions**.

O caminho-base é calculado automaticamente a partir do nome do repositório. O build gera `dist/client/404.html`, que recupera rotas do React Router acessadas diretamente, como `/conselho-em-rede/direitos`.

Para conferir localmente o mesmo caminho usado pelo repositório atual:

```bash
BASE_PATH=/conselho-em-rede/ npm run build
```

No PowerShell:

```powershell
$env:BASE_PATH='/conselho-em-rede/'
npm run build
```


## Estrutura de pastas

```text
conselho-em-rede/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml
├── .openai/
│   └── hosting.json
├── public/
│   └── og.png
├── src/
│   ├── components/
│   ├── config/
│   │   └── institution.ts
│   ├── data/
│   │   ├── faq.ts
│   │   ├── helpChannels.ts
│   │   ├── materials.ts
│   │   └── rights.ts
│   ├── hooks/
│   ├── layouts/
│   ├── pages/
│   ├── styles/
│   │   └── site.css
│   ├── types/
│   ├── App.tsx
│   └── main.tsx
├── scripts/
│   └── create-pages-fallback.mjs
├── VALIDACAO.md
├── index.html
├── package.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```
