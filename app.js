// app.js - Interactividad y validaciones (Vanilla JS)

document.addEventListener("DOMContentLoaded", function () {
  // Año dinámico en footer
  const yearSpan = document.getElementById("year");
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // Toggle menú en mobile
  const btnToggle = document.getElementById("btn-toggle-nav");
  const primaryNav = document.getElementById("primary-nav");
  btnToggle &&
    btnToggle.addEventListener("click", function () {
      const expanded = this.getAttribute("aria-expanded") === "true";
      this.setAttribute("aria-expanded", String(!expanded));
      primaryNav.classList.toggle("open");
    });

  // Formulario de reserva - validación y comportamiento
  const form = document.getElementById("reservaForm");
  const successMsg = document.getElementById("reservaSuccess");

  // Mensajes de validación por campo
  const validators = {
    nombre: (value) =>
      value.trim().length >= 2 ? "" : "Ingresa tu nombre completo.",
    email: (value) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "" : "Correo inválido.",
    fechaEntrada: (val) => (val ? "" : "Selecciona fecha de entrada."),
    fechaSalida: (val) => (val ? "" : "Selecciona fecha de salida."),
    habitacion: (val) => (val ? "" : "Selecciona un tipo de habitación."),
    huespedes: (val) =>
      Number(val) >= 1 ? "" : "Cantidad de huéspedes inválida.",
  };

  function showError(id, message) {
    const el = document.getElementById("error-" + id);
    if (el) el.textContent = message;
  }

  function clearErrors() {
    Object.keys(validators).forEach((k) => showError(k, ""));
  }

  if (form) {
    // Interrumpir envío default y validar
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearErrors();

      // Recolectar campos
      const data = {
        nombre: form.nombre.value,
        email: form.email.value,
        telefono: form.telefono.value,
        fechaEntrada: form.fechaEntrada.value,
        fechaSalida: form.fechaSalida.value,
        habitacion: form.habitacion.value,
        huespedes: form.huespedes.value,
      };

      // Validaciones básicas
      let hasError = false;
      Object.keys(validators).forEach((field) => {
        const err = validators[field](data[field]);
        if (err) {
          showError(field, err);
          hasError = true;
        }
      });

      // Validación lógica: fecha de salida posterior a entrada
      if (!hasError && data.fechaEntrada && data.fechaSalida) {
        const dIn = new Date(data.fechaEntrada);
        const dOut = new Date(data.fechaSalida);
        if (dOut <= dIn) {
          showError(
            "fecha-salida",
            "La fecha de salida debe ser posterior a la de entrada."
          );
          hasError = true;
        }
      }

      if (hasError) return;

      // Simular envío (aquí integrarías fetch / AJAX a tu backend)
      form.querySelectorAll("button").forEach((b) => (b.disabled = true));
      setTimeout(() => {
        successMsg.hidden = false;
        form.reset();
        form.querySelectorAll("button").forEach((b) => (b.disabled = false));
        // Ocultar mensaje después de unos segundos
        setTimeout(() => (successMsg.hidden = true), 6000);
      }, 900);
    });

    // Validación en vivo (opcional)
    [
      "nombre",
      "email",
      "telefono",
      "fecha-entrada",
      "fecha-salida",
      "habitacion",
      "huespedes",
    ].forEach((id) => {
      const el =
        document.getElementById(id) ||
        document.getElementById(id.replace("-", ""));
      if (!el) return;
      el.addEventListener("input", () => {
        // Map inputs to validators where names differ
        const map = {
          "fecha-entrada": "fechaEntrada",
          "fecha-salida": "fechaSalida",
        };
        const key = map[id] || el.name;
        if (validators[key]) {
          const err = validators[key](el.value);
          showError(key, err);
        }
      });
    });
  }

  // Botones "Reservar" en tarjetas que rellenan el select de habitación
  document.querySelectorAll("[data-room]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const room = btn.getAttribute("data-room");
      const select = document.getElementById("habitacion");
      if (select) {
        select.value = room;
        const target = document.getElementById("reservas");
        target && target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
});
