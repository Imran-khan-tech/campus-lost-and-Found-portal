
// Sample lost and found items
const items = [
    {
        name: "Black Laptop",
        type: "lost",
        category: "Electronics",
        location: "Library",
        description: "Black laptop with a laptop bag.",
        icon: "💻"
    },
    {
        name: "Blue Water Bottle",
        type: "found",
        category: "Other",
        location: "Canteen",
        description: "Blue water bottle found near the canteen.",
        icon: "🧴"
    },
    {
        name: "Student ID Card",
        type: "lost",
        category: "Accessories",
        location: "Main Block",
        description: "Student identity card.",
        icon: "🪪"
    },
    {
        name: "Black Backpack",
        type: "found",
        category: "Bags",
        location: "Sports Ground",
        description: "Black backpack found near the ground.",
        icon: "🎒"
    },
    {
        name: "Mathematics Book",
        type: "lost",
        category: "Books",
        location: "Classroom 204",
        description: "Mathematics textbook with a name label.",
        icon: "📚"
    },
    {
        name: "Wireless Earbuds",
        type: "found",
        category: "Electronics",
        location: "Computer Lab",
        description: "Wireless earbuds found in the computer lab.",
        icon: "🎧"
    }
];

// Get HTML elements
const itemGrid = document.getElementById("itemGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const searchButton = document.getElementById("searchButton");
const noResults = document.getElementById("noResults");

let selectedType = "all";

// Display items on the website
function displayItems(filteredItems) {

    itemGrid.innerHTML = "";

    noResults.hidden = filteredItems.length !== 0;

    filteredItems.forEach(function(item) {

        const card = document.createElement("div");

        card.className = "item-card";

        card.innerHTML = `
            <div class="item-image">
                ${item.icon}
            </div>

            <div class="item-details">

                <span class="item-badge ${
                    item.type === "lost" ? "badge-lost" : "badge-found"
                }">
                    ${item.type.toUpperCase()}
                </span>

                <h3>${item.name}</h3>

                <p>📍 ${item.location}</p>

                <p>📁 ${item.category}</p>

                <p>${item.description}</p>

            </div>
        `;

        itemGrid.appendChild(card);

    });
}

// Search and filter items
function filterItems() {

    const keyword = searchInput.value.toLowerCase();

    const category = categoryFilter.value;

    const filteredItems = items.filter(function(item) {

        const matchesKeyword =
            item.name.toLowerCase().includes(keyword) ||
            item.description.toLowerCase().includes(keyword) ||
            item.location.toLowerCase().includes(keyword);

        const matchesCategory =
            category === "all" || item.category === category;

        const matchesType =
            selectedType === "all" || item.type === selectedType;

        return matchesKeyword && matchesCategory && matchesType;

    });

    displayItems(filteredItems);
}

// Search button
searchButton.addEventListener("click", filterItems);

// Search while typing
searchInput.addEventListener("input", filterItems);

// Category filter
categoryFilter.addEventListener("change", filterItems);

// Lost and Found filter buttons
document.querySelectorAll(".filter-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        selectedType = button.dataset.type;

        document.querySelectorAll(".filter-btn").forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterItems();

    });

});

// Lost and Found category cards
document.querySelectorAll(".category-card").forEach(function(button) {

    button.addEventListener("click", function() {

        selectedType = button.dataset.type;

        document.querySelectorAll(".filter-btn").forEach(function(btn) {

            btn.classList.toggle(
                "active",
                btn.dataset.type === selectedType
            );

        });

        filterItems();

        document.getElementById("items").scrollIntoView({
            behavior: "smooth"
        });

    });

});

// Navigation Lost and Found links
document.querySelectorAll("[data-nav-type]").forEach(function(link) {

    link.addEventListener("click", function() {

        selectedType = link.dataset.navType;

        document.querySelectorAll(".filter-btn").forEach(function(btn) {
            btn.classList.toggle(
                "active",
                btn.dataset.type === selectedType
            );
        });

        filterItems();

    });

});

// View all items
document.getElementById("showAllButton").addEventListener("click", function() {

    selectedType = "all";
    searchInput.value = "";
    categoryFilter.value = "all";

    document.querySelectorAll(".filter-btn").forEach(function(button) {
        button.classList.toggle("active", button.dataset.type === "all");
    });

    filterItems();

});

// Show all items when website opens
displayItems(items);
