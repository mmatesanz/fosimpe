/* FOSIMPE FleetOps — Prototype interactions */
(function () {
  'use strict';

  /* ── PAGE MAP ── */
  var pageLabels = {
    dashboard:      'Dashboard',
    vehiculos:      'Vehículos',
    remolques:      'Remolques',
    conductores:    'Conductores',
    documentacion:  'Documentación',
    mantenimiento:  'Mantenimiento',
    costes:         'Costes y TCO'
  };

  /* ── LOGIN ── */
  var loginBtn = document.getElementById('btn-login');
  if (loginBtn) {
    loginBtn.addEventListener('click', function (e) {
      e.preventDefault();
      document.getElementById('view-login').classList.remove('active');
      document.getElementById('view-app').classList.add('active');
      navigateTo('dashboard');
    });
  }

  /* ── NAVIGATION ── */
  function navigateTo(target) {
    document.querySelectorAll('.nav-item').forEach(function (n) {
      n.classList.toggle('active', n.dataset.page === target);
    });
    document.querySelectorAll('.page').forEach(function (p) {
      p.classList.toggle('active', p.id === 'page-' + target);
    });
    var title = document.getElementById('header-title');
    if (title) title.textContent = pageLabels[target] || target;
    window.scrollTo(0, 0);
  }

  document.querySelectorAll('.nav-item').forEach(function (item) {
    item.addEventListener('click', function () {
      var target = this.dataset.page;
      if (target) navigateTo(target);
    });
  });

  /* ── USER MENU ── */
  var userMenuBtn = document.getElementById('user-menu-btn');
  var userMenuDropdown = document.getElementById('user-menu-dropdown');

  function closeUserMenu() {
    if (userMenuDropdown) userMenuDropdown.classList.remove('open');
  }

  if (userMenuBtn && userMenuDropdown) {
    userMenuBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      userMenuDropdown.classList.toggle('open');
    });
    document.addEventListener('click', function (e) {
      if (!userMenuDropdown.contains(e.target)) closeUserMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeUserMenu();
    });
  }

  /* ── MODALS ── */
  function openModal(id) {
    var overlay = document.getElementById(id);
    if (overlay) overlay.classList.add('open');
  }

  function closeModal(overlay) {
    overlay.classList.remove('open');
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-overlay.open').forEach(closeModal);
  }

  document.querySelectorAll('[data-modal-overlay]').forEach(function (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeModal(overlay);
    });
    overlay.querySelectorAll('[data-modal-close]').forEach(function (btn) {
      btn.addEventListener('click', function () { closeModal(overlay); });
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAllModals();
  });

  var modalIds = { profile: 'modal-profile', settings: 'modal-settings', help: 'modal-help' };

  document.querySelectorAll('[data-menu-action]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var action = this.dataset.menuAction;
      closeUserMenu();
      if (modalIds[action]) openModal(modalIds[action]);
    });
  });

  var logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
      closeUserMenu();
      openModal('modal-logout');
    });
  }

  var confirmLogoutBtn = document.getElementById('confirm-logout-btn');
  if (confirmLogoutBtn) {
    confirmLogoutBtn.addEventListener('click', function () {
      closeAllModals();
      document.getElementById('view-app').classList.remove('active');
      document.getElementById('view-login').classList.add('active');
    });
  }

  document.querySelectorAll('[data-action="edit-profile"], [data-action="change-password"], [data-action="save-settings"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var msgs = {
        'edit-profile':    'Editar perfil: formulario de datos personales y carné.',
        'change-password': 'Cambiar contraseña: se enviará un enlace de restablecimiento al email registrado.',
        'save-settings':   'Preferencias guardadas correctamente.'
      };
      alert('[Demo] ' + msgs[this.dataset.action]);
      if (this.dataset.action === 'save-settings') closeAllModals();
    });
  });

  /* ── VEHICLE DATA ── */
  var vehicles = {
    '4832LMC': {
      matricula: '4832 LMC', vin: 'XLR0000050J432100', marca: 'DAF', modelo: 'XF 480',
      anno: '2021', kms: '412.450 km', estado: 'Activo', estadoBadge: 'b-green',
      conductor: 'Luis Martín', remolque: 'R-2941-BBR',
      itv: '15/07/2026', mant: '12/06/2026', cpm: '0,76 €/km',
      delegacion: 'Madrid Norte', combustible: 'Diésel', potencia: '480 CV',
      mantMes: '620 €', mantAnual: '5.380 €'
    },
    '7291KRT': {
      matricula: '7291 KRT', vin: 'YV2AS01AXX1134521', marca: 'Volvo', modelo: 'FH 500',
      anno: '2020', kms: '387.210 km', estado: 'En ruta', estadoBadge: 'b-blue',
      conductor: 'Ana Torres', remolque: 'R-1830-CCM',
      itv: '03/11/2026', mant: '28/07/2026', cpm: '0,81 €/km',
      delegacion: 'Barcelona', combustible: 'Diésel', potencia: '500 CV',
      mantMes: '410 €', mantAnual: '4.120 €'
    },
    '9184MBN': {
      matricula: '9184 MBN', vin: 'WDB9634031L378265', marca: 'Mercedes', modelo: 'Actros 1845',
      anno: '2019', kms: '521.830 km', estado: 'En taller', estadoBadge: 'b-orange',
      conductor: 'Carlos Benítez', remolque: '—',
      itv: '22/09/2026', mant: 'En taller', cpm: '0,94 €/km',
      delegacion: 'Sevilla', combustible: 'Diésel', potencia: '450 CV',
      mantMes: '1.180 €', mantAnual: '9.640 €'
    },
    '6410JPV': {
      matricula: '6410 JPV', vin: 'YS2R4X20001890432', marca: 'Scania', modelo: 'R450',
      anno: '2022', kms: '298.760 km', estado: 'Pendiente ITV', estadoBadge: 'b-red',
      conductor: 'Javier Ortega', remolque: 'R-4822-KLT',
      itv: '01/06/2026', mant: '15/08/2026', cpm: '0,79 €/km',
      delegacion: 'Valencia', combustible: 'Diésel', potencia: '450 CV',
      mantMes: '362 €', mantAnual: '3.890 €'
    },
    '2037LHZ': {
      matricula: '2037 LHZ', vin: 'WMA06XZZ0NM765234', marca: 'MAN', modelo: 'TGX 18.480',
      anno: '2023', kms: '445.120 km', estado: 'Disponible', estadoBadge: 'b-gray',
      conductor: 'Mohamed El Amrani', remolque: '—',
      itv: '18/12/2026', mant: '30/09/2026', cpm: '0,82 €/km',
      delegacion: 'Madrid Sur', combustible: 'Diésel', potencia: '480 CV',
      mantMes: '290 €', mantAnual: '2.760 €'
    },
    '3851PQR': {
      matricula: '3851 PQR', vin: 'VF6YFMKJD0N412876', marca: 'Renault', modelo: 'T 480',
      anno: '2023', kms: '201.340 km', estado: 'En ruta', estadoBadge: 'b-blue',
      conductor: 'Raúl García', remolque: 'R-6641-MPW',
      itv: '08/03/2027', mant: '20/08/2026', cpm: '0,78 €/km',
      delegacion: 'Sevilla', combustible: 'Diésel', potencia: '480 CV',
      mantMes: '180 €', mantAnual: '1.950 €'
    },
    '1274UVC': {
      matricula: '1274 UVC', vin: 'ZFAE4X20001765230', marca: 'Iveco', modelo: 'S-Way 480',
      anno: '2022', kms: '332.800 km', estado: 'Disponible', estadoBadge: 'b-gray',
      conductor: 'Sin asignar', remolque: '—',
      itv: '14/11/2026', mant: '05/07/2026', cpm: '0,80 €/km',
      delegacion: 'Barcelona', combustible: 'Diésel', potencia: '480 CV',
      mantMes: '340 €', mantAnual: '3.410 €'
    },
    '8923GKF': {
      matricula: '8923 GKF', vin: 'YV2AS01A8X1277643', marca: 'Volvo', modelo: 'FH 460',
      anno: '2020', kms: '478.200 km', estado: 'En taller', estadoBadge: 'b-orange',
      conductor: 'Patricia Sánchez', remolque: '—',
      itv: '21/10/2026', mant: 'En taller', cpm: '0,88 €/km',
      delegacion: 'Madrid Norte', combustible: 'Diésel', potencia: '460 CV',
      mantMes: '980 €', mantAnual: '8.270 €'
    },
    'CARR001': {
      matricula: 'CT-014', vin: '8FBE20-00123', marca: 'Toyota', modelo: 'Carretilla elevadora 8FBE20',
      anno: '2023', kms: '3.420 h', estado: 'Activo', estadoBadge: 'b-green',
      conductor: 'Patricia Sánchez', remolque: '—',
      itv: '10/09/2026', mant: '20/06/2026', cpm: '0,15 €/h',
      delegacion: 'Madrid Norte', combustible: 'Eléctrico', potencia: '4,8 kW',
      mantMes: '95 €', mantAnual: '780 €'
    },
    '5512NBT': {
      matricula: '5512 NBT', vin: 'WDB9706631L412987', marca: 'Mercedes', modelo: 'Atego 1224',
      anno: '2023', kms: '85.300 km', estado: 'Disponible', estadoBadge: 'b-gray',
      conductor: 'Sin asignar', remolque: '—',
      itv: '12/01/2027', mant: '18/08/2026', cpm: '0,68 €/km',
      delegacion: 'Valencia', combustible: 'Diésel', potencia: '240 CV',
      mantMes: '210 €', mantAnual: '2.180 €'
    },
    '4456PWX': {
      matricula: '4456 PWX', vin: 'VF1MA000067512340', marca: 'Renault', modelo: 'Master L3H2',
      anno: '2024', kms: '42.150 km', estado: 'Disponible', estadoBadge: 'b-gray',
      conductor: 'Sin asignar', remolque: '—',
      itv: '25/04/2027', mant: '10/09/2026', cpm: '0,42 €/km',
      delegacion: 'Madrid Sur', combustible: 'Diésel', potencia: '150 CV',
      mantMes: '120 €', mantAnual: '1.340 €'
    }
  };

  /* ── DETAIL PANEL ── */
  var overlay = document.getElementById('panel-overlay');
  var panel   = document.getElementById('detail-panel');
  var currentVehicleId = null;

  function openPanel(id, entityType, tab) {
    entityType = entityType || 'vehicle';
    panel.setAttribute('data-entity', entityType);
    currentVehicleId = id;

    var set = function (elId, val) {
      var el = document.getElementById(elId);
      if (el) el.textContent = val || '—';
    };

    /* show/hide entity sections in info tab */
    panel.querySelectorAll('[data-entity-section]').forEach(function (s) {
      s.style.display = s.dataset.entitySection === entityType ? '' : 'none';
    });

    /* show/hide tabs */
    panel.querySelectorAll('.panel-tab').forEach(function (t) {
      var allowed = (t.dataset.entities || 'vehicle').split(' ');
      t.style.display = allowed.indexOf(entityType) !== -1 ? '' : 'none';
    });

    if (entityType === 'vehicle') {
      var v = vehicles[id];
      if (!v) return;
      set('pv-matricula', v.matricula);
      set('pv-titulo',    v.marca + ' ' + v.modelo);
      set('pv-vin',       v.vin);
      set('pv-marca',     v.marca);
      set('pv-modelo',    v.modelo);
      set('pv-anno',      v.anno);
      set('pv-kms',       v.kms);
      set('pv-estado',    v.estado);
      set('pv-potencia',  v.potencia);
      set('pv-combustible', v.combustible);
      set('pv-conductor', v.conductor);
      set('pv-remolque',  v.remolque);
      set('pv-delegacion', v.delegacion);
      set('pv-itv',       v.itv);
      set('pv-mant',      v.mant);
      set('pv-cpm',       v.cpm);
      set('pv-mant-mes',  v.mantMes);
      set('pv-mant-anual', v.mantAnual);
      set('pv-cost-mant-mes', v.mantMes);
      set('pv-cost-mant-anual', v.mantAnual);
      var badge = document.getElementById('pv-badge');
      if (badge) { badge.className = 'badge b-nodot ' + v.estadoBadge; badge.textContent = v.estado; }
      renderMaintenanceList(id);

    } else if (entityType === 'remolque') {
      var r = remolquesData[id];
      if (!r) return;
      set('pv-matricula', r.matricula);
      set('pv-titulo',    r.tipo + ' · ' + r.estado);
      set('pr-matricula', r.matricula);
      set('pr-tipo',      r.tipo);
      set('pr-tara',      r.tara);
      set('pr-volumen',   r.volumen);
      set('pr-temperatura', r.temperatura);
      set('pr-itv',       r.itv);
      set('pr-cabeza',    r.cabeza);
      set('pr-enganche',  r.ultimoEnganche);
      set('pr-estado',    r.estado);
      set('pr-coste',     r.coste);
      var badge = document.getElementById('pv-badge');
      if (badge) { badge.className = 'badge b-nodot ' + r.badgeClass; badge.textContent = r.estado; }

    } else if (entityType === 'conductor') {
      var c = conductoresData[id];
      if (!c) return;
      set('pv-matricula', c.nombre);
      set('pv-titulo',    'Conductor · ' + c.delegacion);
      set('pc-nombre',    c.nombre);
      set('pc-dni',       c.dni);
      set('pc-telefono',  c.telefono);
      set('pc-delegacion', c.delegacion);
      set('pc-estado',    c.estado);
      set('pc-antiguedad', c.antiguedad);
      set('pc-carnet',    c.carnet);
      set('pc-cap',       c.capVence);
      set('pc-adr',       c.adr);
      set('pc-vehiculo',  c.vehiculo);
      var badge = document.getElementById('pv-badge');
      if (badge) { badge.className = 'badge b-nodot ' + c.badgeClass; badge.textContent = c.estado; }
    }

    /* select requested tab, or fall back to first visible tab */
    panel.querySelectorAll('.panel-tab').forEach(function (t) { t.classList.remove('active'); });
    panel.querySelectorAll('.tab-content').forEach(function (c) { c.classList.remove('active'); });
    var target = null;
    if (tab) {
      target = panel.querySelector('.panel-tab[data-tab="' + tab + '"]');
      if (target && target.style.display === 'none') target = null;
    }
    if (!target) {
      panel.querySelectorAll('.panel-tab').forEach(function (t) {
        if (!target && t.style.display !== 'none') target = t;
      });
    }
    if (target) {
      target.classList.add('active');
      var tc = panel.querySelector('[data-tab-content="' + target.dataset.tab + '"]');
      if (tc) tc.classList.add('active');
    }

    overlay.classList.add('open');
    panel.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closePanel() {
    overlay.classList.remove('open');
    panel.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (overlay) overlay.addEventListener('click', closePanel);
  var closeBtn = document.getElementById('panel-close');
  if (closeBtn) closeBtn.addEventListener('click', closePanel);

  document.querySelectorAll('.vehicle-row').forEach(function (row) {
    row.addEventListener('click', function () { openPanel(this.dataset.vehicle); });
  });

  /* ── DASHBOARD ALERT CLICKS ── */
  document.querySelectorAll('.alert-item[data-vehicle], .alert-item[data-remolque], .alert-item[data-conductor]').forEach(function (item) {
    item.addEventListener('click', function () {
      var tab = this.dataset.tab;
      if (this.dataset.vehicle) openPanel(this.dataset.vehicle, 'vehicle', tab);
      else if (this.dataset.remolque) openPanel(this.dataset.remolque, 'remolque', tab);
      else if (this.dataset.conductor) openPanel(this.dataset.conductor, 'conductor', tab);
    });
  });

  /* ── PANEL TABS ── */
  document.querySelectorAll('.panel-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var target = this.dataset.tab;
      this.closest('.detail-panel').querySelectorAll('.panel-tab').forEach(function (t) {
        t.classList.remove('active');
      });
      this.classList.add('active');
      panel.querySelectorAll('.tab-content').forEach(function (c) { c.classList.remove('active'); });
      var content = panel.querySelector('[data-tab-content="' + target + '"]');
      if (content) content.classList.add('active');
    });
  });

  /* ── DOC ACTION BUTTONS ── */
  document.querySelectorAll('[data-doc-action]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var action = this.dataset.docAction;
      if (action === 'upload') return; // gestionado por el modal "Subir documento"
      var msgs = {
        view:   'Abriendo visor de documento...',
        renew:  'Iniciando flujo de renovación. Se generará una alerta de seguimiento.',
        alert:  'Alerta configurada: 90, 60, 30, 15 y 7 días antes del vencimiento.',
        ocr:    'OCR procesado. Campos detectados: Matrícula, Fecha emisión, Fecha vencimiento, Nº registro.'
      };
      if (msgs[action]) { alert('[Demo] ' + msgs[action]); }
    });
  });

  /* ── HELPER: incrementar un número dentro del texto de un elemento ── */
  function bumpNumber(el, occurrence) {
    if (!el) return;
    var n = 0;
    el.textContent = el.textContent.replace(/\d+/g, function (match) {
      n++;
      return n === occurrence ? String(parseInt(match, 10) + 1) : match;
    });
  }

  var ACTION_EYE_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';

  /* ── AÑADIR VEHÍCULO ── */
  document.querySelectorAll('[data-action="add-vehicle"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.getElementById('av-matricula').value = '';
      document.getElementById('av-tipo').value = 'Tractor';
      document.getElementById('av-marca').value = '';
      document.getElementById('av-modelo').value = '';
      document.getElementById('av-conductor').value = '';
      document.getElementById('av-delegacion').value = 'Madrid Norte';
      document.getElementById('av-combustible').value = 'Diésel';
      document.getElementById('av-itv').value = '';
      openModal('modal-add-vehicle');
    });
  });

  document.querySelectorAll('[data-action="save-vehicle"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var matricula = document.getElementById('av-matricula').value.trim();
      if (!matricula) { alert('[Demo] Indica la matrícula del vehículo.'); return; }
      var id = matricula.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
      var tipo = document.getElementById('av-tipo').value;
      var marca = document.getElementById('av-marca').value.trim() || '—';
      var modelo = document.getElementById('av-modelo').value.trim() || '—';
      var conductor = document.getElementById('av-conductor').value.trim() || 'Sin asignar';
      var delegacion = document.getElementById('av-delegacion').value;
      var combustible = document.getElementById('av-combustible').value;
      var itv = formatDateEs(document.getElementById('av-itv').value);
      vehicles[id] = {
        matricula: matricula, vin: '—', marca: marca, modelo: modelo,
        anno: '—', kms: '0 km', estado: 'Disponible', estadoBadge: 'b-gray',
        conductor: conductor, remolque: '—',
        itv: itv, mant: '—', cpm: '—',
        delegacion: delegacion, combustible: combustible, potencia: '—',
        mantMes: '—', mantAnual: '—'
      };
      var tbody = document.querySelector('#page-vehiculos .data-table tbody');
      var tr = document.createElement('tr');
      tr.className = 'clickable vehicle-row';
      tr.dataset.vehicle = id;
      tr.innerHTML =
        '<td class="td-mono">' + matricula + '</td><td class="td-muted">' + tipo + '</td>' +
        '<td><strong>' + marca + ' ' + modelo + '</strong></td><td class="td-muted">' + conductor + '</td><td class="td-muted">—</td>' +
        '<td>0 km</td><td><span class="badge b-gray">Disponible</span></td>' +
        '<td>' + itv + '</td><td>—</td><td>—</td>' +
        '<td>—</td><td>—</td>' +
        '<td class="td-actions"><button class="action-btn" title="Ver detalle">' + ACTION_EYE_SVG + '</button></td>';
      tbody.appendChild(tr);
      tr.addEventListener('click', function () { openPanel(this.dataset.vehicle); });
      bumpNumber(document.querySelector('#page-vehiculos .page-subtitle'), 1);
      bumpNumber(document.querySelector('#page-vehiculos .page-subtitle'), 2);
      var caption = document.querySelector('#page-vehiculos .table-wrap + p');
      bumpNumber(caption, 1);
      bumpNumber(caption, 2);
      closeAllModals();
      alert('[Demo] Vehículo ' + matricula + ' añadido a la flota.');
    });
  });

  /* ── AÑADIR REMOLQUE ── */
  document.querySelectorAll('[data-action="add-remolque"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.getElementById('ar-matricula').value = '';
      document.getElementById('ar-tipo').value = 'Frigorífico';
      document.getElementById('ar-estado').value = 'Disponible';
      document.getElementById('ar-cabeza').value = '';
      document.getElementById('ar-tara').value = '';
      document.getElementById('ar-volumen').value = '';
      document.getElementById('ar-itv').value = '';
      openModal('modal-add-remolque');
    });
  });

  document.querySelectorAll('[data-action="save-remolque"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var matricula = document.getElementById('ar-matricula').value.trim();
      if (!matricula) { alert('[Demo] Indica la matrícula del remolque.'); return; }
      var id = matricula.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
      var tipo = document.getElementById('ar-tipo').value;
      var estado = document.getElementById('ar-estado').value;
      var cabeza = document.getElementById('ar-cabeza').value.trim() || '—';
      var tara = document.getElementById('ar-tara').value.trim() || '—';
      var volumen = document.getElementById('ar-volumen').value.trim() || '—';
      var itv = formatDateEs(document.getElementById('ar-itv').value);
      var badgeMap = { 'Disponible': 'b-gray', 'Enganchado': 'b-green', 'En taller': 'b-orange', 'Pend. documentación': 'b-red' };
      var badgeClass = badgeMap[estado] || 'b-gray';
      remolquesData[id] = {
        matricula: matricula, tipo: tipo, estado: estado, badgeClass: badgeClass,
        cabeza: cabeza, ultimoEnganche: '—', itv: itv,
        tara: tara, volumen: volumen, temperatura: 'N/A', coste: '0 € acum.'
      };
      var tbody = document.querySelector('#page-remolques .data-table tbody');
      var tr = document.createElement('tr');
      tr.className = 'clickable remolque-row';
      tr.dataset.remolque = id;
      tr.innerHTML =
        '<td class="td-mono">' + matricula + '</td><td>' + tipo + '</td>' +
        '<td><span class="badge ' + badgeClass + '">' + estado + '</span></td><td class="td-muted">' + cabeza + '</td>' +
        '<td class="td-muted">—</td><td>' + itv + '</td>' +
        '<td><span class="badge b-gray">Pend. revisión</span></td><td>0 €</td>' +
        '<td class="td-muted">0</td>' +
        '<td class="td-actions"><button class="action-btn">' + ACTION_EYE_SVG + '</button></td>';
      tbody.appendChild(tr);
      tr.addEventListener('click', function () { openPanel(this.dataset.remolque, 'remolque'); });
      bumpNumber(document.querySelector('#page-remolques .page-subtitle'), 1);
      closeAllModals();
      alert('[Demo] Remolque ' + matricula + ' añadido como activo independiente.');
    });
  });

  /* ── AÑADIR CONDUCTOR ── */
  document.querySelectorAll('[data-action="add-conductor"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.getElementById('ac-nombre').value = '';
      document.getElementById('ac-dni').value = '';
      document.getElementById('ac-telefono').value = '';
      document.getElementById('ac-vehiculo').value = '';
      document.getElementById('ac-carnet').value = 'C+E';
      document.getElementById('ac-adr').value = 'No habilitado';
      document.getElementById('ac-delegacion').value = 'Madrid Norte';
      openModal('modal-add-conductor');
    });
  });

  document.querySelectorAll('[data-action="save-conductor"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var nombre = document.getElementById('ac-nombre').value.trim();
      if (!nombre) { alert('[Demo] Indica el nombre del conductor.'); return; }
      var id = nombre.replace(/[^A-Za-zÀ-ÿ]/g, '');
      var dni = document.getElementById('ac-dni').value.trim() || '—';
      var telefono = document.getElementById('ac-telefono').value.trim() || '—';
      var vehiculo = document.getElementById('ac-vehiculo').value.trim() || '—';
      var carnet = document.getElementById('ac-carnet').value;
      var adr = document.getElementById('ac-adr').value;
      var delegacion = document.getElementById('ac-delegacion').value;
      conductoresData[id] = {
        nombre: nombre, dni: dni, telefono: telefono, vehiculo: vehiculo,
        carnet: carnet, capVence: '—', adr: adr,
        estado: 'Activo', badgeClass: 'b-green', delegacion: delegacion, antiguedad: '0 años'
      };
      var tbody = document.querySelector('#page-conductores .data-table tbody');
      var tr = document.createElement('tr');
      tr.className = 'clickable conductor-row';
      tr.dataset.conductor = id;
      var adrBadge = adr === 'No habilitado' ? 'b-gray b-nodot' : 'b-blue b-nodot';
      tr.innerHTML =
        '<td><strong>' + nombre + '</strong></td><td class="td-muted">' + telefono + '</td>' +
        '<td class="td-mono" style="font-size:var(--xs)">' + vehiculo + '</td>' +
        '<td><span class="badge b-green b-nodot">' + carnet + ' válido</span></td>' +
        '<td><span class="badge b-gray b-nodot">—</span></td>' +
        '<td><span class="badge ' + adrBadge + '">' + adr + '</span></td>' +
        '<td><span class="badge b-green">OK</span></td><td class="td-muted">0</td>' +
        '<td class="td-muted">—</td>' +
        '<td class="td-actions"><button class="action-btn">' + ACTION_EYE_SVG + '</button></td>';
      tbody.appendChild(tr);
      tr.addEventListener('click', function () { openPanel(this.dataset.conductor, 'conductor'); });
      var subtitle = document.querySelector('#page-conductores .page-subtitle');
      bumpNumber(subtitle, 1);
      bumpNumber(subtitle, 2);
      closeAllModals();
      alert('[Demo] Conductor ' + nombre + ' añadido correctamente.');
    });
  });

  /* ── SUBIR DOCUMENTO ── */
  function populateEntitySelect(select) {
    var groups = '';
    groups += '<optgroup label="Vehículos">' + Object.keys(vehicles).sort(function (a, b) {
      return vehicles[a].matricula.localeCompare(vehicles[b].matricula);
    }).map(function (id) {
      return '<option value="' + vehicles[id].matricula + '">' + vehicles[id].matricula + ' — ' + vehicles[id].marca + ' ' + vehicles[id].modelo + '</option>';
    }).join('') + '</optgroup>';
    groups += '<optgroup label="Remolques">' + Object.keys(remolquesData).sort(function (a, b) {
      return remolquesData[a].matricula.localeCompare(remolquesData[b].matricula);
    }).map(function (id) {
      return '<option value="' + remolquesData[id].matricula + '">' + remolquesData[id].matricula + ' — ' + remolquesData[id].tipo + '</option>';
    }).join('') + '</optgroup>';
    groups += '<optgroup label="Conductores">' + Object.keys(conductoresData).sort(function (a, b) {
      return conductoresData[a].nombre.localeCompare(conductoresData[b].nombre);
    }).map(function (id) {
      return '<option value="' + conductoresData[id].nombre + '">' + conductoresData[id].nombre + '</option>';
    }).join('') + '</optgroup>';
    select.innerHTML = groups;
  }

  document.querySelectorAll('[data-doc-action="upload"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      populateEntitySelect(document.getElementById('ud-entidad'));
      document.getElementById('ud-tipo').value = 'ITV';
      document.getElementById('ud-nombre').value = '';
      document.getElementById('ud-emision').value = '';
      document.getElementById('ud-vencimiento').value = '';
      document.getElementById('ud-archivo').value = '';
      openModal('modal-upload-document');
    });
  });

  document.querySelectorAll('[data-action="save-document"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var entidad = document.getElementById('ud-entidad').value;
      var tipo = document.getElementById('ud-tipo').value;
      var vencimientoIso = document.getElementById('ud-vencimiento').value;
      if (!entidad || !vencimientoIso) { alert('[Demo] Indica la entidad y la fecha de vencimiento.'); return; }
      var nombre = document.getElementById('ud-nombre').value.trim() || (tipo + ' — ' + entidad);
      var emision = formatDateEs(document.getElementById('ud-emision').value);
      var vencimiento = formatDateEs(vencimientoIso);
      var dias = Math.round((new Date(vencimientoIso) - new Date()) / 86400000);
      var estado, badgeClass, diasStyle;
      if (dias < 0) { estado = 'Vencido'; badgeClass = 'b-red'; diasStyle = 'color:var(--red);font-weight:700'; }
      else if (dias <= 30) { estado = 'Próx. vencer'; badgeClass = 'b-orange'; diasStyle = 'color:var(--orange);font-weight:600'; }
      else { estado = 'Vigente'; badgeClass = 'b-green'; diasStyle = 'color:var(--green);font-weight:600'; }
      var diasTxt = (dias < 0 ? '−' + Math.abs(dias) : dias) + ' días';
      var tbody = document.querySelector('#page-documentacion .data-table tbody');
      var tr = document.createElement('tr');
      tr.innerHTML =
        '<td class="td-mono">' + entidad + '</td><td class="td-muted">' + tipo + '</td>' +
        '<td>' + nombre + '</td><td class="td-muted">' + emision + '</td>' +
        '<td>' + vencimiento + '</td>' +
        '<td><span class="badge ' + badgeClass + '">' + estado + '</span></td>' +
        '<td style="' + diasStyle + '">' + diasTxt + '</td>' +
        '<td class="td-muted">Admin</td>' +
        '<td class="td-actions doc-actions-cell"><button class="doc-btn doc-btn-primary" data-doc-action="view">Ver</button><button class="doc-btn" data-doc-action="renew">Renovar</button><button class="doc-btn" data-doc-action="alert">Alerta</button></td>';
      tbody.insertBefore(tr, tbody.firstChild);
      tr.querySelectorAll('[data-doc-action]').forEach(function (b) {
        b.addEventListener('click', function (e) {
          e.stopPropagation();
          var msgs = { view: 'Abriendo visor de documento...', renew: 'Iniciando flujo de renovación. Se generará una alerta de seguimiento.', alert: 'Alerta configurada: 90, 60, 30, 15 y 7 días antes del vencimiento.' };
          alert('[Demo] ' + msgs[this.dataset.docAction]);
        });
      });
      closeAllModals();
      alert('[Demo] Documento "' + nombre + '" añadido a ' + entidad + '.');
    });
  });

  /* ── EXPORT BUTTON ── */
  document.querySelectorAll('[data-action="export"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      alert('[Demo] Exportar a Excel/CSV. En el producto real se descargará el informe filtrado.');
    });
  });

  /* ── KEYBOARD ESC ── */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closePanel();
  });

  /* ── REMOLQUES DATA ── */
  var remolquesData = {
    'R2941BBR': { matricula: 'R-2941-BBR', tipo: 'Frigorífico', estado: 'Enganchado', badgeClass: 'b-green',
      cabeza: '4832 LMC', ultimoEnganche: '01/06/2026', itv: '14/08/2026',
      tara: '7.200 kg', volumen: '82 m³', temperatura: '–25°C / +25°C', coste: '12.430 € acum.' },
    'R1830CCM': { matricula: 'R-1830-CCM', tipo: 'Lona', estado: 'Disponible', badgeClass: 'b-gray',
      cabeza: '—', ultimoEnganche: '29/05/2026', itv: '05/02/2027',
      tara: '6.800 kg', volumen: '96 m³', temperatura: 'N/A', coste: '8.210 € acum.' },
    'R4822KLT': { matricula: 'R-4822-KLT', tipo: 'Plataforma', estado: 'En taller', badgeClass: 'b-orange',
      cabeza: '6410 JPV', ultimoEnganche: '15/05/2026', itv: '22/10/2026',
      tara: '8.100 kg', volumen: 'N/A', temperatura: 'N/A', coste: '6.890 € acum.' },
    'R7721HDF': { matricula: 'R-7721-HDF', tipo: 'Cisterna', estado: 'Pend. documentación', badgeClass: 'b-red',
      cabeza: '—', ultimoEnganche: '12/04/2026', itv: '30/06/2026',
      tara: '9.400 kg', volumen: '28.000 L', temperatura: 'N/A', coste: '15.320 € acum.' },
    'R3312VBX': { matricula: 'R-3312-VBX', tipo: 'Frigorífico', estado: 'Disponible', badgeClass: 'b-gray',
      cabeza: '—', ultimoEnganche: '28/05/2026', itv: '10/03/2027',
      tara: '7.100 kg', volumen: '80 m³', temperatura: '–25°C / +25°C', coste: '9.640 € acum.' },
    'R6641MPW': { matricula: 'R-6641-MPW', tipo: 'Lona', estado: 'Enganchado', badgeClass: 'b-green',
      cabeza: '3851 PQR', ultimoEnganche: '04/06/2026', itv: '21/09/2026',
      tara: '6.950 kg', volumen: '92 m³', temperatura: 'N/A', coste: '7.110 € acum.' }
  };

  /* ── CONDUCTORES DATA ── */
  var conductoresData = {
    'LuisMartin':      { nombre: 'Luis Martín',        dni: '12345678A', telefono: '+34 612 341 234',
      vehiculo: '4832 LMC', carnet: 'C+E', capVence: '30/03/2030', adr: 'Clase 3',
      estado: 'Activo', badgeClass: 'b-green', delegacion: 'Madrid Norte', antiguedad: '8 años' },
    'AnaTorres':       { nombre: 'Ana Torres',          dni: '98765432B', telefono: '+34 698 765 432',
      vehiculo: '7291 KRT', carnet: 'C+E', capVence: '12/11/2028', adr: 'No habilitada',
      estado: 'Activo', badgeClass: 'b-green', delegacion: 'Barcelona', antiguedad: '5 años' },
    'JavierOrtega':    { nombre: 'Javier Ortega',       dni: '45678901C', telefono: '+34 655 123 789',
      vehiculo: '6410 JPV', carnet: 'C+E', capVence: '09/07/2026', adr: 'Clase 2',
      estado: 'CAP próx. vencer', badgeClass: 'b-orange', delegacion: 'Valencia', antiguedad: '12 años' },
    'MohamedElAmrani': { nombre: 'Mohamed El Amrani',   dni: 'X1234567D', telefono: '+34 677 890 123',
      vehiculo: '2037 LHZ', carnet: 'C+E', capVence: '08/06/2029', adr: 'No habilitado',
      estado: 'Activo', badgeClass: 'b-green', delegacion: 'Madrid Sur', antiguedad: '3 años' },
    'CarlosBenitez':   { nombre: 'Carlos Benítez',      dni: '34567890E', telefono: '+34 634 456 789',
      vehiculo: '—', carnet: 'C+E', capVence: '15/01/2027', adr: 'No habilitado',
      estado: 'Disponible', badgeClass: 'b-gray', delegacion: 'Sevilla', antiguedad: '6 años' },
    'RaulGarcia':      { nombre: 'Raúl García',         dni: '56789012F', telefono: '+34 621 234 567',
      vehiculo: '3851 PQR', carnet: 'C+E', capVence: '20/08/2028', adr: 'No habilitado',
      estado: 'Activo', badgeClass: 'b-green', delegacion: 'Sevilla', antiguedad: '4 años' },
    'PatriciaSanchez': { nombre: 'Patricia Sánchez',    dni: '67890123G', telefono: '+34 643 678 901',
      vehiculo: 'CT-014', carnet: 'C', capVence: '05/05/2027', adr: 'No habilitada',
      estado: 'No disponible', badgeClass: 'b-gray', delegacion: 'Madrid Norte', antiguedad: '7 años' }
  };

  /* ── MANTENIMIENTOS DATA ── */
  var mantenimientosData = {
    'OT-2026-0041': { vehiculo: '9184MBN', tipo: 'Reparación frenos', fecha: '02/06/2026',
      tecnico: 'Roberto Díaz', taller: 'Taller Logisur', prioridad: 'Alta',
      estado: 'En taller', badgeClass: 'b-orange', costeEst: '1.200 €', costeFinal: '—',
      descripcion: 'Sustitución de pastillas y discos de freno delanteros por desgaste detectado en revisión periódica.' },
    'OT-2026-0040': { vehiculo: '4832LMC', tipo: 'Revisión 150.000 km', fecha: '12/06/2026',
      tecnico: 'Serv. Oficial DAF Madrid', taller: 'Serv. Oficial DAF Madrid', prioridad: 'Media',
      estado: 'Programada', badgeClass: 'b-blue', costeEst: '850 €', costeFinal: '—',
      descripcion: 'Revisión completa programada de los 150.000 km: aceite, filtros, frenos y correas.' },
    'OT-2026-0038': { vehiculo: 'R4822KLT', tipo: 'Reparación estructura', fecha: '30/05/2026',
      tecnico: 'Antonio Romero', taller: 'Taller interno Valencia', prioridad: 'Alta',
      estado: 'En taller', badgeClass: 'b-orange', costeEst: '2.300 €', costeFinal: '—',
      descripcion: 'Reparación de chasis y refuerzo estructural tras incidencia de carga.' },
    'OT-2026-0035': { vehiculo: '7291KRT', tipo: 'Cambio neumáticos (4u)', fecha: '28/07/2026',
      tecnico: 'Pendiente asignación', taller: 'Talleres Norte Diesel', prioridad: 'Media',
      estado: 'Nueva', badgeClass: 'b-gray', costeEst: '1.600 €', costeFinal: '—',
      descripcion: 'Sustitución de los 4 neumáticos del eje motriz por desgaste.' },
    'OT-2026-0031': { vehiculo: '2037LHZ', tipo: 'Revisión preventiva 50.000 km', fecha: '30/09/2026',
      tecnico: 'Pendiente asignación', taller: 'Serv. Oficial DAF Madrid', prioridad: 'Baja',
      estado: 'Nueva', badgeClass: 'b-gray', costeEst: '420 €', costeFinal: '—',
      descripcion: 'Revisión preventiva programada de los 50.000 km.' },
    'OT-2026-0028': { vehiculo: '6410JPV', tipo: 'Cambio aceite + filtros', fecha: '25/05/2026',
      tecnico: 'Antonio Romero', taller: 'Taller interno Valencia', prioridad: 'Media',
      estado: 'Completada', badgeClass: 'b-green', costeEst: '380 €', costeFinal: '362 €',
      descripcion: 'Cambio de aceite de motor y filtros de aceite, aire y combustible.' },
    'OT-2026-0024': { vehiculo: '4832LMC', tipo: 'Cambio filtro aire', fecha: '10/04/2026',
      tecnico: 'Javier Soler', taller: 'Serv. Oficial DAF Madrid', prioridad: 'Baja',
      estado: 'Completada', badgeClass: 'b-green', costeEst: '120 €', costeFinal: '115 €',
      descripcion: 'Sustitución del filtro de aire del motor.' },
    'OT-2026-0011': { vehiculo: '4832LMC', tipo: 'Revisión 100.000 km', fecha: '15/01/2026',
      tecnico: 'Javier Soler', taller: 'Serv. Oficial DAF Madrid', prioridad: 'Media',
      estado: 'Completada', badgeClass: 'b-green', costeEst: '780 €', costeFinal: '765 €',
      descripcion: 'Revisión completa de los 100.000 km.' },
    'OT-2026-0045': { vehiculo: 'CARR001', tipo: 'Revisión batería + horquillas', fecha: '20/06/2026',
      tecnico: 'Antonio Romero', taller: 'Taller interno Valencia', prioridad: 'Media',
      estado: 'Programada', badgeClass: 'b-blue', costeEst: '180 €', costeFinal: '—',
      descripcion: 'Revisión del estado de la batería de tracción y desgaste de horquillas.' }
  };

  /* ── ESTADOS DE UN PARTE (flujo) ── */
  var ESTADOS_FLOW = ['Nueva', 'Programada', 'En taller', 'Completada'];

  function buildEstadosFlow(estado) {
    if (estado === 'Cancelada') {
      return '<div class="mini-row"><span class="mini-key">Cancelada</span><span class="badge b-red b-nodot">Cancelada</span></div>';
    }
    var idx = ESTADOS_FLOW.indexOf(estado);
    if (idx === -1) {
      return '<div class="mini-row"><span class="mini-key">' + estado + '</span><span class="badge b-blue b-nodot">Actual</span></div>';
    }
    return ESTADOS_FLOW.map(function (s, i) {
      var badge, label;
      if (i < idx)       { badge = 'b-green b-nodot'; label = 'Completado'; }
      else if (i === idx) { badge = 'b-blue b-nodot';  label = 'Actual'; }
      else                { badge = 'b-gray b-nodot';  label = 'Pendiente'; }
      return '<div class="mini-row"><span class="mini-key">' + s + '</span><span class="badge ' + badge + '">' + label + '</span></div>';
    }).join('');
  }

  /* ── DETALLE DE MANTENIMIENTO (modal) ── */
  function openMaintenanceDetail(otId) {
    var m = mantenimientosData[otId];
    if (!m) return;
    var asset = vehicles[m.vehiculo] || remolquesData[m.vehiculo];
    var matricula = asset ? asset.matricula : m.vehiculo;
    var set = function (elId, val) {
      var el = document.getElementById(elId);
      if (el) el.textContent = val || '—';
    };
    set('md-tipo', m.tipo);
    set('md-ot', otId + ' · ' + matricula);
    set('md-fecha', m.fecha);
    set('md-tecnico', m.tecnico);
    set('md-taller', m.taller);
    set('md-prioridad', m.prioridad);
    set('md-coste-est', m.costeEst);
    set('md-coste-final', m.costeFinal);
    set('md-descripcion', m.descripcion);
    var estadosEl = document.getElementById('md-estados');
    if (estadosEl) estadosEl.innerHTML = buildEstadosFlow(m.estado);
    openModal('modal-maintenance-detail');
  }

  /* ── HISTORIAL DE MANTENIMIENTOS DE UN VEHÍCULO ── */
  function renderMaintenanceList(vehicleId) {
    var list = document.getElementById('pv-mant-list');
    if (!list) return;
    var ids = Object.keys(mantenimientosData)
      .filter(function (ot) { return mantenimientosData[ot].vehiculo === vehicleId; })
      .sort(function (a, b) { return b.localeCompare(a); });
    if (!ids.length) {
      list.innerHTML = '<div class="mini-row"><span class="mini-key">Sin mantenimientos registrados</span></div>';
      return;
    }
    list.innerHTML = ids.map(function (ot) {
      var m = mantenimientosData[ot];
      return '<div class="mini-row mini-row-clickable" data-ot="' + ot + '">' +
        '<span class="mini-key">' + m.fecha + ' · ' + m.tecnico + ' · ' + m.tipo + '</span>' +
        '<span class="badge ' + m.badgeClass + ' b-nodot">' + m.estado + '</span>' +
        '</div>';
    }).join('');
    list.querySelectorAll('[data-ot]').forEach(function (row) {
      row.addEventListener('click', function () { openMaintenanceDetail(this.dataset.ot); });
    });
  }

  /* ── FORMATEAR FECHA dd/mm/aaaa A PARTIR DE input[type=date] ── */
  function formatDateEs(iso) {
    if (!iso) return '—';
    var parts = iso.split('-');
    return parts[2] + '/' + parts[1] + '/' + parts[0];
  }

  /* ── MANTENIMIENTOS: clic en filas de la página Mantenimiento ── */
  function bindMaintenanceRowClick(row) {
    row.addEventListener('click', function (e) {
      if (e.target.closest('.action-btn')) return;
      openMaintenanceDetail(this.dataset.ot);
    });
  }
  document.querySelectorAll('#page-mantenimiento .data-table tbody tr[data-ot]').forEach(bindMaintenanceRowClick);

  /* ── AÑADIR FILA NUEVA AL LISTADO PRINCIPAL DE MANTENIMIENTO ── */
  function appendMaintenanceRow(otId) {
    var m = mantenimientosData[otId];
    var tbody = document.querySelector('#page-mantenimiento .data-table tbody');
    if (!m || !tbody) return;
    var asset = vehicles[m.vehiculo] || remolquesData[m.vehiculo];
    var matricula = asset ? asset.matricula : m.vehiculo;
    var prioridadClass = 'priority-' + m.prioridad.toLowerCase();
    var tr = document.createElement('tr');
    tr.className = 'clickable';
    tr.dataset.ot = otId;
    tr.innerHTML =
      '<td>' + m.fecha + '</td><td class="td-mono" style="font-size:var(--xs)">' + matricula + '</td>' +
      '<td class="td-muted">' + m.tecnico + '</td>' +
      '<td>' + m.tipo + '</td><td class="' + prioridadClass + '">' + m.prioridad + '</td>' +
      '<td class="td-muted">' + m.taller + '</td>' +
      '<td><span class="badge ' + m.badgeClass + '">' + m.estado + '</span></td>' +
      '<td>' + m.costeEst + '</td><td class="td-muted">' + m.costeFinal + '</td>' +
      '<td class="td-actions"><button class="action-btn">' + ACTION_EYE_SVG + '</button></td>';
    tbody.insertBefore(tr, tbody.firstChild);
    bindMaintenanceRowClick(tr);
  }

  /* ── SELECTOR DE VEHÍCULO PARA "NUEVA OT" GLOBAL ── */
  function populateVehicleSelect(select) {
    select.innerHTML = Object.keys(vehicles).sort(function (a, b) {
      return vehicles[a].matricula.localeCompare(vehicles[b].matricula);
    }).map(function (id) {
      var v = vehicles[id];
      return '<option value="' + id + '">' + v.matricula + ' — ' + v.marca + ' ' + v.modelo + '</option>';
    }).join('');
  }

  function resetMaintenanceForm() {
    document.getElementById('nm-tipo').value = '';
    document.getElementById('nm-fecha').value = '';
    document.getElementById('nm-tecnico').value = '';
    document.getElementById('nm-taller').value = '';
    document.getElementById('nm-prioridad').value = 'Media';
    document.getElementById('nm-estado').value = 'Nueva';
    document.getElementById('nm-coste').value = '';
    document.getElementById('nm-descripcion').value = '';
  }

  /* ── NUEVO MANTENIMIENTO (desde el panel de un vehículo): abrir formulario ── */
  document.querySelectorAll('[data-action="new-maintenance"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var v = vehicles[currentVehicleId];
      document.getElementById('nm-vehiculo-field').style.display = 'none';
      var nmVehiculo = document.getElementById('nm-vehiculo');
      nmVehiculo.style.display = '';
      nmVehiculo.textContent = 'Vehículo: ' + (v ? v.matricula : currentVehicleId);
      resetMaintenanceForm();
      openModal('modal-new-maintenance');
    });
  });

  /* ── NUEVA OT (desde la página Mantenimiento): abrir formulario ── */
  document.querySelectorAll('[data-action="new-ot"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.getElementById('nm-vehiculo').style.display = 'none';
      var field = document.getElementById('nm-vehiculo-field');
      field.style.display = '';
      populateVehicleSelect(document.getElementById('nm-vehiculo-select'));
      resetMaintenanceForm();
      openModal('modal-new-maintenance');
    });
  });

  /* ── NUEVO MANTENIMIENTO / NUEVA OT: guardar ── */
  document.querySelectorAll('[data-action="save-maintenance"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var tipo = document.getElementById('nm-tipo').value.trim();
      if (!tipo) { alert('[Demo] Indica el tipo de mantenimiento.'); return; }
      var fromGlobal = document.getElementById('nm-vehiculo-field').style.display !== 'none';
      var targetVehicleId = fromGlobal ? document.getElementById('nm-vehiculo-select').value : currentVehicleId;
      var estado = document.getElementById('nm-estado').value;
      var badgeMap = { 'Nueva': 'b-gray', 'Programada': 'b-blue', 'En taller': 'b-orange', 'Completada': 'b-green' };
      var newId = 'OT-2026-' + String(Object.keys(mantenimientosData).length + 50);
      mantenimientosData[newId] = {
        vehiculo: targetVehicleId,
        tipo: tipo,
        fecha: formatDateEs(document.getElementById('nm-fecha').value),
        tecnico: document.getElementById('nm-tecnico').value.trim() || 'Sin asignar',
        taller: document.getElementById('nm-taller').value.trim() || '—',
        prioridad: document.getElementById('nm-prioridad').value,
        estado: estado,
        badgeClass: badgeMap[estado] || 'b-gray',
        costeEst: document.getElementById('nm-coste').value.trim() || '—',
        costeFinal: '—',
        descripcion: document.getElementById('nm-descripcion').value.trim() || 'Sin descripción adicional.'
      };
      appendMaintenanceRow(newId);
      if (currentVehicleId === targetVehicleId) renderMaintenanceList(targetVehicleId);
      closeAllModals();
      alert('[Demo] Mantenimiento ' + newId + ' añadido correctamente.');
    });
  });

  /* ── REMOLQUE / CONDUCTOR ROW CLICKS ── */
  document.querySelectorAll('.remolque-row').forEach(function (row) {
    row.addEventListener('click', function () { openPanel(this.dataset.remolque, 'remolque'); });
  });
  document.querySelectorAll('.conductor-row').forEach(function (row) {
    row.addEventListener('click', function () { openPanel(this.dataset.conductor, 'conductor'); });
  });

  /* ── TABLE FILTERS ── */
  ['vehiculos', 'remolques', 'conductores', 'documentacion', 'mantenimiento'].forEach(function (pageId) {
    var page = document.getElementById('page-' + pageId);
    if (!page) return;
    var tbody = page.querySelector('tbody');
    if (!tbody) return;
    var controls = Array.from(page.querySelectorAll('.filter-search input, .filter-select'));
    function runFilter() {
      Array.from(tbody.querySelectorAll('tr')).forEach(function (row) {
        var txt = (row.textContent + ' ' + (row.dataset.ot || '')).toLowerCase();
        var show = controls.every(function (ctrl) {
          if (ctrl.tagName === 'SELECT') {
            if (ctrl.selectedIndex === 0) return true;
            var v = ctrl.options[ctrl.selectedIndex].text.toLowerCase();
            return txt.indexOf(v) !== -1;
          }
          var v = ctrl.value.toLowerCase().trim();
          return !v || txt.indexOf(v) !== -1;
        });
        row.style.display = show ? '' : 'none';
      });
    }
    controls.forEach(function (ctrl) {
      ctrl.addEventListener(ctrl.tagName === 'SELECT' ? 'change' : 'input', runFilter);
    });
  });

}());
