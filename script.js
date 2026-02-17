const fabContainer = document.getElementById('fabContainer');
const fabMainBtn = fabContainer.querySelector('.fab-main');

// Abre ao passar o mouse
fabMainBtn.addEventListener('mouseenter', function () {
    fabContainer.classList.add('active');
});

// Alterna ao clicar
fabMainBtn.addEventListener('click', function (e) {
    e.preventDefault();
    fabContainer.classList.toggle('active');
});

// Fecha se clicar fora
document.addEventListener('click', function (event) {
    if (!fabContainer.contains(event.target)) {
        fabContainer.classList.remove('active');
    }
});
document.getElementById("contact-form")
.addEventListener("submit", function(event) {
    event.preventDefault();

    emailjs.sendForm(
        "service_ai740mg",
        "template_0vg4b18",
        this
    )
    .then(function() {
        alert("Mensagem enviada com sucesso!");
        document.getElementById("contact-form").reset();
    })
    .catch(function(error) {
        alert("Erro ao enviar mensagem.");
        console.log(error);
    });
});