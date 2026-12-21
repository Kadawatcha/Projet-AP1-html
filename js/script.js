const selectCar = document.getElementById("select-car"); 
// On mets dans une variable l'élément du fichier html qui possède l'id select-car (donc tout ce qu'il y a dedans)

console.log(selectCar) // utilisé pour comprendre fonctionnement de la suite 


selectCar.addEventListener("change", () => {
    if(selectCar.value){ // petite vérif car l'on a mis la première option en value="" pour ne pas boucler a l'infini finalement
        window.location.href = selectCar.value // Hop on ouvre la page : )
       
    }

})