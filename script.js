function calcularRaiz() {
    const display = document.getElementById('tela');
    try {
        display.innerText = Math.sqrt(eval(display.innerText));
    } catch (e) {
        display.innerText = 'Erro';
    }
}
