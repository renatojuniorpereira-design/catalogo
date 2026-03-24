# Baiano Utilidades - Catálogo Digital

Sistema de catálogo digital com painel administrativo para a loja Baiano Utilidades.

## 📁 Estrutura de Arquivos

```
/novo
├── index.html      → Catálogo do cliente
├── admin.html      → Painel administrativo
├── app.js          → JavaScript do catálogo
├── config.js       → Configurações da loja
├── manifest.json   → Configuração PWA
├── banner.png      → Banner da loja
├── logo.png        → Logo da loja
└── README.md       → Este arquivo
```

## 🚀 Como Usar

### Opção 1: Abrir direto no navegador
Basta dar duplo-clique no arquivo `index.html` para abrir o catálogo.

### Opção 2: Usar servidor local (recomendado)
Execute o arquivo `INICIAR_SERVIDOR.bat` e acesse:
- Catálogo: http://localhost:8000
- Admin: http://localhost:8000/admin.html

## ⚙️ Configuração

Edite o arquivo `config.js` para alterar:
- Nome da loja
- Número do WhatsApp
- Mensagem padrão

## 📱 Funcionalidades

### Catálogo (Cliente)
- ✅ Visualização de produtos por categoria
- ✅ Busca rápida de produtos
- ✅ Carrinho de compras
- ✅ Envio de pedido via WhatsApp
- ✅ Design responsivo (mobile-first)

### Painel Admin
- ✅ Cadastro de produtos (nome, preço, categoria, imagem)
- ✅ Cadastro de categorias com ícones
- ✅ Edição e exclusão de itens
- ✅ Exportar/Importar dados (backup)
- ✅ Limpar todos os dados

## 💾 Armazenamento

Os dados são salvos no **localStorage** do navegador.
- `catalogo_products` → Lista de produtos
- `catalogo_categories` → Lista de categorias
- `catalogo_cart` → Carrinho de compras

## 🔧 Personalização

### Alterar cores
As cores são definidas via Tailwind CSS com a paleta `brand`:
- `brand-500` → Cor principal (laranja)
- `brand-600` → Cor de hover

Para alterar, modifique o objeto `tailwind.config` no início de cada arquivo HTML.

### Alterar WhatsApp
Edite o número no arquivo `config.js`:
```javascript
whatsappNumber: '5511999999999'
```

## 📝 Backup

1. Acesse o painel admin
2. Vá em "Exportar/Importar"
3. Clique em "Baixar Dados (JSON)"
4. O arquivo `baiano-utilidades-dados.json` será baixado

Para restaurar, use "Selecionar Arquivo" e escolha o JSON.

---

**Desenvolvido com ❤️ para Baiano Utilidades**
