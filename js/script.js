const selectCar = document.querySelector(".lbl-select");

const pages = {
    thermique: "pages/thermique.html",
    hybride: "pages/hybride.html",
    Elec: "pages/electrique.html",
    Hydro: "pages/hydrogene.html"
};

// 3. Quand l'utilisateur change de choix
selectCar.addEventListener("change", () => {
    const destination = pages[selectCar.value];

    if (destination) {
        window.location.href = destination;
    }
});