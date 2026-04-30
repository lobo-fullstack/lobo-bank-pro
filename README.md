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

## 📁 Estrutura do Projeto

mini-bank-pro/
│
├── backend-java/
├── frontend/
├── php-admin/
├── database/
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

Abrir no navegador:

http://localhost:5173

ou abrir diretamente:

frontend/index.html

---

### 🛠️ Administração (PHP)

cd php-admin  
php -S localhost:8090  

Abrir:

http://localhost:8090

---

## 🔌 API Endpoints

Autenticação:
POST /api/auth/register  
POST /api/auth/login  

Conta:
GET /api/accounts/me  
POST /api/accounts/deposit  
POST /api/accounts/withdraw  
POST /api/accounts/transfer  

Transações:
GET /api/transactions  

Perfil:
PATCH /api/profile  

Admin:
GET /api/admin/customers  
GET /api/admin/accounts  
PATCH /api/admin/accounts/{id}/block  

---

## 🗄️ Base de Dados (H2)

Aceder:

http://localhost:8080/h2-console

Configuração:

JDBC URL: jdbc:h2:file:./data/minibankpro  
User: sa  
Password: (vazio)  

---

## 🎨 Interface

- Design moderno estilo banco digital  
- Layout responsivo  
- Dashboard com indicadores financeiros  
- Gráfico de movimentações  
- Interface intuitiva  

---

## 📌 Observações

O sistema utiliza H2 para facilitar a execução local sem necessidade de instalação de base de dados externa.

Para usar MySQL ou PostgreSQL, basta alterar:

backend-java/src/main/resources/application.properties

---

## 👨‍💻 Autor

Rafael Lobo  
Desenvolvedor Full Stack
