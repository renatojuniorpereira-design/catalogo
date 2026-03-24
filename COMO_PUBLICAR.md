# Como Publicar no GitHub Pages (GRÁTIS)

## Passo a Passo

### 1. Criar conta no GitHub
Se você ainda não tem conta:
1. Acesse: https://github.com
2. Clique em "Sign up"
3. Siga os passos para criar sua conta

### 2. Criar um novo repositório
1. Clique no botão **"+"** no canto superior direito
2. Clique em **"New repository"**
3. Em "Repository name" coloque: `catalogo`
4. Deixe como **"Public"**
5. Clique em **"Create repository"**

### 3. Fazer upload dos arquivos
1. Na página do repositório, clique em **"uploading an existing file"**
2. Arraste TODOS estes arquivos para lá:
   - `index.html`
   - `admin.html`
   - `app.js`
   - `config.js`
   - `manifest.json`
   - `banner.png`
   - `logo.png`
3. Clique em **"Commit changes"**

### 4. Ativar o GitHub Pages
1. Vá em **"Settings"** (aba superior)
2. No menu lateral, clique em **"Pages"**
3. Em "Source", selecione **"main"** e **"/ (root)"**
4. Clique em **"Save"**
5. Aguarde 2-3 minutos

### 5. Pronto! Seu link será:
```
https://SEU_USUARIO.github.io/catalogo
```

Exemplo: Se seu usuário é "baianoutilidades", o link será:
```
https://baianoutilidades.github.io/catalogo
```

---

## Acessos

### Catálogo (para clientes):
```
https://SEU_USUARIO.github.io/catalogo
```

### Admin (para você):
```
https://SEU_USUARIO.github.io/catalogo/admin.html
```
**Senha padrão:** `baiano2024`

⚠️ **IMPORTANTE:** Mude a senha no arquivo `config.js` antes de publicar!

---

## Como atualizar produtos depois?

### Opção 1: Pelo próprio site
1. Acesse `admin.html` no link online
2. Digite a senha
3. Adicione/edite produtos
4. Os dados ficam salvos no navegador de cada visitante

### Opção 2: Exportar/Importar
1. Configure tudo no seu computador
2. No admin, vá em "Exportar/Importar"
3. Clique "Baixar Dados (JSON)"
4. Mande esse arquivo para quem precisar importar

---

## Dicas

- O link do catálogo é o que você envia para os clientes
- O link do admin é secreto, só você deve saber
- Os produtos que você adicionar ficam salvos no localStorage
- Cada navegador/dispositivo tem seus próprios dados

---

## Precisa de ajuda?
Entre em contato ou pesquise "GitHub Pages tutorial" no YouTube!
