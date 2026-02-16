const searchBar = document.getElementById("searchBar");
const dropdown = document.getElementById("dropdown");

// Show dropdown on click
searchBar.addEventListener("click", function() {
    dropdown.style.display = "block";
});

// Hide dropdown when clicking outside
document.addEventListener("click", function(e) {
    if (!e.target.closest(".search-container")) {
        dropdown.style.display = "none";
    }
});

// Select option
function selectOption(value) {
    searchBar.value = value;
    dropdown.style.display = "none";
}

