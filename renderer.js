let vehiculos = [];
let editandoIndex = -1;

function guardar() {
  const codigo = document.getElementById('codigo').value.trim();
  const marca = document.getElementById('marca').value.trim();
  const modelo = document.getElementById('modelo').value.trim();
  const anio = parseInt(document.getElementById('anio').value);
  const precio = parseFloat(document.getElementById('precio').value);
  const errorDiv = document.getElementById('error');

  if (!codigo || !marca || !modelo || !document.getElementById('anio').value || !document.getElementById('precio').value) {
    mostrarError('Todos los campos son obligatorios.');
    return;
  }
  if (anio < 2000) {
    mostrarError('El año no puede ser menor a 2000.');
    return;
  }
  if (precio <= 0) {
    mostrarError('El precio debe ser mayor a cero.');
    return;
  }

  errorDiv.classList.add('hidden');

  const vehiculo = { codigo, marca, modelo, anio, precio };

  if (editandoIndex === -1) {
    vehiculos.push(vehiculo);
  } else {
    vehiculos[editandoIndex] = vehiculo;
    editandoIndex = -1;
    document.getElementById('form-titulo').textContent = 'Registrar Vehículo';
    document.getElementById('btn-cancelar').classList.add('hidden');
    document.getElementById('btn-guardar').textContent = ' Guardar';
  }

  limpiarFormulario();
  renderTabla();
  actualizarResumen();
}

function editar(index) {
  const v = vehiculos[index];
  document.getElementById('codigo').value = v.codigo;
  document.getElementById('marca').value = v.marca;
  document.getElementById('modelo').value = v.modelo;
  document.getElementById('anio').value = v.anio;
  document.getElementById('precio').value = v.precio;
  editandoIndex = index;
  document.getElementById('form-titulo').textContent = 'Editar Vehículo';
  document.getElementById('btn-cancelar').classList.remove('hidden');
  document.getElementById('btn-guardar').textContent = ' Actualizar';
}

function eliminar(index) {
  vehiculos.splice(index, 1);
  if (editandoIndex === index) cancelar();
  renderTabla();
  actualizarResumen();
}

function cancelar() {
  editandoIndex = -1;
  limpiarFormulario();
  document.getElementById('form-titulo').textContent = 'Registrar Vehículo';
  document.getElementById('btn-cancelar').classList.add('hidden');
  document.getElementById('btn-guardar').textContent = '💾 Guardar';
  document.getElementById('error').classList.add('hidden');
}

function limpiarFormulario() {
  ['codigo','marca','modelo','anio','precio'].forEach(id => {
    document.getElementById(id).value = '';
  });
}

function mostrarError(msg) {
  const div = document.getElementById('error');
  div.textContent = msg;
  div.classList.remove('hidden');
}

function renderTabla() {
  const tbody = document.getElementById('tbody');
  const vacia = document.getElementById('vacia');
  tbody.innerHTML = '';

  if (vehiculos.length === 0) {
    vacia.classList.remove('hidden');
    return;
  }

  vacia.classList.add('hidden');

  vehiculos.forEach((v, i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${v.codigo}</td>
      <td>${v.marca}</td>
      <td>${v.modelo}</td>
      <td>${v.anio}</td>
      <td>L. ${v.precio.toLocaleString('es-HN', { minimumFractionDigits: 2 })}</td>
      <td>
        <button class="btn-editar" onclick="editar(${i})"> Editar</button>
        <button class="btn-eliminar" onclick="eliminar(${i})"> Eliminar</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function actualizarResumen() {
  const total = vehiculos.length;
  const valor = vehiculos.reduce((sum, v) => sum + v.precio, 0);
  document.getElementById('total-vehiculos').textContent = total;
  document.getElementById('valor-total').textContent = 'L. ' + valor.toLocaleString('es-HN', { minimumFractionDigits: 2 });
}