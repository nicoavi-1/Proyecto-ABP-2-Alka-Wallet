/* =========================================================
   Wallet Digital - main.js (jQuery)
   - Balance y movimientos en LocalStorage
   - Bootstrap alerts dinámicas
   - Lógica por página (login/menu/deposit/sendmoney/transactions)
   ========================================================= */

const LS = {
  BALANCE: 'balance',
  CONTACTOS: 'contactos',
  MOVIMIENTOS: 'movimientos'
};

// ---------- Helpers LocalStorage ----------
function initBalance(initialValue = 0) {
  if (localStorage.getItem(LS.BALANCE) === null) {
    localStorage.setItem(LS.BALANCE, String(initialValue));
  }
}
function getBalance() {
  return Number(localStorage.getItem(LS.BALANCE)) || 0;
}
function setBalance(newBalance) {
  const safe = Math.max(0, Number(newBalance) || 0);
  localStorage.setItem(LS.BALANCE, String(safe));
}
function formatCLP(n) {
  return 'CLP$' + Number(n || 0).toLocaleString('es-CL');
}

function getContactos() {
  return JSON.parse(localStorage.getItem(LS.CONTACTOS)) || [];
}
function setContactos(arr) {
  localStorage.setItem(LS.CONTACTOS, JSON.stringify(arr || []));
}

function getMovimientos() {
  return JSON.parse(localStorage.getItem(LS.MOVIMIENTOS)) || [];
}
function setMovimientos(arr) {
  localStorage.setItem(LS.MOVIMIENTOS, JSON.stringify(arr || []));
}

// ---------- Bootstrap Alerts (dinámicas) ----------
function showAlert(selector, message, type = 'success') {
  // type: success | danger | warning | info
  const $container = $(selector);
  if ($container.length === 0) return;

  const html = `
    <div class="alert alert-${type} alert-dismissible fade show" role="alert">
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
    </div>
  `;
  $container.html(html);
}

// ---------- Movimientos: registrar + límite 10 ----------
function registrarTransaccion({ descripcion, monto, tipo }) {
  const movimientos = getMovimientos();
  const tx = {
    fechaISO: new Date().toISOString(),
    descripcion,
    monto: Number(monto),
    tipo // 'deposito' | 'transferencia_enviada' | 'transferencia_recibida' | 'compra'
  };

  // más nuevo arriba
  movimientos.unshift(tx);

  // máximo 10, elimina antiguas
  if (movimientos.length > 10) movimientos.length = 10;

  setMovimientos(movimientos);
}

// ---------- Render saldo donde exista #balance ----------
function renderBalanceIfExists() {
  const $b = $('#balance');
  if ($b.length) $b.text(formatCLP(getBalance()));
}

// ---------- Util: texto legible de tipo ----------
function getTipoTransaccion(tipo) {
  const map = {
    compra: 'Compra',
    deposito: 'Depósito',
    transferencia_enviada: 'Transferencia enviada',
    transferencia_recibida: 'Transferencia recibida'
  };
  return map[tipo] || tipo;
}

