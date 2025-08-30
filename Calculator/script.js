const display = document.getElementById("display");
const modeToggle = document.getElementById("modeToggle");
const scientificBtns = document.querySelectorAll(".scientific");

// Insert value into display
function insert(value) {
    display.value += value;
}

// Clear display
function clearDisplay() {
    display.value = "";
}


function del() {
    display.value = display.value.slice(0, -1);
}



function calculate() {
    let expr = document.getElementById("display").value;


    try {
        expr = expr
            .replace(/÷/g, "/")
            .replace(/×/g, "*")
            .replace(/√/g, "Math.sqrt")
            .replace(/π/g, "Math.PI")
            .replace(/e/g, "Math.E")
            .replace(/log\(/g, "Math.log10(")
            .replace(/ln\(/g, "Math.log(")
            .replace(/sin\(/g, "Math.sin(Math.PI/180*")
            .replace(/cos\(/g, "Math.cos(Math.PI/180*")
            .replace(/tan\(/g, "Math.tan(Math.PI/180*")
            .replace(/\^/g, "");

        let result = eval(expr);
        if (typeof result === "number") {
            result = parseFloat(result.toFixed(10));
        }
        document.getElementById("display").value = result;
    } catch (e) {
        document.getElementById("display").value = "Error";
    }
}





// Toggle scientific buttons
modeToggle.addEventListener("change", () => {
    if (modeToggle.checked) {
        scientificBtns.forEach(btn => btn.style.display = "block");

    } else {
        scientificBtns.forEach(btn => btn.style.display = "none");

    }
});
