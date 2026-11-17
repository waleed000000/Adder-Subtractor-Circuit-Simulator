
// ======================================
// ADDER AND SUBTRACTOR CIRCUIT SIMULATOR
// Backend JavaScript - Muhammad Waleed
// ======================================


// 1. HALF ADDER
function halfAdder(A, B) {
    let sum = A ^ B;
    let carry = A & B;

    return {
        sum: sum,
        carry: carry
    };
}


// 2. FULL ADDER
function fullAdder(A, B, Cin) {
    let sum = A ^ B ^ Cin;
    let carry = (A & B) | (B & Cin) | (A & Cin);

    return {
        sum: sum,
        carry: carry
    };
}


// 3. HALF SUBTRACTOR
function halfSubtractor(A, B) {
    let difference = A ^ B;
    let borrow = (1 - A) & B;

    return {
        difference: difference,
        borrow: borrow
    };
}


// 4. FULL SUBTRACTOR
function fullSubtractor(A, B, Bin) {
    let difference = A ^ B ^ Bin;
    let borrow = ((1 - A) & B) |
                 ((1 - (A ^ B)) & Bin);

    return {
        difference: difference,
        borrow: borrow
    };
}


// ======================================
// CONNECT BUTTONS WITH HTML
// ======================================

const screens = document.querySelectorAll(".screen");

screens.forEach(function(screen) {

    const inputs = screen.querySelectorAll(
        ".input-switch"
    );

    const button = screen.querySelector(".btn-run");

    const outputs = screen.querySelectorAll(
        ".result-box"
    );

    button.addEventListener("click", function() {

        let A = Number(inputs[0].checked);
        let B = Number(inputs[1].checked);

        let result;

        // HALF ADDER
        if (screen.classList.contains("half-adder-screen")) {

            result = halfAdder(A, B);

            outputs[0].textContent = result.sum;
            outputs[1].textContent = result.carry;

        }

        // FULL ADDER
        else if (screen.classList.contains("full-adder-screen")) {

            let Cin = Number(inputs[2].checked);

            result = fullAdder(A, B, Cin);

            outputs[0].textContent = result.sum;
            outputs[1].textContent = result.carry;

        }

        // HALF SUBTRACTOR
        else if (screen.classList.contains("half-subtractor-screen")) {

            result = halfSubtractor(A, B);

            outputs[0].textContent = result.difference;
            outputs[1].textContent = result.borrow;

        }

        // FULL SUBTRACTOR
        else if (screen.classList.contains("full-subtractor-screen")) {

            let Bin = Number(inputs[2].checked);

            result = fullSubtractor(A, B, Bin);

            outputs[0].textContent = result.difference;
            outputs[1].textContent = result.borrow;

        }

    });

});


// ======================================
// THREE HAND TEST EXAMPLES - LAB 7
// ======================================

console.log("HALF ADDER TESTING");

console.log("Test 1: A=0, B=0");
console.log(halfAdder(0, 0));

console.log("Test 2: A=0, B=1");
console.log(halfAdder(0, 1));

console.log("Test 3: A=1, B=1");
console.log(halfAdder(1, 1));

console.log("ALL FUNCTIONS LOADED SUCCESSFULLY");
