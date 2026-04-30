const API = "http://localhost:8080/api";

let token = localStorage.getItem("token") || "";
let state = { account: null, customer: null, transactions: [] };
let chartInstance = null;

const $ = (q) => document.querySelector(q);
const money = (v) => Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const dateBR = (v) => v ? new Date(v).toLocaleString("pt-BR") : "-";

async function api(path, opt = {}) {
  opt.headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: "Bearer " + token } : {}),
    ...(opt.headers || {})
  };

  const res = await fetch(API + path, opt);
  const data = await res.json().catch(() => ({}));

  if (!res.ok) throw new Error(data.message || data.error || "Erro na operação");
  return data;
}

function toast(text, type = "success") {
  const old = $(".toast");
  if (old) old.remove();

  const div = document.createElement("div");
  div.className = "toast";
  if (type === "error") div.style.background = "linear-gradient(135deg,#ef4444,#f97316)";
  div.textContent = text;
  document.body.appendChild(div);
  setTimeout(() => div.remove(), 2800);
}

function auth() {
  document.body.innerHTML = `<div id="app"></div>`;
  $("#app").innerHTML = `
    <section class="auth">
      <div class="hero">
        <div class="logoBig">MB</div>
        <h1>lobo Bank</h1>
        <p>Soluções financeiras inteligentes para gestão completa da sua conta.
Segurança, agilidade e controle em um só lugar.</p>

        <div class="heroCards">
          <div class="heroMini"><strong>Conta completa</strong><span>Gerencie saldo, pagamentos e transferências com segurança..</span></div>
          <div class="heroMini"><strong>Visão financeira</strong><span>Acompanhe movimentações e desempenho em tempo real.</span></div>
          <div class="heroMini"><strong>Controle administrativo</strong><span>Gerencie contas, usuários e permissões.</span></div>
        </div>
      </div>

      <div class="authCard">
        <div class="tabs">
          <button id="tabLogin" class="active" onclick="showLogin()">Entrar</button>
          <button id="tabRegister" onclick="showRegister()">Cadastrar</button>
        </div>
        <div id="form"></div>
      </div>
    </section>
  `;
  showLogin();
}

function activeTab(tab) {
  $("#tabLogin")?.classList.toggle("active", tab === "login");
  $("#tabRegister")?.classList.toggle("active", tab === "register");
}

function field(label, id, type = "text", value = "", extra = "") {
  return `<div><label for="${id}">${label}</label><input id="${id}" type="${type}" value="${value}" ${extra}></div>`;
}

function showLogin() {
  activeTab("login");
  $("#form").innerHTML = `
    <h2>Bem-vindo de volta</h2>
    <div class="hint">Usuário teste: <b>rafael@minibank.com</b> / <b>1234</b></div>
    <div class="form">
      ${field("E-mail", "email", "email", "rafael@minibank.com")}
      ${field("Senha", "password", "password", "1234")}
      <button class="btn primary" onclick="login()">Entrar agora</button>
      <div id="msg"></div>
    </div>
  `;
}

function showRegister() {
  activeTab("register");
  $("#form").innerHTML = `
    <h2>Crie sua conta digital</h2>
    <div class="hint">Preencha seus dados para iniciar sua jornada financeira.</div>
    <div class="form grid">
      ${field("Nome completo", "fullName")}
      ${field("CPF", "cpf")}
      ${field("E-mail", "regEmail", "email")}
      ${field("Telefone", "phone")}
      ${field("Senha", "regPassword", "password")}
      ${field("Data de nascimento", "birthDate", "date")}
      <div style="grid-column:1/-1">${field("Endereço", "address")}</div>
      <div>
        <label>Tipo de conta</label>
        <select id="accountType"><option value="CORRENTE">Conta corrente</option><option value="POUPANCA">Poupança</option><option value="POUPANÇA">Poupança</option></select>
      </div>
    </div>
    <br>
    <button class="btn primary" onclick="register()">Cadastrar e entrar</button>
    <div id="msg"></div>
  `;
}

async function login() {
  try {
    const data = await api("/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email: $("#email").value.trim(),
        password: $("#password").value
      })
    });

    token = data.token;
    localStorage.setItem("token", token);
    toast("Acesso autorizado.");
    await app();
  } catch (e) {
    $("#msg").innerHTML = `<div class="msg">${e.message}</div>`;
  }
}

async function register() {
  try {
    const body = {
      fullName: $("#fullName").value.trim(),
      cpf: $("#cpf").value.trim(),
      email: $("#regEmail").value.trim(),
      phone: $("#phone").value.trim(),
      password: $("#regPassword").value,
      address: $("#address").value.trim(),
      birthDate: $("#birthDate").value,
      accountType: $("#accountType").value
    };

    const data = await api("/auth/register", { method: "POST", body: JSON.stringify(body) });
    token = data.token;
    localStorage.setItem("token", token);
    toast("Conta criada com sucesso.");
    await app();
  } catch (e) {
    $("#msg").innerHTML = `<div class="msg">${e.message}</div>`;
  }
}

