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

fetch("data/data.json")
    .then(response => response.json())
    .then(data => {
        loadSkills(data.skills);
        loadProjects(data.projects);
        loadCertifications(data.certifications);
        loadEducation(data.education);
    })
    .catch(error => console.error(error));

function loadSkills(skills) {

    const container = document.getElementById("skills-container");

    skills.forEach(skill => {

        container.innerHTML += `
            <article class="skill-card">

                <h3>${skill.title}</h3>

                <p>${skill.description}</p>

            </article>
        `;

    });

}

function loadProjects(projects) {

    const container = document.getElementById("projects-container");

    projects.forEach(project => {

        container.innerHTML += `
            <article class="project-card">

                <div class="project-image">

                    <img src="${project.image}" alt="${project.title}">

                </div>

                <div class="project-content">

                    <span class="project-tag">

                        ${project.category}

                    </span>

                    <h3>

                        ${project.title}

                    </h3>

                    <p>

                        ${project.description}

                    </p>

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
        `;

    });

}

function loadCertifications(certifications) {

    const container = document.getElementById("certifications-container");

    certifications.forEach(cert => {

        container.innerHTML += `
            <article class="certification-card">

                <img src="${cert.image}"
                     alt="${cert.title}"
                     class="certificate-thumbnail">

                <div class="certification-content">

                    <h3>${cert.title}</h3>

                    <p>${cert.description}</p>

                    <span class="cert-year">${cert.year}</span>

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
        `;

    });

}

function loadEducation(education) {

    const container = document.getElementById("education-container");

    education.forEach(item => {

        container.innerHTML += `
            <article class="education-card">

                <div class="education-content">

                    <span class="education-year">

                        ${item.year}

                    </span>

                    <h3>

                        ${item.school}

                    </h3>

                    <h4>

                        ${item.program}

                    </h4>

                    <p>

                        ${item.description}

                    </p>

                </div>

            </article>
        `;

    });

}

document.getElementById("year").textContent = new Date().getFullYear();