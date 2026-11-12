const ageInput = document.getElementById("ageInput");
const submit = document.querySelector("button");
const display = document.getElementById("display");
const error = document.getElementById("error");

submit.addEventListener("click", () => {
    const value = ageInput.value.trim(); //Using trim for remove extra spaces

    // Remove old msg when button click everytime
    display.textContent = "";
    error.textContent = "";

    if(value === "") {
        error.textContent = "please type the value of the input field.";
        ageInput.focus();
    } else {
        const age = Number(value);

        if(age <= 0) {
            error.textContent = "Please enter a valid age";
            ageInput.focus();
        }else {
            display.textContent = age < 18 ? "Child" : "Adult";
        }
    }
    ageInput.value = "";

});