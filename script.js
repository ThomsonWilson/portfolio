
/* ==========================================
   THOMSON WILSON - PORTFOLIO DATA
========================================== */

const data = {

    bio: {

        name: "THOMSON WILSON",

        role: "Software Developer",

        summary: "Web Developer with hands-on experience in managing and developing live websites using WordPress, including Elementor and Elementor Pro. Proficient in HTML, CSS, and JavaScript, with working knowledge of PHP, Python, and Django gained through project development. Experienced in creating responsive and user-friendly web interfaces. Eager to learn new technologies and contribute to building reliable and scalable web solutions.",

        contact: [

            {
                icon: "✉",
                text: "thomsonwilson09@gmail.com",
                url: "mailto:thomsonwilson09@gmail.com"
            },

            {
                icon: "☎",
                text: "+91 9495589850",
                url: "tel:+919495589850"
            },

            {
                icon: "⌖",
                text: "Santhigram, Idukki, Kerala"
            },

            {
                icon: "▣",
                text: "09 March 2000"
            }

        ],

        social: [

            {
                name: "LinkedIn",
                url: "https://linkedin.com/in/thomson-wilson-thamaravayalil"
            },

            {
                name: "GitHub",
                url: "https://github.com/123Thomson"
            }

        ],

        imgs: [

            "thomson.jpg",
            "thomson2.jpg"

        ]

    },


    /* ==========================================
       PROFESSIONAL EXPERIENCE
    ========================================== */

    exp: [

        {

            date: "07/2026 – Present",

            title: "System Admin - IT",

            org: "Loyola College of Social Sciences, Thiruvananthapuram",

            current: true,

            bullets: [

                "Manage and maintain the Website and ERP System.",

                "Manage and maintain the WordPress Library Website."

            ]

        },


        {

            date: "05/2025 – 06/2026",

            title: "Website Coordinator",

            org: "XLRI Delhi",

            current: false,

            bullets: [

                "Manage and maintain the WordPress website.",

                "Develop and update pages using Elementor and Elementor Pro.",

                "Improve website usability and coordinate content updates."

            ]

        },


        {

            date: "11/2024 – 04/2025",

            title: "Intern - Website Developer & Content Manager",

            org: "Internal Quality Assurance Cell (IQAC), Marian College Kuttikkanam (Autonomous)",

            current: false,

            bullets: [

                "Developed and maintained WordPress websites.",

                "Customized pages using Elementor and other plugins.",

                "Performed basic PHP tasks and handled website updates."

            ]

        }

    ],


    /* ==========================================
       PROJECTS
    ========================================== */

    projects: [

        {

            number: "01",

            title: "E-commerce Web Application",

            category: "PHP Development",

            desc: "Developed a web application using PHP with HTML and CSS. Implemented basic e-commerce features such as product display, cart, and user interaction.",

            tech: [

                "PHP",
                "HTML",
                "CSS"

            ]

        },


        {

            number: "02",

            title: "E-commerce Web Application",

            category: "Python / Django",

            desc: "Developed a web application using Django with HTML and CSS. Implemented features such as product listing, cart, and user interaction.",

            tech: [

                "Python",
                "Django",
                "HTML",
                "CSS"

            ]

        },


        {

            number: "03",

            title: "AI-Based Travel Planning & Booking System",

            category: "AI Web Application",

            desc: "Built a web application using AI APIs for trip planning and booking. Designed a simple and user-friendly interface.",

            tech: [

                "AI APIs",
                "Web Development"

            ]

        },


        {

            number: "04",

            title: "WordPress Development Projects",

            category: "WordPress Development",

            desc: "Developed responsive websites using Elementor and Elementor Pro. Customized layouts and managed website content.",

            tech: [

                "WordPress",
                "Elementor",
                "Elementor Pro"

            ]

        }

    ],


    /* ==========================================
       EDUCATION
    ========================================== */

    education: [

        {

            year: "2023 – 2025",

            degree: "MCA",

            school: "Marian College Kuttikkanam (Autonomous)"

        },


        {

            year: "2019 – 2022",

            degree: "BCA",

            school: "MES College, Nedumkandam"

        },


        {

            year: "2018 – 2019",

            degree: "XII Science",

            school: "ST. THOMAS H.S.S. Erattayar"

        },


        {

            year: "2016 – 2017",

            degree: "X (SSLC)",

            school: "OSSANAM E.M.H.S.S. Kattappana"

        }

    ],


    /* ==========================================
       TECHNICAL SKILLS
    ========================================== */

    skills: [

        "HTML5",

        "CSS3",

        "JavaScript",

        "WordPress Development",

        "Elementor & Elementor Pro",

        "PHP",

        "Python",

        "Django Framework",

        "AI/ML Concepts - Basic"

    ],


    /* ==========================================
       TRAINING AND CERTIFICATION
    ========================================== */

    training: [

        "Data Science & AI Certification – Avodha Edutech (2022–2023)",

        "Machine Learning with Python – IBM",

        "Data Science Methodology – IBM"

    ],


    /* ==========================================
       LANGUAGES
    ========================================== */

    languages: [

        "English – Advanced",

        "Malayalam – Native"

    ],


    /* ==========================================
       ACHIEVEMENT
    ========================================== */

    achievement: "Organized and conducted a 1-day Generative AI workshop for B.Sc. Computer Science students at IHRD College, Kattappana."

};



