// Caches the target element
const targetDiv = document.querySelector(".hed-wid");
// Stores the previous scroll position
let previousPosition = window.scrollY || document.documentElement.scrollTop;
// Defines the scroll threshold
const scrollThreshold = 100;

window.addEventListener("scroll", function() {
    // Get the current scroll position
    const currentPosition = window.scrollY || document.documentElement.scrollTop;

    // Check if the user is scrolling up
    if (previousPosition > currentPosition) {
        // Check if the scroll position is above the 100px threshold
        if (currentPosition < scrollThreshold) {
            targetDiv.classList.add("glass-card");
        }
    } else {
        // Scrolling down, remove the class if it's present
        targetDiv.classList.remove("glass-card");
    }

    // Update the previous scroll position for the next iteration
    previousPosition = currentPosition;
});