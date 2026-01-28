document.getElementById("formOrcamento").addEventListener("submit", function(e) {
  e.preventDefault();

  alert(
    "Solicitação enviada com sucesso!\n\n" +
    "Em breve entraremos em contato para dar continuidade ao seu orçamento."
  );

  this.reset();
});
