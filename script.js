const editor = document.getElementById('editor');
const statusEl = document.getElementById('status');
const clearBtn = document.getElementById('clear-btn');
const STORAGE_KEY = 'simple_notepad_content';

// Load saved content
const savedContent = localStorage.getItem(STORAGE_KEY);
if (savedContent) {
    editor.value = savedContent;
}

// Auto-save function
let timeoutId;
editor.addEventListener('input', () => {
    clearTimeout(timeoutId);
    statusEl.textContent = 'Saving...';
    statusEl.classList.add('visible');

    timeoutId = setTimeout(() => {
        localStorage.setItem(STORAGE_KEY, editor.value);
        statusEl.textContent = 'Saved';
        setTimeout(() => {
            statusEl.classList.remove('visible');
        }, 2000);
    }, 1000);
});

// Clear function
clearBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear the notepad?')) {
        editor.value = '';
        localStorage.removeItem(STORAGE_KEY);
        statusEl.textContent = 'Cleared';
        statusEl.classList.add('visible');
        setTimeout(() => {
            statusEl.classList.remove('visible');
        }, 2000);
    }
});
