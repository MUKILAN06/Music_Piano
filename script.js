const buttons = document.querySelectorAll('button');

buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
        const soundIndex = String(index + 1).padStart(2, '0');
        const audio = new Audio(`music/key${soundIndex}.mp3`);
        audio.play();
    });
});

document.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    const button = document.getElementById(key);
    if (button) {
        button.click();
    }
});
