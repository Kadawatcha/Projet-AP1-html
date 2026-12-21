const selectCar = document.getElementById("select-car");

selectCar.addEventListener("change", () => {
    if(selectCar.value){ // petite vérif car l'on a mis la première option en value="" pour ne pas boucler a l'infini finalement
        window.location.href = selectCar.value // Hop on ouvre la page : )
       
    }

})

 