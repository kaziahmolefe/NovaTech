document.addEventListener("DOMContentLoaded", function() {
    //Display the current date on the dashboard
    const currentDate = document.getElementById("currentDate");

    if (currentDate) {
        currentDate.textContent = new Intl.DateTimeFormat("en-ZA", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }).format(new Date());
    }

    //Resource library search and category filtering
    const searchInput = document.getElementById("resourceSearch");
    const categorgyFilter = document.getElementById("categoryFilter");
    const resourceCards = Array.form(
        document.querySelectorAll(".resource-card")
    );
    const resourceCount = document.getElementById("resourceCount");
    const emptyState = document.getElementById("emptyState");
    const resourcesGrid = document.getElementById("resourcesGrid");

    function filterResources() {
        if (!searchInput || !categorgyFilter) return;

        const searchTerm = searchInput.value.trim().toLowerCase();
        const selectedCategory = categorgyFilter.value;
        let visibleCount = 0;

        resourceCards.forEach(function(card) {
            const searchableText = (
                card.dataset.search + " " + card.textContent
            ).toLowerCase();

            const matchesSearch = searchableText.includes(searchTerm);
            const mathesCategory =
                selectedCategory === "all" ||
                card.dataset.category === selectedCategory;

            const isVisible = matchesSearch && mathesCategory;

            card.hidden = !isVisible;

            if (isVisible) {
                visibleCount++;
            }
        });

        if (resourceCount) {
            resourceCount.textContent = visibleCount + (visibleCount === 1 ? " resource": " resources");
        }

        if (emptyState) {
            emptyState.hidden = visibleCount !== 0;
        }

        if (resourcesGrid) {
            resourcesGrid.hidden = visibleCount === 0;
        }
    }

    if (searchInput) {
        searchInput.addEventListener("input", filterResources);
    }

    //Initialise the resource count when the Resources Tab opens
    filterResources();
});