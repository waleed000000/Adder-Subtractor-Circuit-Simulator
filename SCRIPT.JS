
function halfAdder(A, B) {
    return {
        sum: A ^ B,
        carry: A & B
    };
}

function fullAdder(A, B, Cin) {
    return {
        sum: A ^ B ^ Cin,
        carry: (A & B) | (A & Cin) | (B & Cin)
    };
}

function halfSubtractor(A, B) {
    return {
        difference: A ^ B,
        borrow: (1 - A) & B
    };
}

function fullSubtractor(A, B, Bin) {
    return {
        difference: A ^ B ^ Bin,
        borrow: ((1 - A) & B) |
                ((1 - (A ^ B)) & Bin)
    };
}

function highlightRow(screen, values) {
    const rows = screen.querySelectorAll(".truth-table tbody tr");

    rows.forEach(row => {
        row.classList.remove("active-row");

        const cells = Array.from(row.querySelectorAll("td"));

        const matches = values.every((value, index) => {
            return Number(cells[index].textContent.trim()) === value;
        });

        if (matches) {
            row.classList.add("active-row");
        }
    });
}

function showMessage(screen, message) {
    let messageBox = screen.querySelector(".validation-message");

    if (!messageBox) {
        messageBox = document.createElement("p");
        messageBox.className = "validation-message";
        screen.querySelector(".btn-run").after(messageBox);
    }

    messageBox.textContent = message;
}

function runCircuit(screen, inputIds, calculate) {
    const inputs = inputIds.map(id => document.getElementById(id));
    const outputs = screen.querySelectorAll(".result-box");

    if (inputs.some(input => !input) || outputs.length < 2) {
        showMessage(screen, "Error: Circuit inputs or outputs are missing.");
        return;
    }

    const values = inputs.map(input => Number(input.checked));

    if (!values.every(value => value === 0 || value === 1)) {
        showMessage(screen, "Invalid input!");
        return;
    }

    const result = calculate(...values);
    const resultValues = Object.values(result);

    outputs[0].textContent = resultValues[0];
    outputs[1].textContent = resultValues[1];

    highlightRow(screen, values);
    showMessage(screen, "Calculation completed successfully.");
}

document.addEventListener("DOMContentLoaded", function () {

    const circuits = [
        {
            screen: ".half-adder-screen",
            inputs: ["ha-a", "ha-b"],
            calculate: halfAdder
        },
        {
            screen: ".full-adder-screen",
            inputs: ["fa-a", "fa-b", "fa-cin"],
            calculate: fullAdder
        },
        {
            screen: ".half-subtractor-screen",
            inputs: ["hs-a", "hs-b"],
            calculate: halfSubtractor
        },
        {
            screen: ".full-subtractor-screen",
            inputs: ["fs-a", "fs-b", "fs-bin"],
            calculate: fullSubtractor
        }
    ];

    circuits.forEach(circuit => {
        const screen = document.querySelector(circuit.screen);

        if (!screen) return;

        const button = screen.querySelector(".btn-run");

        if (button) {
            button.addEventListener("click", function () {
                runCircuit(screen, circuit.inputs, circuit.calculate);
            });
        }
    });

    console.log("Half Adder:", halfAdder(1, 1));
    console.log("Full Adder:", fullAdder(1, 1, 1));
    console.log("Half Subtractor:", halfSubtractor(0, 1));
    console.log("Full Subtractor:", fullSubtractor(1, 0, 1));

    console.log("All circuit functions loaded.");
});
