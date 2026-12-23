const cakeCards = document.querySelectorAll(".cake-card");

const filterButtons = document.querySelectorAll("[data-filter]");

const filterContainer = document.querySelector(".cake-filters");

const filterStatus = document.getElementById("filter-status");


//Filtering Function
function filterCakes(selectedCategory) {

    let visibleCount = 0;

    cakeCards.forEach(function (cake) {

        const cakeCategory = cake.dataset.category;

        if (
            selectedCategory === 'all' || 
            cakeCategory === selectedCategory
        ) {

            cake.classList.remove("hidden");
            visibleCount++;

        } else {

            cake.classList.add(".hidden");

        }
    });
    
    filterStatus.textContent = `${visibleCount} cake(s) found.`;

}

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedCategory = button.dataset.filter;

        filterCakes(selectedCategory);

        filterButtons.forEach(function (item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

    });
});

// Progressive Enhancement
if (
    cakeCards.length > 0 && 
    filterButtons.length > 0 &&
    filterContainer && 
    filterStatus
) {
    filterContainer.hidden = false;

    const allButton = document.querySelector('[data-filter="all"]');

    allButton.classList.add("active");

    filterCakes("all");
}

