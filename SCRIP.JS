document.getElementById("commandeForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const inputs = document.querySelectorAll("#commandeForm input");
  const nom = inputs[0].value.trim();
  const produit = inputs[1].value.trim();

  const message = `Bonjour, je m'appelle ${nom} et je souhaite commander : ${produit}`;
  const whatsappURL = `https://wa.me/1234567890?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL, '_blank');
});