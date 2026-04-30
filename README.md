# MiniBank Pro

Sistema de mini banco digital criado para rodar localmente e postar no GitHub.

## Tecnologias

- Backend: Java 17 + Spring Boot
- Banco: H2 local em arquivo
- Frontend: HTML, CSS e JavaScript moderno
- PHP: módulo administrativo/institucional separado

## Estrutura

```txt
mini-bank-pro/
  backend-java/
  frontend/
  php-admin/
  database/
  README.md
  rodar-backend.bat
  rodar-frontend.bat
  rodar-php.bat
```

## Portas

- Backend Java: http://localhost:8080
- Frontend: http://localhost:5173
- PHP Admin: http://localhost:8090
- H2 Console: http://localhost:8080/h2-console

## Usuários de teste

```txt
E-mail: rafael@minibank.com
Senha: 1234

E-mail: cliente@minibank.com
Senha: 1234
```

Use esses dois usuários para testar transferência entre contas.

## Como rodar no Windows

### 1. Rodar backend Java

Entre na pasta raiz do projeto e dê dois cliques em:

```txt
rodar-backend.bat
```

Ou manualmente:

```bash
cd backend-java
mvn spring-boot:run
```

Aguarde aparecer que o Spring Boot iniciou na porta 8080.

### 2. Rodar frontend

Dê dois cliques em:

```txt
rodar-frontend.bat
```

Depois abra:

```txt
http://localhost:5173
```

Obs: este frontend usa Python apenas para servir os arquivos. Se não tiver Python, pode abrir o arquivo `frontend/index.html` direto no navegador.

### 3. Rodar PHP

O PHP é separado e opcional para o sistema principal.

```bash
cd php-admin
php -S localhost:8090
```

Depois abra:

```txt
http://localhost:8090
```

## Endpoints principais

```txt
POST  /api/auth/register
POST  /api/auth/login
GET   /api/accounts/me
POST  /api/accounts/deposit
POST  /api/accounts/withdraw
POST  /api/accounts/transfer
GET   /api/transactions
PATCH /api/profile
GET   /api/admin/customers
GET   /api/admin/accounts
PATCH /api/admin/accounts/{id}/block
```

## H2 Console

Acesse:

```txt
http://localhost:8080/h2-console
```

Configuração:

```txt
JDBC URL: jdbc:h2:file:./data/minibankpro
User: sa
Password: deixe vazio
```

## Visual esperado

- Tela de login com gradiente azul/verde
- Cadastro completo de cliente
- Dashboard com cards de saldo, conta e status
- Gráfico de movimentações
- Telas de depósito, saque, transferência, extrato, perfil e admin
- Design responsivo estilo banco digital

## Observação importante

O sistema foi configurado com H2 para rodar fácil. Assim você não precisa instalar MySQL agora.
Se quiser usar MySQL depois, altere o `application.properties` do backend.
