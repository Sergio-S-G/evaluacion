const vehicleForm = document.querySelector('.vehicle-form');

vehicleForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const vehiculo = {
    matricula: document.getElementById('matricula').value,
    marca: document.getElementById('marca').value,
    modelo: document.getElementById('modelo').value,
    anio: document.getElementById('anio').value,
    color: document.getElementById('color').value,
    combustible: document.getElementById('combustible').value,
  };

  console.log(vehiculo);
});
