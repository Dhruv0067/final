/* Clothify - Catalog Logic */

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('product-grid');
    const resultsCount = document.getElementById('results-count');
    const categoryTitle = document.getElementById('category-title');

    // Get Category from URL
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');

    if (categoryParam) {
        categoryTitle.textContent = `${categoryParam} Collection`;
        // Pre-check the checkbox
        const checkbox = document.getElementById(`cat-${categoryParam.toLowerCase()}`);
        if (checkbox) checkbox.checked = true;
    }

    renderProducts(filterProducts());
});

function updatePriceLabel(val) {
    document.getElementById('price-label').textContent = `₹${parseInt(val).toLocaleString('en-IN')}`;
}

function filterProducts() {
    const urlParams = new URLSearchParams(window.location.search);
    const initialCategory = urlParams.get('category');

    const selectedCategories = Array.from(document.querySelectorAll('input[type="checkbox"]:checked')).map(cb => cb.value);
    const maxPrice = parseInt(document.getElementById('price-range').value);
    const sortBy = document.getElementById('sort-by').value;

    let filtered = products;

    // Apply Category Filter (use URL param if no checkboxes selected)
    if (selectedCategories.length > 0) {
        filtered = filtered.filter(p => selectedCategories.includes(p.category));
    } else if (initialCategory) {
        filtered = filtered.filter(p => p.category === initialCategory);
    }

    // Apply Price Filter
    filtered = filtered.filter(p => p.price <= maxPrice);

    // Apply Sorting
    if (sortBy === 'low-high') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'high-low') {
        filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
}

function renderProducts(items) {
    const grid = document.getElementById('product-grid');
    const resultsCount = document.getElementById('results-count');

    resultsCount.textContent = `Showing ${items.length} products`;
    grid.innerHTML = '';

    if (items.length === 0) {
        grid.innerHTML = '<div class="col-12 text-center py-5"><p class="text-muted">No products found matching your filters.</p></div>';
        return;
    }

    items.forEach(product => {
        const col = document.createElement('div');
        col.className = 'col-md-4 col-sm-6 mb-4';
        col.innerHTML = `
            <div class="product-card" data-aos="fade-up">
                <div class="product-img-wrapper" onclick="location.href='product-details.html?id=${product.id}'">
                    <img src="${product.image}" alt="${product.name}" class="product-img">
                </div>
                <div class="product-info mt-3">
                    <span class="extra-small text-uppercase letter-spacing-1 text-muted">${product.category}</span>
                    <h6 class="mt-1 mb-1">${product.name}</h6>
                    <p class="product-price fw-bold">₹${product.price.toLocaleString('en-IN')}</p>
                    <button class="btn btn-sm btn-premium w-100 rounded-0 mt-2" onclick="addToCart('${product.name}')">Add to Bag</button>
                </div>
            </div>
        `;
        grid.appendChild(col);
    });
}

function applyFilters() {
    renderProducts(filterProducts());
}

function resetFilters() {
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
    document.getElementById('price-range').value = 20000;
    updatePriceLabel(20000);
    document.getElementById('sort-by').value = 'featured';

    // Clear URL param without refreshing
    const url = new URL(window.location);
    url.searchParams.delete('category');
    window.history.pushState({}, '', url);

    document.getElementById('category-title').textContent = 'Our Collections';
    renderProducts(products);
}

function addToCart(name) {
    // Simple alert for now, can be expanded to full cart logic
    alert(`${name} added to your bag!`);
}
