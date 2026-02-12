const inputs = document.querySelectorAll("input")

inputs.forEach(input=>{
  input.addEventListener("input",()=>{
    input.reportValidity();
  })
})



// Campos simples
const campos = [
  "nombre",
  "apellido",
  "email",
  "telefono",
  "edad",
  "direccion",
  "provincia",
  "cp"
];

campos.forEach(campo => {
  const input = document.getElementById(campo);
  const celda = document.getElementById(`t-${campo}`);

  input.addEventListener("input", () => {
    celda.textContent = input.value;
  });
});

// Radios (método de contacto)
document.querySelectorAll("input[name='metodo']").forEach(radio => {
  radio.addEventListener("change", () => {
    document.getElementById("t-metodo").textContent = radio.value;
  });
});

// Checkboxes (suscripción)
document.querySelectorAll("input[name='suscripcion']").forEach(check => {
  check.addEventListener("change", () => {
    const seleccionados = Array.from(
      document.querySelectorAll("input[name='suscripcion']:checked")
    ).map(c => c.value);

    document.getElementById("t-suscripcion").textContent =
      seleccionados.join(", ");
  });
});



