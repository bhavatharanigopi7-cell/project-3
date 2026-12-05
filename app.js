
const monthlyButton = document.getElementById("monthly");
const yearlyButton = document.getElementById("yearly");

const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");

const buttons = {
    monthly: monthlyButton,
    yearly: yearlyButton
};

function setPeriod(period) {

    // Change all prices
    prices.forEach(function(price) {
        price.textContent = price.dataset[period];
    });

    // Change billing labels
    units.forEach(function(unit) {
        unit.textContent =
            period === "monthly" ? "per month" : "per year";
    });

    // Update active button
    Object.keys(buttons).forEach(function(key) {

        buttons[key].setAttribute(
            "aria-pressed",
            String(key === period)
        );

        buttons[key].classList.toggle(
            "active",
            key === period
        );

    });
}

// Monthly button
monthlyButton.addEventListener("click", function() {
    setPeriod("monthly");
});

// Yearly button
yearlyButton.addEventListener("click", function() {
    setPeriod("yearly");
});

// Default billing period
setPeriod("monthly");

// Get Started buttons
const planButtons = document.querySelectorAll(".plan-button");

planButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const planName = this.closest(".card").querySelector("h2").textContent;

        alert("Thank you for choosing the " + planName + " plan!");

    });

});
