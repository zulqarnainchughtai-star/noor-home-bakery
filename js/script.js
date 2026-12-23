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


// Whatsapp Link generation and size selection.

const WHATSAPP_NUMBER = "92XXXXXXXXXX";

function createWhatsAppLink(cakeName, cakeSize) {

    const message = `
        Hello Noor Home Bakery!

        I would like to pre-order: 

        Cake: ${cakeName}
        Size: ${cakeSize}

        Please confirm availability and delivery details.

        Thank you!
    `;

    const encodedMessage = encodeURIComponent(message);

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    return whatsappURL;

}


cakeCards.forEach(function (card) {

    const cakeNameEl = card.querySelector("h3");
    const sizeSelector = card.querySelector(".cake-size");
    const orderLink = card.querySelector(".cake-order-link");

    if (!cakeNameEl || !sizeSelector || !orderLink) {
        return;
    }

    const cakeName = cakeNameEl.textContent.trim();

    function updateOrderLink() {
        
        const selectedSize = sizeSelector.value;
        orderLink.href = createWhatsAppLink(cakeName, selectedSize);
    }

    sizeSelector.addEventListener("change", updateOrderLink);

    updateOrderLink();

})