async function load() {
  state = await api("/accounts/me");
  state.transactions = state.transactions || [];
}

function icon(tab) {
  return {
    Dashboard: "📊",
    Depósito: "⬇️",
    Saque: "⬆️",
    Transferência: "🔁",
    Extrato: "📄",
    Perfil: "👤",
    Admin: "🛡️"
  }[tab] || "•";
}

function shell(content, tab = "Dashboard") {
  const customer = state.customer || {};
  const initial = (customer.fullName || "Cliente").trim()[0] || "C";

  $("#app").innerHTML = `
    <div class="layout">
      <aside class="sidebar">
        <div class="brand">
          <div class="brandIcon">MB</div>
          <div>
            <h2>Lobo Bank</h2>
            <p>Digital Banking</p>
          </div>
        </div>

        <nav class="nav">
          ${["Dashboard", "Depósito", "Saque", "Transferência", "Extrato", "Perfil", "Admin"].map(x =>
            `<button class="${x === tab ? "on" : ""}" onclick="page('${x}')"><span>${icon(x)}</span>${x}</button>`
          ).join("")}
        </nav>

        <div class="sidebarUser">
          <div class="avatar">${initial}</div>
          <div>
            <strong>${customer.fullName || "Cliente"}</strong>
            <p style="margin:3px 0 0;color:rgba(255,255,255,.65);font-size:13px">${customer.email || ""}</p>
          </div>
        </div>
      </aside>

      <main class="content">
        <div class="topbar">
          <div>
            <p class="eyebrow">Banco digital</p>
            <h1>${tab}</h1>
            <p>Olá, ${customer.fullName || "Cliente"}. Gerencie sua conta com segurança.</p>
          </div>
          <div class="actionsTop">
            <button class="btn" onclick="page('Depósito')">Depositar</button>
            <button class="btn primary" onclick="page('Transferência')">Transferir</button>
            <button class="btn danger" onclick="logout()">Sair</button>
          </div>
        </div>

        ${content}
      </main>
    </div>
  `;
}

async function page(tab) {
  try {
    await load();
  } catch (e) {
    localStorage.clear();
    token = "";
    auth();
    return;
  }

  const a = state.account || {};
  const c = state.customer || {};
  const tx = state.transactions || [];

  if (tab === "Dashboard") {
    shell(`
      <section class="cardGrid">
        <div class="card balanceCard">
          <h3>Saldo disponível</h3>
          <div class="money">${money(a.balance)}</div>
          <div class="sub">Disponível para saque e transferência</div>
        </div>
        <div class="card">
          <h3>Número da conta</h3>
          <div class="accountNumber">${a.number || "-"}</div>
          <div class="sub">Agência ${a.agency || "0001"} • ${a.type || "CORRENTE"}</div>
        </div>
        <div class="card">
          <h3>Status da conta</h3>
          <div class="accountNumber">${a.blocked ? "Bloqueada" : "Ativa"}</div>
          <span class="pill ${a.blocked ? "danger" : ""}">${a.blocked ? "Operações bloqueadas" : "Conta liberada"}</span>
        </div>
      </section>

      <section class="grid2">
        <div class="panel">
          <div class="panelHeader">
            <h2>Movimentações</h2>
            <span class="sub">Últimos lançamentos</span>
          </div>
          <canvas id="chart" height="130"></canvas>
        </div>

        <div class="panel">
          <div class="panelHeader">
            <h2>Últimas transações</h2>
            <span class="sub">Resumo rápido</span>
          </div>
          ${tx.length ? `<div class="quickList">${tx.slice(0, 6).map(txItem).join("")}</div>` : `<div class="empty">Nenhuma movimentação ainda.</div>`}
        </div>
      </section>
    `, tab);
    drawChart(tx);
  }

  if (tab === "Depósito") {
    shell(actionForm("Depósito", "Informe o valor que deseja adicionar à conta.", "deposit", "Depositar"), tab);
  }

  if (tab === "Saque") {
    shell(actionForm("Saque", "O sistema bloqueia saque maior que o saldo disponível.", "withdraw", "Sacar"), tab);
  }

  if (tab === "Transferência") {
    shell(`
      <section class="panel actionPage">
        <h2>Transferência bancária</h2>
        <p class="sub">Transfira para outra conta cadastrada no MiniBank Pro.</p>
        <br>
        <div class="formCard">
          <div><label>Conta de destino</label><input id="target" placeholder="Ex: 10002-5"></div>
          <div><label>Valor</label><input id="amount" type="number" min="0" step="0.01" placeholder="0,00"></div>
          <div><label>Descrição</label><input id="desc" placeholder="Ex: pagamento, ajuda, transferência"></div>
          <button class="btn primary" onclick="transfer()">Confirmar transferência</button>
          <div id="msg"></div>
        </div>
      </section>
    `, tab);
  }

  if (tab === "Extrato") {
    shell(`
      <section class="panel">
        <div class="panelHeader">
          <h2>Extrato completo</h2>
          <span class="sub">${tx.length} lançamento(s)</span>
        </div>
        <div class="filters">
          <select id="filterType" onchange="renderTable()">
            <option value="">Todos os tipos</option>
            <option value="DEPÓSITO">Depósito</option>
            <option value="SAQUE">Saque</option>
            <option value="TRANSFERÊNCIA ENVIADA">Transferência enviada</option>
            <option value="TRANSFERÊNCIA RECEBIDA">Transferência recebida</option>
          </select>
          <input id="filterStart" type="date" onchange="renderTable()">
          <input id="filterEnd" type="date" onchange="renderTable()">
        </div>
        <div id="table"></div>
      </section>
    `, tab);
    renderTable();
  }

  if (tab === "Perfil") {
    shell(`
      <section class="panel actionPage">
        <h2>Perfil do cliente</h2>
        <p class="sub">Atualize seus dados de contato.</p>
        <br>
        <div class="form grid">
          <div><label>Nome completo</label><input value="${escapeHtml(c.fullName || "")}" disabled></div>
          <div><label>CPF</label><input value="${escapeHtml(c.cpf || "")}" disabled></div>
          <div><label>E-mail</label><input id="emailProfile" value="${escapeHtml(c.email || "")}"></div>
          <div><label>Telefone</label><input id="phoneProfile" value="${escapeHtml(c.phone || "")}"></div>
          <div style="grid-column:1/-1"><label>Endereço</label><input id="addressProfile" value="${escapeHtml(c.address || "")}"></div>
        </div>
        <br>
        <button class="btn primary" onclick="saveProfile()">Salvar alterações</button>
        <div id="msg"></div>
      </section>
    `, tab);
  }

  if (tab === "Admin") {
    await adminPage(tab);
  }
}

