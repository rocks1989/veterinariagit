document.addEventListener('DOMContentLoaded', () => {
  const meses = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
  const calGrid = document.getElementById('calGrid');
  const calMesActual = document.getElementById('calMesActual');
  const mesBadge = document.getElementById('mesBadge');
  const btnMesAnterior = document.getElementById('btnMesAnterior');
  const btnMesSiguiente = document.getElementById('btnMesSiguiente');
  const listaHorarios = document.getElementById('horariosLista');
  const botonConfirmar = document.getElementById('btnConfirmar');

  const hoy = new Date();
  let mesActual = hoy.getMonth();
  let anioActual = hoy.getFullYear();

  let horaSeleccionada = null;
  let diaSeleccionado = null;
  let fechaSeleccionadaTexto = null;

  function actualizarEstadoConfirmar() {
    const listo = Boolean(horaSeleccionada) && Boolean(diaSeleccionado);
    botonConfirmar.disabled = !listo;
    botonConfirmar.textContent = listo
      ? `Confirmar cita - ${fechaSeleccionadaTexto} - ${horaSeleccionada}`
      : 'Confirmar cita';
  }

  function renderCalendario(mes, anio) {
    calGrid.innerHTML = '';
    calMesActual.textContent = `${meses[mes]} ${anio}`;
    mesBadge.textContent = `${meses[mes]}/${anio}`;

    const primerDiaSemana = new Date(anio, mes, 1).getDay();
    const diasEnMes = new Date(anio, mes + 1, 0).getDate();
    const diasMesAnterior = new Date(anio, mes, 0).getDate();

    for (let i = primerDiaSemana - 1; i >= 0; i--) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cal-dia otro-mes';
      btn.textContent = diasMesAnterior - i;
      calGrid.appendChild(btn);
    }

    for (let dia = 1; dia <= diasEnMes; dia++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cal-dia';
      btn.textContent = dia;

      const esHoy = dia === hoy.getDate() && mes === hoy.getMonth() && anio === hoy.getFullYear();
      if (esHoy) btn.classList.add('hoy');

      const fechaTexto = `${dia} de ${meses[mes]} ${anio}`;
      if (fechaTexto === fechaSeleccionadaTexto) btn.classList.add('seleccionado');

      btn.addEventListener('click', () => {
        calGrid.querySelectorAll('.cal-dia').forEach(d => d.classList.remove('seleccionado'));
        btn.classList.add('seleccionado');
        diaSeleccionado = dia;
        fechaSeleccionadaTexto = fechaTexto;
        actualizarEstadoConfirmar();
      });

      calGrid.appendChild(btn);
    }

    const totalCeldas = primerDiaSemana + diasEnMes;
    const celdasRestantes = (7 - (totalCeldas % 7)) % 7;
    for (let dia = 1; dia <= celdasRestantes; dia++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cal-dia otro-mes';
      btn.textContent = dia;
      calGrid.appendChild(btn);
    }
  }

  btnMesAnterior.addEventListener('click', () => {
    mesActual--;
    if (mesActual < 0) {
      mesActual = 11;
      anioActual--;
    }
    renderCalendario(mesActual, anioActual);
  });

  btnMesSiguiente.addEventListener('click', () => {
    mesActual++;
    if (mesActual > 11) {
      mesActual = 0;
      anioActual++;
    }
    renderCalendario(mesActual, anioActual);
  });

  const botonesHorario = listaHorarios.querySelectorAll('.horario-item:not(:disabled)');
  botonesHorario.forEach(boton => {
    boton.addEventListener('click', () => {
      const yaSeleccionado = boton.classList.contains('seleccionado');
      botonesHorario.forEach(b => b.classList.remove('seleccionado'));
      if (yaSeleccionado) {
        horaSeleccionada = null;
      } else {
        boton.classList.add('seleccionado');
        horaSeleccionada = boton.dataset.hora;
      }
      actualizarEstadoConfirmar();
    });
  });

  botonConfirmar.addEventListener('click', () => {
    if (botonConfirmar.disabled) return;
    alert(`Cita confirmada para el ${fechaSeleccionadaTexto} a las ${horaSeleccionada}`);
  });

  renderCalendario(mesActual, anioActual);
  actualizarEstadoConfirmar();
});
