

const searchInput = document.getElementById("product-search");
const productCards = document.querySelectorAll(".product-card");
const filterButtons = document.querySelectorAll(".filter-btn");
const noResults = document.getElementById("no-results");

let selectedCategory = "all";

function filterProducts() {

    const searchText = searchInput.value.toLowerCase().trim();

    let visibleProducts = 0;

    productCards.forEach(function(card) {

        const productName = card.querySelector("h2")
            .textContent.toLowerCase();

        const productCategory = card.dataset.category;

        const matchesSearch =
            productName.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            productCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {

            card.style.display = "";
            visibleProducts++;

        } else {

            card.style.display = "none";

        }

    });

    noResults.hidden = visibleProducts !== 0;

}



if (searchInput) {

    searchInput.addEventListener("input", filterProducts);

    

    filterButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            selectedCategory = button.dataset.category;

            filterButtons.forEach(function(btn) {
                btn.classList.remove("selected");
            });

            button.classList.add("selected");

            filterProducts();

        });

    });

}


// Newsletter subscription form

const newsletterForm =
    document.getElementById("newsletter-form");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email =
            document.getElementById("newsletter-email").value.trim();

        const message =
            document.getElementById("newsletter-message");

        if (email === "") {

            message.textContent =
                "Please enter your email address.";

            message.className = "error";

        } else {

            message.textContent =
                "Thank you! Your email has been validated.";

            message.className = "success";

            newsletterForm.reset();

        }

    });

}


// Contact form validation

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("full-name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const subject =
            document.getElementById("subject").value;

        const userMessage =
            document.getElementById("message").value.trim();

        const formMessage =
            document.getElementById("form-message");

        if (name === "" || email === "" ||
            subject === "" || userMessage === "") {

            formMessage.textContent =
                "Please complete all fields.";

            formMessage.className = "error";

        } else if (userMessage.length < 10) {

            formMessage.textContent =
                "Please enter a message of at least 10 characters.";

            formMessage.className = "error";

        } else {

            formMessage.textContent =
                "Thank you, " + name +
                "! Your message has been validated.";

            formMessage.className = "success";

            contactForm.reset();

        }

    });

}

