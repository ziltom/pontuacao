#  Sistema de Usuários e Marketing de Indicação (Referral)

Este projeto é uma aplicação Fullstack desenvolvida para gerenciar cadastros de usuários com um diferencial: um sistema de pontos por indicação. Cada usuário possui um link único e, ao convidar novos membros, sua pontuação é atualizada automaticamente no banco de dados.

##  Funcionalidades
- **Cadastro de Usuários**: Registro completo com nome, email e senha.
- **Sistema de Referral**: Geração de link único baseado no email do usuário para convites.
- **Bonificação Automática**: Atribuição de pontos ao usuário que realizou a indicação assim que o convidado se cadastra.
- **Autenticação de Login**: Sistema de login funcional com validação direta no MySQL.
- **Busca de Perfil**: Endpoint para visualizar dados, link de convite e pontuação acumulada.

##  Tecnologias Utilizadas
- **Frontend**: React.js (Vite)
- **Backend**: Node.js + Express
- **Banco de Dados**: MySQL (utilizando a biblioteca `mysql2/promise`)
- **Comunicação**: CORS para integração entre o Front e o Back

## 🗄️ Estrutura do Banco de Dados (SQL)
Para que o projeto funcione, crie o banco de dados e a tabela utilizando o script abaixo:

```sql
CREATE DATABASE projeto_usuarios;
USE projeto_usuarios;

CREATE TABLE Usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(100) NOT NULL,
    pontos INT DEFAULT 0,
    link VARCHAR(255) NOT NULL,
    indica_id INT NULL
);
```

##  Como Configurar o Projeto
Clonar o repositório:

Bash
git clone [https://github.com/ziltom/NOME_DO_REPOSITORIO.git](https://github.com/ziltom/NOME_DO_REPOSITORIO.git)
Configurar o Backend:

Acesse a pasta do servidor.

No arquivo server.js, localize o objeto dbConfig e insira suas credenciais do MySQL (user e password).

Instale as dependências: npm install.

Inicie o servidor: node server.js (ou npm dev se configurado).

Configurar o Frontend:

Acesse a pasta do projeto React.

Instale as dependências: npm install.

Inicie a aplicação: npm run dev.

Desenvolvido com 💻 por Ziltom