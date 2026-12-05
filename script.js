const servingsInput=document.getElementById("servings")
const quantityCells=document.querySelectorAll(".quantity")
const baseServings=4;

function updateIngredients(){
    if (!servingsInput){
        return;
    }

    const newServings=Number(servingsInput.value);
    if (newServings <1   Number.isNaN(newServings)){
        return;
    }
 
    const ratio=newServings / baseServings;

    quantityCells.forEach(cell)=>{
        const baseQty= Number(cell.dataset.base);
        const updateQty=baseQty*ratio;
        cell.textContent=Number.isInteger(updatedQty)
        ? updatedQty
        : updatedQty.toFixed(1);
      };
    }

    if  (servingsInput){
        servingsInput.addEventListener("input", updateIngredients);
    }
    