/* ==========================================
   HELPER FUNCTION
========================================== */

function setHTML(id, content) {

    const element = document.getElementById(id);

    if (!element) {

        console.error("Portfolio element not found:", id);

        return false;

    }

    element.innerHTML = content;

    return true;

}



/* ==========================================
   HERO SECTION
========================================== */

function loadHero() {

    document.getElementById("name").textContent =
        data.bio.name;

    document.getElementById("role").textContent =
        data.bio.role;

    document.getElementById("summary").textContent =
        data.bio.summary;


    setHTML(

        "contact-list",

        data.bio.contact.map(c => `

            <div class="flex items-center gap-3 text-zinc-400">

                <span class="text-roseGold text-lg">
                    ${c.icon}
                </span>

                ${
                    c.url

                    ? `<a href="${c.url}" class="hover:text-roseGold transition">${c.text}</a>`

                    : `<span>${c.text}</span>`

                }

            </div>

        `).join("")

    );


    setHTML(

        "social-links",

        data.bio.social.map(s => `

            <a

                href="${s.url}"

                target="_blank"

                rel="noopener noreferrer"

                class="text-roseGold border-b border-roseGold/40 pb-1 hover:text-white hover:border-white transition"

            >

                ${s.name} ↗

            </a>

        `).join("")

    );

}



/* ==========================================
   IMAGE SLIDER
========================================== */

function loadSlider() {

    const slider = document.getElementById("slider");

    if (!slider) return;

    slider.innerHTML = data.bio.imgs.map((img, i) => `

        <img

            src="${img}"

            alt="Thomson Wilson"

            class="slide ${i === 0 ? "is-active" : ""}"

        >

    `).join("");


    const slides = slider.querySelectorAll(".slide");

    let currentIndex = 0;


    if (slides.length > 1) {

        setInterval(() => {

            slides[currentIndex].classList.remove("is-active");

            currentIndex = (currentIndex + 1) % slides.length;

            slides[currentIndex].classList.add("is-active");

        }, 4000);

    }

}



/* ==========================================
   EXPERIENCE SECTION
========================================== */

function loadExperience() {

    const container = document.getElementById("exp-container");

    if (!container) {

        console.error("Experience container not found!");

        return;

    }


    // Render every experience directly.

    container.innerHTML = data.exp.map((e, i) => `

        <div class="glass experience-card p-8 rounded-2xl border border-roseGold/20">

            <div class="flex flex-wrap justify-between items-center gap-3 mb-4">

                <p class="text-roseGold text-xs tracking-widest">

                    ${e.date}

                </p>

                ${
                    e.current

                    ? `

                        <span class="text-xs text-green-400 tracking-wider">

                            ● CURRENT POSITION

                        </span>

                    `

                    : `

                        <span class="text-xs text-zinc-600">

                            EXPERIENCE 0${i + 1}

                        </span>

                    `

                }

            </div>


            <h3 class="text-xl md:text-2xl font-bold text-white">

                ${e.title}

            </h3>


            <p class="text-sm text-roseGold/80 mt-2 mb-5">

                ${e.org}

            </p>


            <ul class="text-sm text-zinc-400 list-disc ml-5 space-y-3">

                ${e.bullets.map(b => `

                    <li>${b}</li>

                `).join("")}

            </ul>


        </div>

    `).join("");


    console.log("Experience loaded:", data.exp.length);

}



