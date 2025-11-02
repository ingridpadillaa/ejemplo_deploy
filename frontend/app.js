// Detectar si estamos en desarrollo o producción
const API_URL = window.location.hostname === 'localhost' 
  ? 'http://localhost:3000' 
  : '';

async function checkHealth() {
  const status = document.getElementById('health-status');
  try {
    const response = await fetch(`${API_URL}/api/health`);
    const data = await response.json();
    status.textContent = '✅ ' + data.message;
    status.style.color = 'green';
  } catch (error) {
    status.textContent = '❌ Error: ' + error.message;
    status.style.color = 'red';
  }
}

async function getData() {
  const display = document.getElementById('data-display');
  try {
    const response = await fetch(`${API_URL}/api/data`);
    const data = await response.json();
    display.textContent = JSON.stringify(data, null, 2);
  } catch (error) {
    display.textContent = 'Error: ' + error.message;
  }
}

async function submitData() {
  const name = document.getElementById('name-input').value;
  const response = document.getElementById('submit-response');
  
  if (!name) {
    response.textContent = '⚠️ Por favor ingresa un nombre';
    return;
  }

  try {
    const res = await fetch(`${API_URL}/api/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name })
    });
    const data = await res.json();
    response.textContent = '✅ ' + data.message;
    response.style.color = 'green';
  } catch (error) {
    response.textContent = '❌ Error: ' + error.message;
    response.style.color = 'red';
  }
}