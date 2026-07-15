// mobile navigation menu toggle
const menuButton = document.querySelector(".menu-btn");
const navigation = document.querySelector(".nav-links");

if (menuButton && navigation) {

    menuButton.addEventListener("click", () => {

        const isExpanded =
            menuButton.getAttribute("aria-expanded") === "true";

        navigation.classList.toggle("show");

        menuButton.setAttribute(
            "aria-expanded",
            !isExpanded
        );

    });

}

// close mobile menu after selecting a navigation link
document
    .querySelectorAll(".nav-links a")
    .forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("show");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });


// update active navigation link based on current section
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (scrollY >= sectionTop) {

            current = section.id;

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${current}`) {

            link.classList.add("active");

        }

    });

});


// fetch portfolio data from json file
fetch("data/data.json")

    .then(response => response.json())

    .then(data => {

        loadSkills(data.skills);
        loadProjects(data.projects);
        loadCertifications(data.certifications);
        loadEducation(data.education);

    })

    .catch(error => console.error(error));


// generate skill cards from json data
function loadSkills(skills) {

    const container = document.getElementById("skills-container");

    skills.forEach(skill => {

        const card = document.createElement("article");

        card.className = "skill-card";

        card.innerHTML = `
            <h3>${skill.title}</h3>
            <p>${skill.description}</p>
        `;

        container.appendChild(card);

    });

}


// generate project cards from json data
function loadProjects(projects) {

    const container = document.getElementById("projects-container");

    projects.forEach(project => {

        container.insertAdjacentHTML(
            "beforeend",
            `
            <article class="project-card">

                <div class="project-image">

                    <img src="${project.image}" alt="${project.title}">

                </div>

                <div class="project-content">

                    <span class="project-tag">
                        ${project.category}
                    </span>

                    <h3>${project.title}</h3>

                    <p>${project.description}</p>

                    <p class="tech-stack">
                        ${project.tech}
                    </p>

                    <div class="project-buttons">

                        <a href="${project.link}"
                           target="_blank"
                           rel="noopener noreferrer"
                           class="btn-primary">

                            ${project.button}

                        </a>

                    </div>

                </div>

            </article>
            `
        );

    });

}


// generate certification cards from json data
function loadCertifications(certifications) {

    const container = document.getElementById("certifications-container");

    certifications.forEach(cert => {

        container.insertAdjacentHTML(
            "beforeend",
            `
            <article class="certification-card">

                <img src="${cert.image}"
                     alt="${cert.title}"
                     class="certificate-thumbnail">

                <div class="certification-content">

                    <h3>${cert.title}</h3>

                    <p>${cert.description}</p>

                    <span class="cert-year">
                        ${cert.year}
                    </span>

                    <div class="certificate-buttons">

                        <a href="${cert.image}"
                           target="_blank"
                           rel="noopener noreferrer"
                           class="btn-primary">

                            View Certificate

                        </a>

                    </div>

                </div>

            </article>
            `
        );

    });

}


// generate education cards from json data
function loadEducation(education) {

    const container = document.getElementById("education-container");

    education.forEach(item => {

        container.insertAdjacentHTML(
            "beforeend",
            `
            <article class="education-card">

                <div class="education-content">

                    <span class="education-year">
                        ${item.year}
                    </span>

                    <h3>${item.school}</h3>

                    <h4>${item.program}</h4>

                    <p>${item.description}</p>

                </div>

            </article>
            `
        );

    });

}


// update footer year automatically
document.getElementById("year").textContent =
    new Date().getFullYear();