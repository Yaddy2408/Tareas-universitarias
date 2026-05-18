// script para el menu de navegacion
// encontre esto en youtube funciona bien
// canal: Traversy Media (muy bueno para aprender)

var boton = document.querySelector('.menu-toggle')
var menu = document.querySelector('.nav-menu')

boton.addEventListener('click', function() {
    // si el menu esta abierto lo cierro y si no lo abro
    if (menu.classList.contains('active')) {
        menu.classList.remove('active')
        boton.setAttribute('aria-expanded', 'false')
    } else {
        menu.classList.add('active')
        boton.setAttribute('aria-expanded', 'true')
    }
})

// esto es para cerrarlo cuando haces click afuera del menu
// lo copie de stackoverflow pero lo modifique un poco para que funcione
document.addEventListener('click', function(e) {
    if (e.target != boton && e.target != menu) {
        menu.classList.remove('active')
        boton.setAttribute('aria-expanded', 'false')
    }
})

// cerrar con la tecla escape (vi esto en un video de freecodecamp)
document.addEventListener('keydown', function(e) {
    if (e.key == 'Escape') {
        menu.classList.remove('active')
        boton.setAttribute('aria-expanded', 'false')
        boton.focus()
    }
})

// si la pantalla es grande el menu no debe quedar abierto
// por ejemplo si rotas el celular
window.addEventListener('resize', function() {
    var ancho = window.innerWidth
    if (ancho > 768) {
        menu.classList.remove('active')
        boton.setAttribute('aria-expanded', 'false')
    }
})