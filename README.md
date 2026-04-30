# 💳 Lobo Bank Pro

Plataforma de banco digital desenvolvida para simular operações financeiras completas, com arquitetura full stack moderna e foco em organização, escalabilidade e experiência do utilizador.

---

## 🚀 Funcionalidades

- Autenticação de utilizadores (login e registo)
- Consulta de saldo em tempo real
- Depósito e levantamento (saque)
- Transferência entre contas
- Extrato de transações
- Atualização de perfil
- Dashboard com gráfico de movimentações
- Módulo administrativo (PHP)

---

## 🧩 Tecnologias Utilizadas

- Backend: Java 17 + Spring Boot  
- Base de dados: H2 (persistência local)  
- Frontend: HTML, CSS e JavaScript  
- Admin: PHP (módulo independente)  

---

## 📸 Preview do Sistema

### 🟣 Dashboard
![Dashboard](docs/dashboard.png)

---

### 🔐 Login / Cadastro
![Login](docs/login.png)

---

### 🏧 Saque
![Saque](docs/saque.png)

---

### 🔁 Transferência
![Transferencia](docs/transferencia.png)

---

### 👤 Perfil
![Perfil](docs/perfil.png)

---

## 📁 Estrutura do Projeto

mini-bank-pro/
│
├── backend-java/
├── frontend/
├── php-admin/
├── database/
├── docs/
│
├── README.md
├── rodar-backend.bat
├── rodar-frontend.bat
├── rodar-php.bat

---

## 🌐 Portas

Backend API: http://localhost:8080  
Frontend: http://localhost:5173  
Admin PHP: http://localhost:8090  
Console H2: http://localhost:8080/h2-console  

---

## 🔐 Utilizadores de Teste

Usuário 1  
Email: rafael@minibank.com  
Senha: 1234  

Usuário 2  
Email: cliente@minibank.com  
Senha: 1234  

Use os dois para testar transferências entre contas.

---

## ⚙️ Como Executar

### ▶️ Backend (Java)

rodar-backend.bat

ou

cd backend-java  
mvn spring-boot:run  

---

### 🌐 Frontend

rodar-frontend.bat

ou abrir:

frontend/index.html

---

### 🛠️ PHP (Admin)

cd php-admin  
php -S localhost:8090  

Acesse:

http://localhost:8090

---

## 🧪 Endpoints Principais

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

---

## 🗄️ Console H2

http://localhost:8080/h2-console

Configuração:

JDBC URL: jdbc:h2:file:./data/minibankpro  
User: sa  
Password: (vazio)  

---

## 🎨 Interface

- Design moderno com gradiente azul/verde  
- Dashboard com indicadores financeiros  
- Layout responsivo estilo banco digital  
- Navegação lateral intuitiva  
- Experiência focada no utilizador  

---

## ⚠️ Observação

O sistema utiliza H2 para facilitar execução local sem necessidade de instalar base de dados externa.

Para usar MySQL, basta alterar o application.properties no backend.

---

## 👨‍💻 Autor

Rafael Lobo  
Desenvolvedor Full Stack
