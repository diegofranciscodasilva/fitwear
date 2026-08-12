# FitWear 🏋️‍♀️

Site institucional e e-commerce front-end para uma loja de roupas fitness femininas, desenvolvido com **HTML, CSS e JavaScript puro** (sem frameworks), seguindo abordagem **Mobile First**, Clean Code e boas práticas de acessibilidade (WCAG 2.2 AA).

## 🔗 Visão Geral

O projeto simula uma loja completa de moda fitness, com catálogo de produtos, carrinho de compras funcional (client-side), checkout, blog, cadastro de conta e alternância de tema claro/escuro com persistência de escolha.

## ✨ Funcionalidades

- Header responsivo com navegação, ícones de conta/carrinho e toggle de tema claro/escuro
- Menu lateral mobile (hambúrguer) com overlay e fechamento por clique fora ou em item
- Hero section responsiva com CTA principal
- Grid de categorias com filtro de produtos
- Vitrine de produtos em destaque com botão "Adicionar ao Carrinho"
- Seção de benefícios/diferenciais da marca
- Depoimentos de clientes em cards
- Formulário de newsletter com validação de email
- Botão flutuante de WhatsApp e botão de voltar ao topo
- Carrinho de compras com controle de quantidade e cálculo automático de total
- Checkout com formulário de entrega e forma de pagamento
- Cadastro de conta com validação de campos (nome, email, senha, confirmação e termos)
- Persistência de tema e contador de carrinho via `localStorage`
- Footer completo com contato, redes sociais e formas de pagamento

## 🛠️ Tecnologias

- HTML5 semântico
- CSS3 (Custom Properties, Flexbox, Grid, Mobile First)
- JavaScript (ES6+, sem dependências externas)

## 📁 Estrutura de Arquivos

- fitwear/
  ├── index.html # Página inicial
- (home) ├── catalogo.html # Catálogo de produtos com filtro por categoria
  ├── produto.html # Detalhes de um produto específico
  ├── carrinho.html # Carrinho de compras
  ├── checkout.html # Finalização da compra
  ├── blog.html # Blog da marca
  ├── cadastro.html # Cadastro de conta de usuário
  ├── styles.css # Estilos globais (todas as páginas)
  └── script.js # Lógica JavaScript (todas as páginas)

## 🎨 Tema Claro/Escuro

O tema é controlado via atributo `data-theme` na tag `<html>` e variáveis CSS (`:root`). A escolha do usuário é salva no `localStorage` e restaurada automaticamente em futuras visitas.

## ♿ Acessibilidade

- Skip link para pular direto ao conteúdo principal
- Uso de `aria-label`, `aria-expanded`, `aria-pressed` e `aria-live` onde necessário
- Contraste de cores adequado em ambos os temas
- Navegação funcional via teclado com foco visível

## 🚀 Como Executar

Não é necessária instalação de dependências. Basta clonar o repositório e abrir o `index.html` em um navegador.

## 📌 Próximos Passos

- Integração com backend/API real para autenticação e pedidos
- Persistência do carrinho por item (não apenas contador)
- Página de login complementar ao cadastro

## 📄 Licença

Projeto de estudo/portfólio, livre para uso e adaptação.

## 👨‍💻 Autor

### Diego Francisco da Silva

Desenvolvedor Front-End em formação e estudante de Engenharia de Software.

- **[LinkedIn](https://www.linkedin.com/in/diego-francisco-da-silva/)**: diego-francisco-da-silva
- **[GitHub](https://github.com/diegofranciscodasilva)**: diegofranciscodasilva
- **[Instagram](https://www.instagram.com/diego_francisco_da_silva/)**: @diego_francisco_da_silva
- **[Instagram](https://www.instagram.com/dev.software.web/)**: @dev.software.web
- **[Linktree](https://linktr.ee/diegofranciscodasilva)**: diegofranciscodasilva

---

Feito com ❤️ por Diego.
