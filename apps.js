const primero = document.getElementById('pastel')
const segundo = document.getElementById('galletas')
const tercero = document. getElementById('fresas-con-crema')
const cuarto = document.getElementById('cupcakes')

primero.addEventListener('click', function() {
    document.body.style.background = "url('img/tortas.jpg') center / cover no-repeat";
})

segundo.addEventListener('click', function() {
    document.body.style.background = "url('img/galleta.jpg') center / cover no-repeat";
})

tercero.addEventListener('click', function() {
    document.body.style.background = "url('img/fresas.jpg') center / cover no-repeat";
})

cuarto.addEventListener('click', function() {
    document.body.style.background = "url('img/cupcakes.jpg') center / cover no-repeat";
})