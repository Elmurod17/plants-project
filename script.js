document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', () => {
    alert('Welcome to Green Bloom 🌿! Enjoy your plant journey.');
  });
});

function sendMessage(event) {
  event.preventDefault();
  alert("Message sent successfully 🌸 We'll get back to you soon!");
}

document.querySelectorAll('.card button')?.forEach(btn => {
  btn.addEventListener('click', () => {
    alert('Added to cart 🪴');
  });
});
