document.addEventListener("DOMContentLoaded", () => {
    // Navbar Toggle for Mobile View
    const navbar = document.getElementById("navbar");
    const menuToggle = document.createElement("div");
    menuToggle.innerHTML = "&#9776;";
    menuToggle.style.fontSize = "28px";
    menuToggle.style.cursor = "pointer";
    menuToggle.style.display = "none";
    navbar.prepend(menuToggle);

    const navList = document.querySelector("#navbar ul");
    menuToggle.addEventListener("click", () => {
        navList.classList.toggle("show");
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            navList.classList.remove("show");
        }
    });

    // Smooth Scroll Effect for Buttons
    document.querySelectorAll("a[href^='#']").forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute("href")).scrollIntoView({
                behavior: "smooth"
            });
        });
    });

    // Contact Form Validation
    document.querySelector("form")?.addEventListener("submit", (event) => {
        event.preventDefault();
        let name = document.getElementById("Name").value.trim();
        let email = document.getElementById("email").value.trim();
        let phone = document.getElementById("phone").value.trim();
        let message = document.getElementById("Message").value.trim();

        if (name === "" || email === "" || phone === "" || message === "") {
            alert("All fields are required!");
            return;
        }
        if (!/^[a-zA-Z ]+$/.test(name)) {
            alert("Name should contain only alphabets!");
            return;
        }
        if (!/^[0-9]{10}$/.test(phone)) {
            alert("Enter a valid 10-digit phone number!");
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert("Enter a valid email address!");
            return;
        }
        alert("Form submitted successfully!");
    });

    // Services Section Hover Animation
    document.querySelectorAll(".box").forEach(box => {
        box.addEventListener("mouseover", () => {
            box.style.transform = "scale(1.1)";
            box.style.transition = "0.3s";
        });
        box.addEventListener("mouseout", () => {
            box.style.transform = "scale(1)";
        });
    });

    // ✅ Order Now Button Navigation (Fixed placement)
    const orderButtons = document.querySelectorAll(".order-now");
    orderButtons.forEach(button => {
        button.addEventListener("click", () => {
            window.location.href = "order-now.html";
        });
    });
});
