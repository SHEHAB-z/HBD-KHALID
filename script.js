// Wait for intro to finish, then show birthday message
setTimeout(() => {
    const intro = document.getElementById('intro');
    const message = document.getElementById('birthday-message');
    
    intro.style.display = 'none';
    message.classList.remove('hidden');
}, 5000); // 5 seconds total (3s animation + 2s display)
