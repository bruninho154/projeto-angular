# Sistema de Produtos

Projeto Angular para gerenciamento de produtos, com autenticação JWT.

## Funcionalidades

- Login e criação de conta
- Listagem de produtos (protegida por AuthGuard)
- Visualização/edição de produto por ID

## Estrutura

```
src/app/
  login/             → Tela de login
  registro/          → Tela de criação de conta
  lista-produtos/    → Listagem de produtos
  editar-produto/    → Edição de produto
  models/
    produto.model.ts
    registro.model.ts
    login.model.ts
  services/
    produto.service.ts
    auth.service.ts
  guards/
    auth-guard.ts
```

## Como rodar

```bash
npm install
npm start
```
"# projeto-angular" 
