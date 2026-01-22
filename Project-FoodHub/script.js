// Back to Top Button
const backToTop = document.querySelector('.back-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 200) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});


// Cart Functionality

// Sample items with their prices
const menuItems = {
    // burgers
    classic_burger: { name: "Classic Burger", price: 5.99 },
    cheese_burger: { name: "Cheese Burger", price: 7.99 },
    chicken_burger: { name: "Spicy Chicken Burger", price: 6.49 },
    veggie_burger: { name: "Veggie Supreme Burger", price: 5.49 },
    mushroom_burger: { name: "Mushroom Swiss Burger", price: 6.99 },
    double_burger: { name: "Double Trouble Burger", price: 8.49 },

    // pizzas
    cheese_pizza: { name: "Cheese Pizza", price: 8.99 },
    pepperoni_pizza: { name: "Pepperoni Feast Pizza", price: 11.49 },
    bbq_pizza: { name: "BBQ Chicken Pizza", price: 12.99 },
    margherita_pizza: { name: "Margherita Pizza", price: 9.99 },
    veggie_pizza: { name: "Viggie Delight Pizza", price: 10.49 },
    hawaiian_pizza: { name: "Hawaiian Pizza", price: 11.99 },

    // sodas
    coka_cola: { name: "Classic Coka-cola", price: 1.99 },
    pepsi: { name: "Pepsi-cola", price: 1.99 },
    sprite: { name: "Sprite", price: 1.99 },
    fanta: { name: "Fanta", price: 1.99 },
    // juices
    lemon: { name: "Lemon Juice", price: 2.99 },
    avocado: { name: "Avocado Juice", price: 2.99 },
    orange: { name: "Ornage Juice", price: 2.99 },
    pineapple: { name: "Pineapple Juice", price: 2.99 },
    apple: { name: "Apple Juice", price: 2.99 },
    kiwi: { name: "Kiwi Juice", price: 2.99 },
    //milkshakes
    strawberry: { name: "Strawberry Milkshake", price: 4.49},
    chocolate: { name: "Chocolate Milkshake", price: 4.49},
    vanilla: { name: "Vanilla Milkshake", price: 4.49},

    // snacks
    fries: { name: "Crispy Fries", price: 3.49},
    mozzarella: { name: "Mozzarella Sticks", price: 3.99},
    wings: { name: "Buffallo Wings", price: 6.99},
    rings: { name: "Onion Rings", price: 3.49},
    bread: { name: "Garlic Bread", price: 4.49},

};

// Cart array to store selected items
let cart = [];

// Function to add items to the cart
function addToCart(itemKey) {
    const item = menuItems[itemKey];
    if (item) {
        cart.push(item);
        updateCart();
    }
}

// Function to remove an item from the cart
function removeFromCart(index) {
    cart.splice(index, 1); // Remove the item at the specified index
    updateCart();
}

// Function to calculate the total amount
function calculateTotal() {
    return cart.reduce((total, item) => total + item.price, 0).toFixed(2);
}

// Function to update the cart display
function updateCart() {
    const cartSection = document.getElementById("cart-items");
    const totalAmount = document.getElementById("cart-total");

    // Clear current cart display
    cartSection.innerHTML = "";

    // Add each item in the cart to the display
    cart.forEach((item, index) => {
        const listItem = document.createElement("li");
        listItem.className = "list-group-item d-flex justify-content-between align-items-center";

        // Add item name and price
        listItem.textContent = `${item.name} - $${item.price.toFixed(2)}`;

        // Add a remove button
        const removeButton = document.createElement("button");
        removeButton.className = "btn btn-danger btn-sm";
        removeButton.textContent = "Remove";
        removeButton.onclick = () => removeFromCart(index);

        // Append the remove button to the list item
        listItem.appendChild(removeButton);

        // Append the list item to the cart section
        cartSection.appendChild(listItem);
    });

    // Update the total amount
    totalAmount.textContent = `Total: $${calculateTotal()}`;
}

// Function to proceed to checkout
function proceedToCheckout() {
    if (cart.length === 0) {
        alert("Your cart is empty. Add items to proceed to checkout.");
    } else {
        alert(`Thank you for your order! Your total is $${calculateTotal()}.`);
        cart = []; // Clear the cart
        updateCart(); // Update the display
    }
}

// Function to continue ordering (scrolls back to the menu section)
function continueOrdering() {
    document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
}

// Event listeners for buttons (assuming button IDs are set)
// //burgers
document.getElementById("add-classic-burger").addEventListener("click", () => addToCart("classic_burger"));
document.getElementById("add-cheese-burger").addEventListener("click", () => addToCart("cheese_burger"));
document.getElementById("add-chicken-burger").addEventListener("click", () => addToCart("chicken_burger"));
document.getElementById("add-veggie-burger").addEventListener("click", () => addToCart("veggie_burger"));
document.getElementById("add-mushroom-burger").addEventListener("click", () => addToCart("mushroom_burger"));
document.getElementById("add-double-burger").addEventListener("click", () => addToCart("double_burger"));
//pizzas
document.getElementById("add-cheese-pizza").addEventListener("click", () => addToCart("cheese_pizza"));
document.getElementById("add-pepperoni-pizza").addEventListener("click", () => addToCart("pepperoni_pizza"));
document.getElementById("add-bbq-pizza").addEventListener("click", () => addToCart("bbq_pizza"));
document.getElementById("add-margherita-pizza").addEventListener("click", () => addToCart("cheese_pizza"));
document.getElementById("add-veggie-pizza").addEventListener("click", () => addToCart("veggie_pizza"));
document.getElementById("add-hawaiian-pizza").addEventListener("click", () => addToCart("hawaiian_pizza"));
//sodas
document.getElementById("add-coka-cola").addEventListener("click", () => addToCart("coka_cola"));
document.getElementById("add-pepsi").addEventListener("click", () => addToCart("pepsi"));
document.getElementById("add-sprite").addEventListener("click", () => addToCart("sprite"));
document.getElementById("add-fanta").addEventListener("click", () => addToCart("fanta"));
//juices
document.getElementById("add-lemon").addEventListener("click", () => addToCart("lemon"));
document.getElementById("add-avocado").addEventListener("click", () => addToCart("avocado"));
document.getElementById("add-orange").addEventListener("click", () => addToCart("orange"));
document.getElementById("add-apple").addEventListener("click", () => addToCart("apple"));
document.getElementById("add-pineapple").addEventListener("click", () => addToCart("pineapple"));
document.getElementById("add-kiwi").addEventListener("click", () => addToCart("kiwi"));
//milkshakes
document.getElementById("add-strawberry").addEventListener("click", () => addToCart("strawberry"));
document.getElementById("add-chocolate").addEventListener("click", () => addToCart("chocolate"));
document.getElementById("add-vanilla").addEventListener("click", () => addToCart("vanilla"));

// snacks
document.getElementById("add-fries").addEventListener("click", () => addToCart("fries"));
document.getElementById("add-mozzarella").addEventListener("click", () => addToCart("mozzarella"));
document.getElementById("add-wings").addEventListener("click", () => addToCart("wings"));
document.getElementById("add-rings").addEventListener("click", () => addToCart("rings"));
document.getElementById("add-bread").addEventListener("click", () => addToCart("bread"));

document.getElementById("checkout-button").addEventListener("click", proceedToCheckout);
document.getElementById("continue-button").addEventListener("click", continueOrdering);

function proceedToCheckout() {
    if (cart.length === 0) {
        alert("Your cart is empty. Add items to proceed to checkout.");
    } else {
        const modalCartItems = document.getElementById("modal-cart-items");
        const modalCartTotal = document.getElementById("modal-cart-total");

        // Clear modal cart display
        modalCartItems.innerHTML = "";

        // Add items to the modal cart
        cart.forEach(item => {
            const listItem = document.createElement("li");
            listItem.className = "list-group-item";
            listItem.textContent = `${item.name} - $${item.price.toFixed(2)}`;
            modalCartItems.appendChild(listItem);
        });

        // Update total amount in modal
        modalCartTotal.textContent = `Total: $${calculateTotal()}`;

        // Show the modal
        const checkoutModal = new bootstrap.Modal(document.getElementById("checkoutModal"));
        checkoutModal.show();
    }
}

function confirmOrder() {
    alert("Order confirmed! Thank you for choosing FoodHub.");
    cart = [];
    updateCart();
    document.getElementById("checkoutModal").querySelector(".btn-close").click();
}

// Review Functionality

const stars = document.querySelectorAll('.star-rating i');
let selectedStars = 0;

// Hover & click logic
stars.forEach(star => {
    star.addEventListener('mouseover', () => {
        const value = parseInt(star.dataset.value);
        highlightStars(value);
    });

    star.addEventListener('click', () => {
        selectedStars = parseInt(star.dataset.value);
        highlightStars(selectedStars);
    });

    star.addEventListener('mouseout', () => {
        highlightStars(selectedStars);
    });
});

// Highlight stars function
function highlightStars(count) {
    stars.forEach(star => {
        if (parseInt(star.dataset.value) <= count) {
            star.classList.add('filled');
            star.classList.remove('far');
            star.classList.add('fas');
        } else {
            star.classList.remove('filled');
            star.classList.remove('fas');
            star.classList.add('far');
        }
    });
}

// Submit review dynamically
const stars = document.querySelectorAll('.star-rating i');
let selectedStars = 0;

// Hover & click logic
stars.forEach(star => {
    star.addEventListener('mouseover', () => {
        const value = parseInt(star.dataset.value);
        highlightStars(value);
    });

    star.addEventListener('click', () => {
        selectedStars = parseInt(star.dataset.value);
        highlightStars(selectedStars);
    });

    star.addEventListener('mouseout', () => {
        highlightStars(selectedStars);
    });
});

// Function to highlight stars
function highlightStars(count) {
    stars.forEach(star => {
        if (parseInt(star.dataset.value) <= count) {
            star.classList.add('filled');
            star.classList.remove('far');
            star.classList.add('fas');
        } else {
            star.classList.remove('filled');
            star.classList.remove('fas');
            star.classList.add('far');
        }
    });
}

// Submit review dynamically
document.getElementById('review-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const reviewText = this.querySelector('textarea').value;
    const reviewerName = this.querySelector('#reviewer-name').value.trim();

    if(selectedStars === 0){
        alert("Please select a star rating!");
        return;
    }

    const reviewContainer = document.createElement('div');
    reviewContainer.className = 'col-md-6';
    reviewContainer.innerHTML = `
        <div class="card p-3 shadow-sm mb-3 bg-dark text-warning">
            <p>"${reviewText}"</p>
            <div class="stars mb-2">
                ${'<i class="fas fa-star"></i>'.repeat(selectedStars) + '<i class="far fa-star"></i>'.repeat(5-selectedStars)}
            </div>
            <p class="mb-0 text-muted">- ${reviewerName}</p>
        </div>
    `;

    document.getElementById('reviews-container').appendChild(reviewContainer);

    // Reset form
    this.reset();
    selectedStars = 0;
    highlightStars(0);
});

