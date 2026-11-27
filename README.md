# 🌎 VivaBrasil - Viagens e Turismo (Full Stack)

Aplicação web Full Stack de turismo nacional com catálogo interativo de destinos brasileiros, API REST em Node.js/Express e persistência de contatos em banco de dados MySQL.

🔗 **Acesse a versão frontend online:** https://turismo-brasil-marcus.netlify.app

## ✨ Funcionalidades
* **Catálogo de Destinos:** Apresentação visual das principais regiões do Brasil (Sudeste, Nordeste, Sul e Norte).
* **Roteamento Dinâmico:** Página interna (`destino.html`) que carrega roteiros específicos via parâmetros de URL.
* **Formulário Integrado ao Banco de Dados:** Envio assíncrono (`fetch`) para a rota `POST /api/contatos` salvando os leads diretamente no MySQL.
* **API de Consulta:** Endpoint `GET /api/contatos` para listagem dos contatos cadastrados.

## 🛠️ Tecnologias Utilizadas
* **Frontend:** HTML5, CSS3 (Flexbox & Grid) e JavaScript (Fetch API & Query Strings)
* **Backend:** Node.js e Express
* **Banco de Dados:** MySQL (`banco.sql` incluso no repositório)

## 🚀 Como rodar localmente
1. Execute o script `banco.sql` no seu MySQL Workbench para criar o banco `vivabrasil_db`.
2. Configure sua senha do MySQL no arquivo `server.js`.
3. Instale as dependências com `npm install` e inicie o servidor com `node server.js`.
4. Acesse `http://localhost:3000` no navegador.
