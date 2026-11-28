// Array of Subject Objects
 
const subjects = [

    {
        code: "SSE",
        name: "Software System Engineering",
        description: "Explore software development, programming and system architecture.",
        category: "software-engineering",
        icon: "../images/icons/software_engineer.png",
        link: "#"
    },

    {
        code: "CE",
        name: "Communication Engineering",
        description: "Discover computer networks, telecommunications and communication systems.",
        category: "communication-engineering",
        icon: "../images/icons/network.png",
        link: "#"
    },

    {
        code: "DE",
        name: "Data Engineering",
        description: "Learn about databases, data processing and data management.",
        category: "data-engineering",
        icon: "../images/icons/data_engineering.png",
        link: "#"
    },

    {
        code: "WMP",
        name: "Web & Mobile Programming",
        description: "Explore web development, mobile applications and programming.",
        category: "web-programming",
        icon: "../images/icons/web_develop.png",
        link: "#"
    },

    {
        code: "CS",
        name: "Cyber Security",
        description: "Discover cybersecurity, network security and information protection.",
        category: "cyber",
        icon: "../images/icons/cyber-security.png",
        link: "#"
    },

    {
        code: "GM",
        name: "Graphics and Multimedia",
        description: "Explore graphic design, digital media and multimedia technologies.",
        category: "graphics",
        icon: "../images/icons/graphic_design.png",
        link: "#"
    }

];


// Marrja e elementeve HTML

const subjectsGrid = document.getElementById("subjectsGrid");
const searchInput = document.querySelector(".subject_search");
const categoryFilter = document.getElementById("category");
const noResults = document.getElementById("noResults");


// Gjenerimi i kategorive nga array

function renderCategories() {

    subjects.forEach(subject => {

        const option = document.createElement("option");

        option.value = subject.category;
        option.textContent = `${subject.name.toUpperCase()} (${subject.code})`;

        categoryFilter.appendChild(option);

    });

}


// Gjenerimi i Subject Cards

function renderSubjects(subjectList) {

    subjectsGrid.innerHTML = "";

    subjectList.forEach(subject => {

        const card = document.createElement("div");

        card.classList.add("subject-card");

        card.innerHTML = `

            <div class="subject-icon">
                <img src="${subject.icon}" alt="${subject.name}">
            </div>

            <span class="subject-code">${subject.code}</span>

            <h3>${subject.name}</h3>

            <p>${subject.description}</p>

            <a href="${subject.link}">
                Explore Subject <span>→</span>
            </a>

        `;

        subjectsGrid.appendChild(card);

    });

    // Kontrollimi i rezultateve

    if (subjectList.length === 0) {

        noResults.style.display = "block";

    } else {

        noResults.style.display = "none";

    }

}


// Funksioni per Search dhe Category Filter

function filterSubjects() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const selectedCategory = categoryFilter.value;

    const filteredSubjects = subjects.filter(subject => {

        const matchesSearch =

            subject.name.toLowerCase().includes(searchValue) ||

            subject.code.toLowerCase().includes(searchValue) ||

            subject.description.toLowerCase().includes(searchValue);


        const matchesCategory =

            selectedCategory === "" ||

            subject.category === selectedCategory;


        return matchesSearch && matchesCategory;

    });


    renderSubjects(filteredSubjects);

}


// Event Listeners

searchInput.addEventListener("input", filterSubjects);

categoryFilter.addEventListener("change", filterSubjects);


// Inicializimi i faqes

renderCategories();

renderSubjects(subjects);