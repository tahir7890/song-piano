const keys = document.querySelectorAll('.piano-keys');
const pianoSound = new Audio();

keys.forEach(key => {
    key.addEventListener('click', (e) => {
        const clickedKey = e.target.dataset.list; 
        pianoSound.src = `key${clickedKey}.m4a`;    
        pianoSound.currentTime = 0;              
        pianoSound.play();
    });
});