// =========================================================
// ======================= INIT ============================
// =========================================================
$(function () {

  // ===== PROTECCIÓN DE RUTAS =====
  const protectedPages = ['menu.html', 'deposit.html', 'sendmoney.html', 'transactions.html'];
  const currentPage = window.location.pathname.split('/').pop();
  const isLogged = localStorage.getItem('isLogged') === 'true';

  // si está en una página protegida y NO está logueado => fuera
  if (protectedPages.includes(currentPage) && !isLogged) {
    window.location.href = 'login.html';
    return;
  }

  // ===== LOGIN (solo corre si existe el form) =====
  const $loginForm = $('#loginForm');

  if ($loginForm.length) {
    $loginForm.on('submit', function (e) {
      e.preventDefault();

      const user = $('#email').val().trim();     // input usuario (id=email)
      const pass = $('#password').val().trim();  // input password

      if (user === 'admin' && pass === '12345') {
        localStorage.setItem('isLogged', 'true');
        showAlert('#alert-container', 'Login exitoso. Redirigiendo al menú...', 'success');

        setTimeout(() => {
          window.location.href = 'menu.html';
        }, 800);
      } else {
        showAlert('#alert-container', 'Usuario o contraseña incorrectos.', 'danger');
      }
    });

    // clave: en login no cargamos el resto
    return;
  }

  // ===== INICIALIZACIÓN GENERAL (todas las páginas menos login) =====
  initBalance(0);
  renderBalanceIfExists();

  // ---------------- MENÚ (menu.html) ----------------
  $('#depositBtn').on('click', function (e) {
    e.preventDefault();
    showAlert('#alert-container', 'Redirigiendo a Depósitos...', 'info');
    setTimeout(() => (window.location.href = 'deposit.html'), 700);
  });

  $('#sendMoneyBtn').on('click', function (e) {
    e.preventDefault();
    showAlert('#alert-container', 'Redirigiendo a Enviar Dinero...', 'info');
    setTimeout(() => (window.location.href = 'sendmoney.html'), 700);
  });

  $('#transactionsBtn').on('click', function (e) {
    e.preventDefault();
    showAlert('#alert-container', 'Redirigiendo a Últimos Movimientos...', 'info');
    setTimeout(() => (window.location.href = 'transactions.html'), 700);
  });

  $('#logoutBtn').on('click', function (e) {
    e.preventDefault();
    showAlert('#alert-container', 'Cerrando sesión...', 'warning');
    localStorage.removeItem('isLogged');
    setTimeout(() => (window.location.href = 'login.html'), 700);
  });

  // ---------------- DEPÓSITO (deposit.html) ----------------
  $('#depositForm').on('submit', function (e) {
    e.preventDefault();

    const value = Number($('#amount').val());
    if (!Number.isFinite(value) || value <= 0) {
      showAlert('#alert-container', 'Ingresa un monto válido para depositar.', 'danger');
      return;
    }

    const newBalance = getBalance() + value;
    setBalance(newBalance);

    registrarTransaccion({ descripcion: 'Depósito', monto: value, tipo: 'deposito' });

    $('#deposit-info').removeClass('d-none').text(`Depositaste: ${formatCLP(value)}`);
    showAlert('#alert-container', `Depósito realizado con éxito. Nuevo saldo: ${formatCLP(newBalance)}`, 'success');

    setTimeout(() => {
      window.location.href = 'menu.html';
    }, 2000);
  });

  // ---------------- SENDMONEY (sendmoney.html) ----------------
  $('#toggleAddContact').on('click', function (e) {
    e.preventDefault();
    $('#addContactPanel').slideDown(200);
  });

  $('#cancelAddContact').on('click', function (e) {
    e.preventDefault();
    $('#addContactForm')[0]?.reset();
    $('#addContactPanel').slideUp(200);
  });

  function renderContactos(filter = '') {
    const $list = $('#contactsList');
    if ($list.length === 0) return;

    const contactos = getContactos();
    const q = filter.trim().toLowerCase();

    const filtrados = contactos
      .map((c, idx) => ({ ...c, __idx: idx }))
      .filter((c) => {
        if (!q) return true;
        const texto = `${c.nombreyapellido} ${c.alias} ${c.rut} ${c.bank}`.toLowerCase();
        return texto.includes(q);
      });

    $list.empty();

    if (filtrados.length === 0) {
      $list.html('<div class="text-center text-muted">No hay contactos guardados.</div>');
      $('#sendMoneySubmit').addClass('d-none');
      $('#selectedContact').text('Ninguno');
      $list.data('selected', null);
      return;
    }

    filtrados.forEach((c) => {
      $list.append(`
        <button type="button"
          class="list-group-item list-group-item-action contact-item"
          data-index="${c.__idx}">
          <div class="fw-bold">${c.nombreyapellido}</div>
          <div class="small text-muted">Alias: ${c.alias} | RUT: ${c.rut}</div>
          <div class="small text-muted">Banco: ${c.bank}</div>
        </button>
      `);
    });
  }

  if ($('#contactsList').length) {
    renderBalanceIfExists();
    renderContactos('');

    $('#searchContact').on('input', function () {
      renderContactos($(this).val());
    });

    $('#contactsList').on('click', '.contact-item', function () {
      const idx = Number($(this).data('index'));
      $('#contactsList .contact-item').removeClass('active');
      $(this).addClass('active');

      const c = getContactos()[idx];
      $('#contactsList').data('selected', idx);
      $('#selectedContact').text(c ? `${c.nombreyapellido} (${c.alias})` : 'Ninguno');

      $('#sendMoneySubmit').removeClass('d-none').hide().fadeIn(150);
    });

    $('#addContactForm').on('submit', function (e) {
      e.preventDefault();

      const nombreyapellido = $('#nombreyapellido').val().trim();
      const rut = $('#RUT').val().trim();
      const alias = $('#alias').val().trim();
      const bank = $('#bank').val();

      if (!nombreyapellido || !rut || !alias || !bank) {
        showAlert('#alert-container', 'Completa todos los campos del contacto.', 'danger');
        return;
      }

      const rutRegex = /^[0-9]{7,8}-[0-9Kk]$/;
      if (!rutRegex.test(rut)) {
        showAlert('#alert-container', 'RUT inválido. Usa formato 12345678-9 o 12345678-K.', 'danger');
        return;
      }

      const contactos = getContactos();
      contactos.push({ nombreyapellido, rut, alias, bank });
      setContactos(contactos);

      showAlert('#alert-container', 'Contacto guardado con éxito.', 'success');

      this.reset();
      $('#addContactPanel').slideUp(200);
      renderContactos($('#searchContact').val() || '');
    });

    $('#sendMoneyForm').on('submit', function (e) {
      e.preventDefault();

      const selectedIdx = $('#contactsList').data('selected');
      const value = Number($('#amount').val());

      if (selectedIdx === null || selectedIdx === undefined) {
        showAlert('#alert-container', 'Selecciona un contacto antes de enviar dinero.', 'danger');
        return;
      }

      if (!Number.isFinite(value) || value <= 0) {
        showAlert('#alert-container', 'Ingresa un monto válido para transferir.', 'danger');
        return;
      }

      const current = getBalance();
      if (current - value < 0) {
        showAlert('#alert-container', 'Fondos insuficientes. No puedes quedar bajo 0.', 'danger');
        return;
      }

      const destinatario = getContactos()[selectedIdx];

      setBalance(current - value);
      registrarTransaccion({
        descripcion: `Transferencia a ${destinatario.nombreyapellido}`,
        monto: value,
        tipo: 'transferencia_enviada'
      });

      renderBalanceIfExists();

      $('#transfer-info').removeClass('d-none')
        .text(`Transferencia exitosa a ${destinatario.nombreyapellido} por ${formatCLP(value)}.`);

      showAlert('#alert-container', 'Transferencia realizada con éxito.', 'success');
      $('#sendMoneySubmit').addClass('d-none');
      $('#amount').val('');
    });
  }

  // ---------------- TRANSACTIONS (transactions.html) ----------------
  function mostrarUltimosMovimientos(filtro = 'todos') {
    const $tbody = $('#transactionsBody');
    if ($tbody.length === 0) return;

    const movimientos = getMovimientos();

    const filtrados = movimientos.filter((m) => {
      if (filtro === 'todos') return true;
      return m.tipo === filtro;
    });

    $tbody.empty();

    if (filtrados.length === 0) {
      $tbody.html(`
        <tr>
          <td colspan="4" class="text-center text-muted">No hay transacciones para el filtro seleccionado.</td>
        </tr>
      `);
      return;
    }

    filtrados.forEach((tx) => {
      const fechaTexto = new Date(tx.fechaISO).toLocaleString('es-CL');
      $tbody.append(`
        <tr>
          <td>${fechaTexto}</td>
          <td>${tx.descripcion}</td>
          <td>${formatCLP(tx.monto)}</td>
          <td>${getTipoTransaccion(tx.tipo)}</td>
        </tr>
      `);
    });
  }

  if ($('#transactionsBody').length) {
      mostrarUltimosMovimientos('todos');
    $('#filterTipo').on('change', function () {
      mostrarUltimosMovimientos($(this).val());
    });
  }
});
