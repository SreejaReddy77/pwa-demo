window.addEventListener('DOMContentLoaded', () => {
  const nameInput = document.getElementById('name');
  const message = document.getElementById('msg');
  const date = document.getElementById('date');

  document.getElementById('enterBtn').addEventListener('click', () => {
    const name = nameInput.value.trim();
    const greeting = document.createElement('h3');
    greeting.textContent = name ? `Hello ${name}` : 'Hello, swimmer!';
    message.replaceChildren(greeting);

    const dateHeading = document.createElement('h3');
    dateHeading.textContent = 'The current date and time is:';
    date.replaceChildren(dateHeading, document.createTextNode(new Date().toLocaleString()));
  });

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch((error) => {
      console.error('Service worker registration failed:', error);
    });
  }
});
