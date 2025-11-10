const form = document.getElementById('formRegistro');
const mensaje = document.getElementById('mensaje');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  const data = {
    nombre: formData.get('nombre').trim(),
    username: formData.get('username').trim(),
    correo: formData.get('correo').trim(),
    password: formData.get('password')
  };

  try {
    const res = await fetch('/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    const result = await res.json();

    if (!res.ok) throw new Error(result.error || 'Error al registrar');

    mensaje.textContent = result.message;
    mensaje.style.color = 'green';
    form.reset();
  } catch (err) {
    mensaje.textContent = err.message;
    mensaje.style.color = 'red';
  }
});
