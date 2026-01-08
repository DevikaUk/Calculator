
function calculate() {
    let str = document.querySelector(".input").value;
    let input = document.querySelector(".input");
    let output = eval(str);
    input.classList.add("input-result");
    input.value = output;
}

function appendValue(a) {
    let input = document.querySelector(".input");
    input.classList.remove("input-result");
    input.value += a;
}

function clearInput() {
    document.querySelector(".input").value = "";
}

function deleteInput() {
    let input = document.querySelector(".input");
    input.classList.remove("input-result");
    input.value = input.value.slice(0, -1);
}


let isStringMode = false;

const _originalCalculate = calculate;

calculate = function () {
    let input = document.querySelector(".input");
    let str = input.value;

    if (isStringMode) {
        input.classList.add("input-result");
        input.value = stringEvaluate(str);
    } else {
        _originalCalculate();
    }
};


function toggleMode() {
    isStringMode = !isStringMode;
    document.getElementById("modeBtn").innerText =
        isStringMode ? "Mode: String" : "Mode: Math";

    updateButtonsForMode();
}

function stringEvaluate(str) {

    // Length: hello% → 5
    if (str.endsWith("%")) {
        return str.slice(0, -1).length;
    }


    if (str.includes("*")) {
        let [text, times] = str.split("*");
        return text.repeat(Number(times) || 1);
    }


    if (str.includes("-")) {
        let [base, remove] = str.split("-");
        return base.replace(remove, "");
    }


    if (str.includes("+")) {
        return str.split("+").join("");
    }

    return str;
}

function updateButtonsForMode() {
    const allButtons = document.querySelectorAll(".buttons button");

    allButtons.forEach(btn => {
        // Reset all buttons
        btn.classList.remove("btn-disabled");
    });

    if (isStringMode) {
        allButtons.forEach(btn => {
            // Only keep buttons with class 'string-op' clickable
            if (!btn.classList.contains("string-op")) {
                btn.classList.add("btn-disabled");
            }
        });
    }
}