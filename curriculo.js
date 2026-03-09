document.querySelectorAll('nav li').forEach(item => {
    item.addEventListener('click', () => {
        // Remove active de todos
        document.querySelectorAll('nav li').forEach(li => li.classList.remove('active'));
        document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));

        // Adiciona active ao clicado
        item.classList.add('active');
        const target = item.getAttribute('data-target');
        document.getElementById(target).classList.add('active');
    });
});