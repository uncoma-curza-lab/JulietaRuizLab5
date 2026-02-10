document.addEventListener("DOMContentLoaded", function () {
    const btnLeerMas = document.getElementById("btnLeerMas");
    const bioCompleta = document.getElementById("bio-completa");
    const sticky = document.querySelector(".sticky");

   
    if (bioCompleta) {
        bioCompleta.classList.remove("mostrar");
    }

    if (btnLeerMas && bioCompleta) {
        btnLeerMas.addEventListener("click", function () {
          
            bioCompleta.classList.toggle("mostrar");
            
           
            if (bioCompleta.classList.contains("mostrar")) {
                btnLeerMas.textContent = "Leer menos";
                
                setTimeout(() => {
                    bioCompleta.scrollIntoView({ behavior: "smooth", block: "nearest" });
                }, 300);

            } else {
                btnLeerMas.textContent = "Leer más";
            }
        });
    }
});