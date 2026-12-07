const servingsInput=document.getElementById("servings")
const quantityCells=document.querySelectorAll(".quantity")
const baseServings=4;

function updateIngredients(){
    if (!servingsInput){
        return;
    }

    const newServings=Number(servingsInput.value);
    if (newServings < 1 || Number.isNaN(newServings)) {
        return;
    }
 
    const ratio=newServings / baseServings;

    quantityCells.forEach((cell) => {
        const baseQty= Number(cell.dataset.base);
        const updatedQty=baseQty*ratio;
        cell.textContent=Number.isInteger(updatedQty)
        ? updatedQty
        : updatedQty.toFixed(1);
    });
    }

    if  (servingsInput){
        servingsInput.addEventListener("input", updateIngredients);
    }
// RECIPE CATEGORY FILTER

document.addEventListener("DOMContentLoaded", function () {

    const filterButtons = document.querySelectorAll(".filter-btn");
    const recipeCards = document.querySelectorAll(".recipe-card");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory = button.dataset.filter;

            // Update active button
            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            // Show matching recipes
            recipeCards.forEach(function (card) {

                const category = card.dataset.category;

                if (
                    selectedCategory === "all" ||
                    category === selectedCategory
                ) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }

            });

        });

    });

    
});    
