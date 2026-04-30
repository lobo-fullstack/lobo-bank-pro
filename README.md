# 💳 MiniBank Pro

Plataforma de banco digital desenvolvida para simular operações financeiras completas, com arquitetura full stack moderna e foco em organização, escalabilidade e experiência do utilizador.

---

## 🚀 Funcionalidades

- Autenticação de utilizadores (login e registo)
- Consulta de saldo em tempo real
- Depósito e levantamento
- Transferência entre contas
- Extrato de transações
- Atualização de perfil
- Painel administrativo (PHP)
- Dashboard com gráfico de movimentações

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

### 💰 Depósito
![Deposito](docs/deposito.png)

---

### 🏧 Saque
![Saque](docs/saque.png)

---

### 🔁 Transferência
![Transferencia](docs/transferencia.png)

---

### 📄 Extrato
![Extrato](docs/extrato.png)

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

---

## 🌐 Portas

Backend API: http://localhost:8080  
Frontend: http://localhost:5173  
Admin PHP: http://localhost:8090  
H2 Console: http://localhost:8080/h2-console  

---

## 🔐 Utilizadores de Teste

Email: rafael@minibank.com  
Senha: 1234  

Email: cliente@minibank.com  
Senha: 1234  

---

## ⚙️ Como Executar

### ▶️ Backend

rodar-backend.bat

ou

cd backend-java  
mvn spring-boot:run  

---

### 🌐 Frontend

rodar-frontend.bat

Abrir:

http://localhost:5173

---

### 🛠️ PHP

cd php-admin  
php -S localhost:8090  

Abrir:

http://localhost:8090

---

## 👨‍💻 Autor

Rafael Lobo  
Desenvolvedor Full Stack
