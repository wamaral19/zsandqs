const form = document.querySelector('#signup');
const feedback = document.querySelector('#feedback');
const button = form.querySelector('button');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  button.disabled = true;
  feedback.textContent = 'Signing you up…';

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });
    const result = await response.json();
    feedback.textContent = result.message;
    if (response.ok) form.reset();
  } catch {
    feedback.textContent = 'Something went wrong. Please try again.';
  } finally {
    button.disabled = false;
  }
});