/* ==========================================
   PROJECTS SECTION
========================================== */

function loadProjects() {

    setHTML(

        "proj-grid",

        data.projects.map(p => `

            <div class="min-w-[280px] md:min-w-[320px] glass p-8 rounded-2xl flex flex-col hover:border-roseGold/50 hover:-translate-y-2 transition duration-500">

                <p class="text-roseGold text-xs tracking-widest mb-8">

                    PROJECT ${p.number}

                </p>


                <h3 class="text-xl font-bold text-white">

                    ${p.title}

                </h3>


                <p class="text-xs uppercase tracking-widest text-roseGold/80 mt-3">

                    ${p.category}

                </p>


                <p class="text-sm text-zinc-400 mt-5 leading-relaxed flex-grow">

                    ${p.desc}

                </p>


                <div class="flex flex-wrap gap-2 mt-6">

                    ${p.tech.map(t => `

                        <span class="text-[10px] px-3 py-2 rounded-full border border-roseGold/20 text-roseGold">

                            ${t}

                        </span>

                    `).join("")}

                </div>

            </div>

        `).join("")

    );

}



/* ==========================================
   EDUCATION SECTION
========================================== */

function loadEducation() {

    setHTML(

        "edu-list",

        data.education.map(e => `

            <div class="border-l border-roseGold/40 pl-5">

                <p class="text-roseGold text-xs mb-2">

                    ${e.year}

                </p>


                <h3 class="font-bold text-white">

                    ${e.degree}

                </h3>


                <p class="text-sm text-zinc-400 mt-1">

                    ${e.school}

                </p>

            </div>

        `).join("")

    );

}



/* ==========================================
   SKILLS CAROUSEL
========================================== */

function loadSkills() {

    const items = [...data.skills, ...data.skills];

    setHTML(

        "skill-cloud",

        items.map(s => `

            <p class="text-zinc-300">

                <span class="text-roseGold mr-2">✦</span>

                ${s}

            </p>

        `).join("")

    );

}



/* ==========================================
   TRAINING SECTION
========================================== */

function loadTraining() {

    const items = [...data.training, ...data.training];

    setHTML(

        "train-list",

        items.map(t => `

            <p class="text-zinc-300 leading-relaxed">

                <span class="text-roseGold mr-2">✦</span>

                ${t}

            </p>

        `).join("")

    );

}



/* ==========================================
   LANGUAGES
========================================== */

function loadLanguages() {

    setHTML(

        "lang-list",

        data.languages.map(l => `

            <p class="text-zinc-300">

                <span class="text-roseGold mr-2">✦</span>

                ${l}

            </p>

        `).join("")

    );

}



/* ==========================================
   ACHIEVEMENT
========================================== */

function loadAchievement() {

    document.getElementById("achieve-box").textContent =
        data.achievement;

}



/* ==========================================
   SCROLL ANIMATIONS
========================================== */

function loadAnimations() {

    const elements = document.querySelectorAll(

        ".reveal-up, .reveal-left, .reveal-zoom"

    );


    // Show content immediately if IntersectionObserver
    // is not supported by the browser.

    if (!("IntersectionObserver" in window)) {

        elements.forEach(el => {

            el.classList.add("revealed");

        });

        return;

    }


    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("revealed");

                observer.unobserve(entry.target);

            }

        });

    }, {

        threshold: 0.1

    });


    elements.forEach(el => {

        observer.observe(el);

    });

}



/* ==========================================
   INITIALIZE PORTFOLIO
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    try {

        loadHero();

        loadSlider();

        // Experience is loaded independently
        // and is never hidden by scroll animations.

        loadExperience();

        loadProjects();

        loadEducation();

        loadSkills();

        loadTraining();

        loadLanguages();

        loadAchievement();

        loadAnimations();


        console.log("Thomson Wilson Portfolio Loaded Successfully!");

    }

    catch (error) {

        console.error("Portfolio loading error:", error);

    }

});