function actionForm(title, subtitle, action, button) {
  return `
    <section class="panel actionPage">
      <h2>${title}</h2>
      <p class="sub">${subtitle}</p>
      <br>
      <div class="formCard">
        <div><label>Valor</label><input id="amount" type="number" min="0" step="0.01" placeholder="0,00"></div>
        <button class="btn primary" onclick="moneyAction('${action}')">${button}</button>
        <div id="msg"></div>
      </div>
    </section>
  `;
}

function txItem(t) {
  const positive = String(t.type || "").includes("RECEBIDA") || String(t.type || "").includes("DEP");
  return `
    <div class="txItem">
      <div class="txLeft">
        <div class="txIcon">${positive ? "↘" : "↗"}</div>
        <div>
          <div class="txTitle">${escapeHtml(t.type || "Movimentação")}</div>
          <div class="txDesc">${dateBR(t.createdAt)} • ${escapeHtml(t.description || "-")}</div>
        </div>
      </div>
      <div class="${positive ? "positive" : "negative"}">${positive ? "+" : "-"} ${money(t.amount)}</div>
    </div>
  `;
}

async function moneyAction(action) {
  try {
    const amount = Number($("#amount").value);
    if (!amount || amount <= 0) throw new Error("Informe um valor válido.");

    await api("/accounts/" + action, {
      method: "POST",
      body: JSON.stringify({ amount })
    });

    toast(action === "deposit" ? "Depósito realizado." : "Saque realizado.");
    await page("Dashboard");
  } catch (e) {
    $("#msg").innerHTML = `<div class="msg">${e.message}</div>`;
  }
}

async function transfer() {
  try {
    const amount = Number($("#amount").value);
    if (!$("#target").value.trim()) throw new Error("Informe a conta de destino.");
    if (!amount || amount <= 0) throw new Error("Informe um valor válido.");

    await api("/accounts/transfer", {
      method: "POST",
      body: JSON.stringify({
        targetAccountNumber: $("#target").value.trim(),
        amount,
        description: $("#desc").value.trim() || "Transferência"
      })
    });

    toast("Transferência realizada.");
    await page("Dashboard");
  } catch (e) {
    $("#msg").innerHTML = `<div class="msg">${e.message}</div>`;
  }
}

