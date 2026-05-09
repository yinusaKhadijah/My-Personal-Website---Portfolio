/*To the Top button Script*/

// Get the "Back to Top" button element
const topBtn = document.getElementById("topBtn");

// Show or hide the button based on scroll position
window.addEventListener("scroll", () =>{
  if(window.scrollY > 200){
    topBtn.style.display = "block"; // Show button after scrolling down
  } else{
    topBtn.style.display = "none";  // Hide button near the top
  }
});

// Smoothly scroll back to the top when button is clicked
topBtn.addEventListener("click", () =>{
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


/*Header Menu Script*/

// Get the menu bar icon and the mobile menu
const menuBar = document.getElementById("menuBar");
const mobileMenu = document.getElementById('mobileMenu');

// Toggle the mobile menu visibility when the menu is clicked
menuBar.addEventListener("click", () =>{
  mobileMenu.classList.toggle("show");
});


/*Interest.html JavaScript (Quotes)*/

// Select all elements with the class "quote-box"
const quotes = document.querySelectorAll(".quote-box");
// Keeps track of the current visible quote
  let current = 0;

// Function to display a specific quote
  function showQuote(index) {
    // Loop through all quotes
    quotes.forEach((q, i) => {
      q.classList.toggle('active', i === index);
    });
  }

// Function to go to the next quote
  function nextQuote() {
    // % quotes.length ensures it loops back to 0 at the end
    current = (current + 1) % quotes.length;
    showQuote(current);
  }

// Function to go to the previous quote
  function prevQuote() {
    // + quotes.length ensures it doesn't go negative
    current = (current - 1 + quotes.length) % quotes.length;
    // Show the updated quote
    showQuote(current);
  }
