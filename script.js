document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('clickMeBtn');
    
    if (button) {
        button.addEventListener('click', () => {
            alert('Привет! Вы нажали кнопку.');
        });
    }
});
