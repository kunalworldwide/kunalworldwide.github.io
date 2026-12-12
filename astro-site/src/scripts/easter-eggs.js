let typed = '';
let glitchActive = false;

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    document.body.classList.remove('terminal-mode');
    document.getElementById('terminal-overlay')?.classList.add('hidden');
    return;
  }
  if (!/^[a-z]$/i.test(event.key)) return;

  typed = `${typed}${event.key.toLowerCase()}`.slice(-10);
  if (typed.includes('devops')) {
    document.body.classList.add('terminal-mode');
    document.getElementById('terminal-overlay')?.classList.remove('hidden');
    typed = '';
  }
  if (typed.includes('exit') && document.body.classList.contains('terminal-mode')) {
    document.body.classList.remove('terminal-mode');
    document.getElementById('terminal-overlay')?.classList.add('hidden');
    typed = '';
  }
  if (typed.includes('kubectl') && !glitchActive) {
    glitchActive = true;
    document.body.classList.add('glitch-active');
    const text = document.createElement('div');
    text.className = 'glitch-text';
    text.textContent = '$ kubectl get pods';
    document.body.appendChild(text);
    setTimeout(() => {
      document.body.classList.remove('glitch-active');
      text.remove();
      glitchActive = false;
    }, 800);
    typed = '';
  }
});
