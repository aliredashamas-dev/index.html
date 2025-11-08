
  const input = document.getElementById('nameInput');
  const btn = document.getElementById('myButton');

  btn.addEventListener('click', () => {
    const name = input.value.trim();
    if (!name) {
      alert('Hello! What is your name?');
    } else {
      alert(`Hello ${name}! أحلى مسا عالناس الكويسة`);
    }
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      btn.click();
    }
  });

  btn.addEventListener('click', () => {document.body.style.backgroundColor = '#967969';});


