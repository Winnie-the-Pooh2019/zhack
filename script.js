document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('modal');
    const riddleForm = document.getElementById('riddle-form');
    const riddleInput = document.getElementById('riddle-input');
    const timeInput = document.getElementById('time-input');
    const resetButton = document.getElementById('reset-button');

    const riddleMainText = document.getElementById('riddle-main');
    const riddleBottomText = document.getElementById('riddle-bottom');

    const displayRiddle = () => {
        const savedRiddle = localStorage.getItem('riddleText');
        const savedTime = localStorage.getItem('riddleTime');

        if (savedRiddle && savedTime) {
            riddleMainText.textContent = savedRiddle;
            riddleBottomText.textContent = `На размышление дается ${savedTime}`;
            modal.style.display = 'none';
        } else {
            modal.style.display = 'flex';
        }
    };

    riddleForm.addEventListener('submit', (e) => {
        e.preventDefault();

        localStorage.setItem('riddleText', riddleInput.value);
        localStorage.setItem('riddleTime', timeInput.value);

        displayRiddle();
    });

    resetButton.addEventListener('click', () => {
        localStorage.removeItem('riddleText');
        localStorage.removeItem('riddleTime');

        riddleInput.value = '';
        timeInput.value = '';

        modal.style.display = 'flex';
    });

    displayRiddle();
});