async function saveProfile() {
  try {
    await api("/profile", {
      method: "PATCH",
      body: JSON.stringify({
        email: $("#emailProfile").value.trim(),
        phone: $("#phoneProfile").value.trim(),
        address: $("#addressProfile").value.trim()
      })
    });

    toast("Perfil atualizado.");
    await page("Perfil");
  } catch (e) {
    $("#msg").innerHTML = `<div class="msg">${e.message}</div>`;
  }
}

function renderTable() {
  const type = $("#filterType")?.value || "";
  const start = $("#filterStart")?.value || "";
  const end = $("#filterEnd")?.value || "";

  let arr = [...(state.transactions || [])];

  if (type) arr = arr.filter(t => t.type === type);
  if (start) arr = arr.filter(t => String(t.createdAt || "").slice(0, 10) >= start);
  if (end) arr = arr.filter(t => String(t.createdAt || "").slice(0, 10) <= end);

  if (!arr.length) {
    $("#table").innerHTML = `<div class="empty">Nenhuma movimentação encontrada.</div>`;
    return;
  }

  $("#table").innerHTML = `
    <table>
      <thead>
        <tr><th>Data</th><th>Tipo</th><th>Valor</th><th>Descrição</th></tr>
      </thead>
      <tbody>
        ${arr.map(t => `
          <tr>
            <td>${dateBR(t.createdAt)}</td>
            <td><span class="pill">${escapeHtml(t.type || "-")}</span></td>
            <td><strong>${money(t.amount)}</strong></td>
            <td>${escapeHtml(t.description || "-")}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

function drawChart(tx) {
  const canvas = $("#chart");
  if (!canvas) return;

  if (chartInstance) chartInstance.destroy();

  const ordered = [...tx].reverse().slice(-10);
  const labels = ordered.map((t, i) => t.createdAt ? new Date(t.createdAt).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" }) : i + 1);
  const values = ordered.map(t => Number(t.amount || 0));

  chartInstance = new Chart(canvas, {
    type: "line",
    data: {
      labels: labels.length ? labels : ["Sem dados"],
      datasets: [{
        label: "Movimentações",
        data: values.length ? values : [0],
        tension: 0.42,
        fill: true,
        borderWidth: 3,
        borderColor: "#18C982",
        backgroundColor: "rgba(24,201,130,.14)",
        pointRadius: 5,
        pointBackgroundColor: "#0B6FFB"
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        y: { ticks: { callback: v => "R$ " + v }, grid: { color: "rgba(8,32,63,.08)" } },
        x: { grid: { display: false } }
      }
    }
  });
}

async function adminPage(tab) {
  try {
    const customers = await api("/admin/customers");
    const accounts = await api("/admin/accounts");

    shell(`
      <section class="cardGrid">
        <div class="card"><h3>Clientes cadastrados</h3><div class="money">${customers.length}</div><div class="sub">Base local do sistema</div></div>
        <div class="card"><h3>Contas bancárias</h3><div class="money">${accounts.length}</div><div class="sub">Corrente e poupança</div></div>
        <div class="card"><h3>API Java</h3><span class="pill">ONLINE</span><div class="sub" style="margin-top:14px">Spring Boot ativo</div></div>
      </section>

      <section class="panel">
        <div class="panelHeader">
          <h2>Gestão de contas</h2>
          <span class="sub">Bloqueio e desbloqueio</span>
        </div>
        <table>
          <thead><tr><th>Cliente</th><th>Conta</th><th>Saldo</th><th>Status</th><th>Ação</th></tr></thead>
          <tbody>
            ${accounts.map(a => `
              <tr>
                <td>${escapeHtml(a.customer?.fullName || "-")}</td>
                <td>${escapeHtml(a.number || "-")}</td>
                <td><strong>${money(a.balance)}</strong></td>
                <td><span class="pill ${a.blocked ? "danger" : ""}">${a.blocked ? "Bloqueada" : "Ativa"}</span></td>
                <td><button class="btn" onclick="toggleAccount(${a.id})">Bloq/Desbloq</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </section>
    `, tab);
  } catch (e) {
    shell(`<section class="panel"><h2>Admin indisponível</h2><div class="msg">${e.message}</div></section>`, tab);
  }
}

async function toggleAccount(id) {
  try {
    await api("/admin/accounts/" + id + "/block", { method: "PATCH" });
    toast("Status da conta alterado.");
    await page("Admin");
  } catch (e) {
    toast(e.message, "error");
  }
}

function logout() {
  localStorage.clear();
  token = "";
  auth();
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

async function app() {
  if (!localStorage.getItem("token")) {
    auth();
    return;
  }

  token = localStorage.getItem("token");

  try {
    await page("Dashboard");
  } catch (e) {
    console.error(e);
    localStorage.clear();
    token = "";
    auth();
  }
}

app();
