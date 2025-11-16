# Essence Estética - Website One-Page

![Essence Estética](https://via.placeholder.com/1200x600/E8D5D0/C9A067?text=Essence+Estetica)

> Site moderno e responsivo para clínica de estética localizada em Salvador-BA, desenvolvido com HTML5, CSS3 e JavaScript puro.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

---

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Demonstração](#demonstração)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Funcionalidades](#funcionalidades)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Como Executar](#como-executar)
- [Responsividade](#responsividade)
- [Boas Práticas](#boas-práticas)
- [Otimizações](#otimizações)
- [Acessibilidade](#acessibilidade)
- [Navegadores Suportados](#navegadores-suportados)
- [Próximos Passos](#próximos-passos)
- [Autor](#autor)
- [Licença](#licença)

---

## 🎯 Sobre o Projeto

O **Essence Estética** é um site one-page desenvolvido para uma clínica de estética de alto padrão em Salvador-BA. O projeto foi criado com foco em:

- **Design Sofisticado**: Transmitir elegância, confiança e profissionalismo
- **Performance**: Carregamento rápido e otimizado
- **Responsividade**: Experiência perfeita em todos os dispositivos
- **Acessibilidade**: Seguindo as diretrizes WCAG 2.1 (nível AA)
- **SEO**: Otimizado para mecanismos de busca
- **Clean Code**: Código limpo, organizado e bem documentado

Este projeto foi desenvolvido como parte do meu portfólio de desenvolvedor front-end, demonstrando habilidades em:
- HTML5 semântico
- CSS3 avançado (Flexbox, variáveis CSS, animações)
- JavaScript vanilla (ES6+)
- Design responsivo (Mobile First)
- UI/UX moderno

---

## 🎨 Demonstração

### Desktop
![Desktop View](https://via.placeholder.com/1200x800/FAFAFA/2C2C2C?text=Desktop+View)

### Tablet
![Tablet View](https://via.placeholder.com/768x1024/FAFAFA/2C2C2C?text=Tablet+View)

### Mobile
![Mobile View](https://via.placeholder.com/375x667/FAFAFA/2C2C2C?text=Mobile+View)

**🔗 [Ver Demo ao Vivo](#)** *(Adicione o link quando fizer deploy)*

---

## 🛠️ Tecnologias Utilizadas

### Front-end Core
- **HTML5**: Estrutura semântica e acessível
- **CSS3**: Estilização avançada com Flexbox
- **JavaScript (ES6+)**: Interatividade e funcionalidades dinâmicas

### Bibliotecas e Recursos
- **Google Fonts**: [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) e [Poppins](https://fonts.google.com/specimen/Poppins)
- **Font Awesome 6.4**: Ícones vetoriais
- **Unsplash & Pravatar**: Imagens de placeholder (substituir por imagens reais em produção)

### Ferramentas de Desenvolvimento
- **VS Code**: Editor de código
- **Git**: Controle de versão
- **Chrome DevTools**: Debug e testes
- **Lighthouse**: Auditoria de performance e acessibilidade

---

## ✨ Funcionalidades

### 🎯 Funcionalidades Principais

#### 1. **Menu de Navegação Responsivo**
- Menu hamburger no mobile
- Navegação suave (smooth scroll) entre seções
- Header sticky com efeito ao scroll
- Fecha automaticamente ao clicar em link ou fora do menu

#### 2. **Hero Section Impactante**
- Background com overlay elegante
- Call-to-actions destacados
- Indicador de scroll animado
- Efeito parallax no desktop

#### 3. **Seção Sobre Nós**
- Layout em duas colunas (desktop)
- 5 diferenciais com ícones
- Imagem com efeito hover
- Texto institucional completo

#### 4. **Serviços (4 Cards)**
- Grid responsivo (1→2→4 colunas)
- Hover effects elegantes
- Lista de procedimentos por categoria
- Botões call-to-action

#### 5. **Galeria Antes & Depois**
- Slider de imagens comparativas
- Navegação por botões e indicadores
- Suporte a teclado (acessibilidade)
- Animações suaves

#### 6. **Depoimentos (Carousel)**
- Carousel automático (5 segundos)
- Navegação manual por botões
- Indicadores de progresso
- Pausa ao hover
- 4 depoimentos com avaliação 5 estrelas

#### 7. **FAQ Accordion**
- 6 perguntas e respostas
- Abre/fecha com animação suave
- Ícone + e - dinâmico
- Fecha outras ao abrir uma (opcional)

#### 8. **Formulário de Contato**
- Validação completa de campos
- Mensagens de erro personalizadas
- Máscara de telefone automática
- Feedback visual de sucesso/erro
- Informações de contato completas

#### 9. **Footer Completo**
- 4 colunas responsivas
- Links rápidos
- Redes sociais
- Informações de contato
- Copyright e links legais

#### 10. **Elementos Flutuantes**
- Botão WhatsApp fixo com animação
- Botão "Voltar ao Topo" (aparece após scroll)
- Links diretos para contato

### 🔧 Funcionalidades JavaScript

| Funcionalidade | Descrição |
|----------------|-----------|
| **Menu Mobile** | Toggle hamburger com animação e fechamento automático |
| **Smooth Scroll** | Rolagem suave entre seções ao clicar nos links |
| **Sticky Header** | Header fixo com efeito ao scroll |
| **Carousel** | Depoimentos com navegação manual e auto-play |
| **Galeria** | Slider de antes/depois com navegação |
| **FAQ Accordion** | Perguntas expansíveis com animação |
| **Validação de Formulário** | Validação em tempo real com mensagens |
| **Back to Top** | Botão voltar ao topo com fade in/out |
| **Scroll Animations** | Animações ao scroll (Intersection Observer) |
| **Máscara de Telefone** | Formatação automática (00) 00000-0000 |

---

## 📁 Estrutura do Projeto

```
projeto-essence-estetica/
│
├── index.html              # Página principal
│
├── css/
│   └── style.css           # Estilos (Mobile First)
│
├── js/
│   └── script.js           # JavaScript (Vanilla)
│
├── img/                    # Imagens (placeholders)
│   └── (adicionar imagens aqui)
│
└── README.md               # Documentação
```

### Detalhamento de Arquivos

#### `index.html` (550 linhas)
- HTML5 semântico
- Meta tags completas (SEO + Open Graph)
- 10 seções completas
- Estrutura acessível (ARIA)
- Formulários validados

#### `css/style.css` (1100+ linhas)
- Mobile First approach
- Variáveis CSS (custom properties)
- Flexbox para layouts
- Animações e transições
- Media queries (768px, 1024px, 1440px)
- Print styles
- Redução de movimento (acessibilidade)

#### `js/script.js` (400+ linhas)
- ES6+ (const, let, arrow functions)
- Modular e organizado
- Comentários explicativos
- Event delegation
- Intersection Observer API
- Tratamento de erros

---

## 🚀 Como Executar

### Pré-requisitos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Editor de código (VS Code recomendado)

### Instalação e Execução

1. **Clone ou baixe o repositório**
   ```bash
   git clone https://github.com/seu-usuario/essence-estetica.git
   cd essence-estetica
   ```

2. **Abra o projeto**
   - Opção 1: Abra o arquivo `index.html` diretamente no navegador
   - Opção 2: Use uma extensão de servidor local (Live Server no VS Code)

3. **VS Code - Live Server** (Recomendado)
   ```bash
   # Instale a extensão Live Server
   # Clique com botão direito em index.html
   # Selecione "Open with Live Server"
   ```

4. **Servidor HTTP simples (Python)**
   ```bash
   # Python 3
   python -m http.server 8000

   # Python 2
   python -m SimpleHTTPServer 8000

   # Acesse: http://localhost:8000
   ```

5. **Node.js - http-server**
   ```bash
   npx http-server -p 8000
   ```

---

## 📱 Responsividade

O site foi desenvolvido com **Mobile First approach**, garantindo experiência otimizada em todos os dispositivos.

### Breakpoints

| Dispositivo | Largura | Layout |
|-------------|---------|--------|
| **Mobile Small** | 320px - 479px | 1 coluna, menu hamburger |
| **Mobile** | 480px - 767px | 1 coluna, botões grandes |
| **Tablet** | 768px - 1023px | 2 colunas, menu completo |
| **Desktop** | 1024px - 1439px | 3-4 colunas, layout expandido |
| **Large Desktop** | 1440px+ | 4 colunas, max-width 1400px |

### Características Mobile First

- ✅ Fontes fluidas com `clamp()`
- ✅ Imagens responsivas
- ✅ Touch-friendly (botões min 44px)
- ✅ Menu hamburger animado
- ✅ Grid adaptável
- ✅ Espaçamentos proporcionais

---

## ✅ Boas Práticas

### HTML
- ✅ Semântico (header, nav, main, section, article, footer)
- ✅ Meta tags completas
- ✅ ARIA labels e roles
- ✅ Alt text em todas as imagens
- ✅ Hierarquia de headings correta (h1 → h6)

### CSS
- ✅ Mobile First
- ✅ Variáveis CSS (DRY)
- ✅ BEM-like naming
- ✅ Flexbox para layouts
- ✅ Sem !important
- ✅ Comentários descritivos
- ✅ Agrupamento lógico de propriedades

### JavaScript
- ✅ ES6+ (const/let, arrow functions)
- ✅ DOMContentLoaded
- ✅ Event delegation
- ✅ Funções puras e pequenas
- ✅ Nomes descritivos
- ✅ Comentários explicativos
- ✅ Sem variáveis globais desnecessárias

---

## ⚡ Otimizações

### Performance

- ✅ **Lazy loading** de imagens
- ✅ **Preconnect** para Google Fonts
- ✅ **CSS minificável** (comentários para produção)
- ✅ **JavaScript otimizado** (Intersection Observer)
- ✅ **Imagens otimizadas** (placeholders prontos para substituição)
- ✅ **Fontes web otimizadas** (display=swap)

### SEO

- ✅ Meta description
- ✅ Meta keywords
- ✅ Open Graph tags
- ✅ Twitter Card
- ✅ Headings hierárquicos
- ✅ URLs semânticas (âncoras)
- ✅ Schema markup ready

### Score Lighthouse Esperado

| Métrica | Score Esperado |
|---------|----------------|
| **Performance** | 90-100 |
| **Accessibility** | 90-100 |
| **Best Practices** | 90-100 |
| **SEO** | 90-100 |

---

## ♿ Acessibilidade

Seguindo as diretrizes **WCAG 2.1 - Nível AA**:

- ✅ **Contraste adequado** (mínimo 4.5:1)
- ✅ **Navegação por teclado** (Tab, Enter, Space, Arrow Keys)
- ✅ **Focus visível** em todos os elementos
- ✅ **ARIA labels** em botões e links
- ✅ **Alt text** descritivo
- ✅ **Semântica HTML** correta
- ✅ **Form labels** associados
- ✅ **Skip links** (pode ser adicionado)
- ✅ **Redução de movimento** (prefers-reduced-motion)

### Testes Realizados

- ✅ Navegação apenas com teclado
- ✅ Leitores de tela (NVDA/JAWS)
- ✅ Contrast ratio checker
- ✅ Lighthouse Accessibility Audit

---

## 🌐 Navegadores Suportados

| Navegador | Versão Mínima |
|-----------|---------------|
| **Chrome** | 90+ |
| **Firefox** | 88+ |
| **Safari** | 14+ |
| **Edge** | 90+ |
| **Opera** | 76+ |

### Compatibilidade

- ✅ Desktop (Windows, macOS, Linux)
- ✅ Mobile (iOS 14+, Android 10+)
- ✅ Tablets
- ✅ Progressive Enhancement
- ✅ Graceful Degradation

---

## 🔄 Próximos Passos

### Melhorias Futuras

- [ ] Integração com backend (Node.js/PHP)
- [ ] Envio real de formulário (SMTP/API)
- [ ] Sistema de agendamento online
- [ ] Blog de dicas de estética
- [ ] Área de pacientes (login)
- [ ] Galeria de antes/depois ampliada
- [ ] Chatbot de atendimento
- [ ] Integração com Google Analytics
- [ ] PWA (Progressive Web App)
- [ ] Dark mode (tema escuro)
- [ ] Internacionalização (i18n)
- [ ] Sistema de avaliações

### Otimizações de Produção

- [ ] Minificar CSS e JS
- [ ] Comprimir imagens (WebP)
- [ ] Implementar Service Worker
- [ ] CDN para assets
- [ ] Lazy load de seções
- [ ] Critical CSS inline

---

## 👨‍💻 Autor

**Hudson Oliveira**
Desenvolvedor Front-end

- 🌐 **Portfólio**: [seu-portfolio.com](#)
- 💼 **LinkedIn**: [linkedin.com/in/seu-perfil](#)
- 🐙 **GitHub**: [github.com/seu-usuario](#)
- 📧 **E-mail**: seu-email@exemplo.com

---

## 📄 Licença

Este projeto está sob a licença **MIT**. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

```
MIT License

Copyright (c) 2025 Hudson Oliveira

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction...
```

---

## 🙏 Agradecimentos

- **Unsplash**: Imagens de alta qualidade
- **Font Awesome**: Ícones vetoriais
- **Google Fonts**: Tipografia
- **Pravatar**: Avatares de placeholder

---

## 📸 Capturas de Tela

### Hero Section
![Hero](https://via.placeholder.com/1200x600/E8D5D0/C9A067?text=Hero+Section)

### Serviços
![Serviços](https://via.placeholder.com/1200x600/FAFAFA/2C2C2C?text=Servicos)

### Depoimentos
![Depoimentos](https://via.placeholder.com/1200x600/E8D5D0/C9A067?text=Depoimentos)

### Formulário
![Contato](https://via.placeholder.com/1200x600/FAFAFA/2C2C2C?text=Contato)

---

## 📝 Notas de Desenvolvimento

### Stack Técnico
- **HTML5**: Estrutura
- **CSS3**: Estilização (Flexbox, variáveis, animações)
- **JavaScript Vanilla**: Interatividade (ES6+)

### Metodologia
- Mobile First
- Progressive Enhancement
- Clean Code
- WCAG 2.1 AA
- SEO Friendly

### Tempo de Desenvolvimento
- Planejamento: 2 horas
- HTML: 4 horas
- CSS: 6 horas
- JavaScript: 4 horas
- Testes e Ajustes: 2 horas
- **Total**: ~18 horas

---

## 🐛 Reportar Bugs

Encontrou um problema? Abra uma [issue](https://github.com/seu-usuario/essence-estetica/issues) no GitHub.

---

## 💡 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abra um Pull Request

---

## ⭐ Se Gostou

Se este projeto foi útil, deixe uma ⭐ no repositório!

---

<div align="center">
  <p>Desenvolvido com ❤️ por <strong>Hudson Oliveira</strong></p>
  <p>© 2025 Essence Estética. Todos os direitos reservados.</p>
</div>
