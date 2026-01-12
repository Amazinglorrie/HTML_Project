document.addEventListener("DOMContentLoaded", () => {
    const servicesSection = document.querySelector("#services");
    const servicesText = servicesSection.querySelector("p");
    const servicesTitle = servicesSection.querySelector("h2");

    servicesTitle.style.cursor = "pointer";

    servicesTitle.addEventListener("click", () => {
        if (servicesText.style.display === "none") {
            servicesText.style.display = "block";
        } else {
            servicesText.style.display = "none";
        }
    });
});