// Function to add items to the cart and save them in localStorage
function addToCart() {
    const form = document.getElementById('menu-form');
    const formData = new FormData(form);

    let cartItems = [];
    
    formData.forEach((value, key) => {
        if (key.startsWith('menu-quantity-')) {
            const menuItem = key.replace('menu-quantity-', '');
            const quantity = parseInt(value, 10);
            if (quantity > 0) {
                cartItems.push(`${menuItem.charAt(0).toUpperCase() + menuItem.slice(1)}: ${quantity}`);
            }
        } else if (key.startsWith('coffee-quantity-')) {
            const coffeeType = key.replace('coffee-quantity-', '');
            const quantity = parseInt(value, 10);
            if (quantity > 0) {
                cartItems.push(`${coffeeType.charAt(0).toUpperCase() + coffeeType.slice(1)} Coffee: ${quantity}`);
            }
        }
    });

    // Save cart items in localStorage
    localStorage.setItem('cartItems', JSON.stringify(cartItems));

    alert('Items added to cart!');
}

// Function to display cart items
function displayCartItems() {
    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    const cartItemsList = document.getElementById('cart-items');

    if (cartItems.length > 0) {
        cartItemsList.innerHTML = cartItems.map(item => `<li>${item}</li>`).join('');
    } else {
        cartItemsList.innerHTML = '<li>Your cart is empty.</li>';
    }
}

// Function to handle checkout
function checkout() {
    // Redirect to confirmation page
    window.location.href = 'confirmation.html';
}

// Function to display order details on confirmation page
function displayOrderDetails() {
    const orderDetails = JSON.parse(localStorage.getItem('cartItems')) || [];
    const orderDetailsList = document.getElementById('order-details');

    if (orderDetails.length > 0) {
        orderDetailsList.innerHTML = orderDetails.map(item => `<li>${item}</li>`).join('');
    } else {
        orderDetailsList.innerHTML = '<li>Your cart is empty.</li>';
    }
}

// Function to handle navigation to home page
function goHome() {
    window.location.href = 'index.html';
}

// Call displayCartItems function on page load for the cart page
if (window.location.pathname.endsWith('cart.html')) {
    displayCartItems();
}

// Call displayOrderDetails function on page load for the confirmation page
if (window.location.pathname.endsWith('confirmation.html')) {
    displayOrderDetails();
}
