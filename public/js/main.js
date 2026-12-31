const etiquetaParrafo = document.getElementById("parrafo")
const form = document.getElementById("formulario")
const boton = document.getElementById("botonModo")

let texto = "Bievenidos!!!"
let contador = 0

setInterval(() =>{
    if(texto.length > contador){
        etiquetaParrafo.innerText += texto[contador]
        contador += 1
    }else{
        etiquetaParrafo.innerText = ""
        contador = 0
    }
}, 300)

boton.addEventListener("click", () => {
    form.classList.toggle("modo-oscuro")
    if(form.classList.contains("modo-oscuro")){
        boton.value = "Modo claro"
    }else{
        boton.value = "Modo oscuro"
    }
})