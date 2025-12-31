
//Dark mode and light mode

let mode = document.querySelector('.mode');

mode.addEventListener('click', () => {
    document.body.classList.toggle('light_mode');
})