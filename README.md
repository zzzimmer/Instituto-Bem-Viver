# Instituto Bem Viver — Front-end

Protótipo em React (Vite + Tailwind CSS + React Router) montado a partir das telas em `instrucoes.txt`.

## Rodar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera a versão de produção em dist/
```

## Estrutura

```
src/
  main.jsx               ponto de entrada (BrowserRouter)
  App.jsx                rotas
  routes.js              itens do menu lateral e breadcrumbs do cabeçalho
  layouts/AppLayout.jsx  menu lateral recolhível + cabeçalho (todas as telas, menos o login)
  pages/                 uma tela por arquivo
  index.css              Tailwind + ajuste dos ícones Material Symbols
tailwind.config.js       tema do design (cores, fontes, espaçamentos, tipografia)
```

## Telas e rotas

| Rota | Tela |
|---|---|
| `/login` | Login |
| `/` | Painel Inicial |
| `/pacientes` | Listagem de Pacientes |
| `/pacientes/novo` | Cadastro de Paciente e Membro Familiar |
| `/pacientes/prontuario` | Prontuário do Paciente |
| `/enfermidades` | Enfermidades |
| `/estudos` | Estudo Socioeconômico |
| `/beneficios` | Benefícios |
| `/autorizacoes` | Autorização de Imagem e Som |
| `/doadores` | Doadores (PF/PJ) |
| `/doacoes` | Doações |
| `/campanhas` | Campanhas |
| `/relatorios` | Relatório de Pacientes |
| `/usuarios`, `/funcionarios` | Administração (abre na aba correspondente) |
| `/auxiliares` | Cadastros Auxiliares |

Os dados exibidos são os de exemplo do design (fixos no JSX). O próximo passo natural é ligar as telas a uma API.
