
document.addEventListener('DOMContentLoaded', function () {
    var addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(function (button) {
        button.addEventListener('click', addToCart);
    });
    function addToCart(event) {
        var button = event.target;
        var product = button.parentElement.parentElement;
        var productId = product.dataset.id;
        var productName = product.querySelector('h3').textContent;
        var productPrice = parseFloat(product.querySelector('p').textContent.split('$')[1]);
        var cartItem = {
            id: productId,
            name: productName,
            price: productPrice
        };
        // Retrieve existing cart items from localStorage
        var cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
        cartItems.push(cartItem);
        // Save updated cart items to localStorage
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
        // Redirect to cart page
        window.location.href = 'cart.html';
    }
});