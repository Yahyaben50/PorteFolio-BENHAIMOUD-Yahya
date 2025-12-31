// MODAL Restaurant
const modals = [
    {btnId: "restaurant-project", modalId: "modal-restaurant"},
    {btnId: "gestion-project", modalId: "modal-gestion"},
    {btnId: "chatbot-project", modalId: "modal-chatbot"},
    {btnId: "iot-project", modalId: "modal-iot"}
];

modals.forEach(item => {
    const btn = document.querySelector(`#${item.btnId} .btn-details`);
    const modal = document.getElementById(item.modalId);
    const close = modal.querySelector(".close");

    btn.onclick = () => modal.style.display = "block";
    close.onclick = () => modal.style.display = "none";
    window.onclick = (e) => {
        if(e.target == modal) modal.style.display = "none";
    }
});
