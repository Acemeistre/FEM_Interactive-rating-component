// 1. Grab the HTML elements we need to interact with
const form = document.querySelector(".ratings");
const finalScore = document.querySelector("#selected-rating");
const ratingCard = document.querySelector(".rating-container");
const thankYouContainer = document.querySelector(".thank-you-container");
const thanksHeader = document.querySelector(".thanks-header");
const errorMsg = document.querySelector("#rating-error");

// 2. Listen for the form being submitted (via button click or pressing enter)
form.addEventListener("submit", (e) => {
    // Stop the browser from reloading the page on submit
    e.preventDefault();
    // declare a variable to store the selected rating value
    const selectedRating = form.rating.value;
    // exit the function if no rating has been selected
    if (!selectedRating) {
        errorMsg.classList.remove("hidden");
        return;
    }
    // use the value from selected rating to be added to the finalScore's text content property
    errorMsg.classList.add("hidden");
    finalScore.textContent = selectedRating;
    // Add code to remove the hidden class from the thankyou card, whilst hiding the rating card 
    thankYouContainer.classList.remove("hidden");
    ratingCard.classList.add("hidden");
    thanksHeader.focus();
});