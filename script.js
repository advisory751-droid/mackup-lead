document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Configuration - PUT YOUR NUMBER HERE
    const phoneNumber = "7888530462"; 

    // Get Form Values
    const occasion = document.getElementById('occasion').value;
    const type = document.getElementById('makeupType').value;
    const price = document.getElementById('price').value;
    const location = document.getElementById('location').value;

    // Create the message
    const message = `Hi! I'm interested in booking a makeup session:%0A%0A` +
                    `🌸 Occasion: ${occasion}%0A` +
                    `💄 Style: ${type}%0A` +
                    `💰 Package: ${price}%0A` +
                    `📍 Location: ${location}%0A%0A` +
                    `Is this date available?`;

    // Open WhatsApp
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
});
