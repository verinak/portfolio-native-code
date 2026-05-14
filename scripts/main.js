let showNavbar = false;

const toggleNavbar = () => {
    const navbar = document.querySelector("#mobile-nav");
    showNavbar = !showNavbar;
    showNavbar
        ? navbar.classList.add("visible")
        : navbar.classList.remove("visible");
};

window.onload = () => {
    const savedTheme = localStorage.getItem("theme");
    // console.log("savedTheme: ", savedTheme);

    if (savedTheme) {
        document.documentElement.dataset.theme = savedTheme;
    }
    if (savedTheme === "dark")
        document.getElementById("themeToggle").checked = true;
};

const toggleTheme = (event) => {
    // update html/css
    const isDark = document.documentElement.dataset.theme === "dark";
    document.documentElement.dataset.theme = isDark ? "light" : "dark";

    // add to session storage
    localStorage.setItem("theme", isDark ? "light" : "dark");
};

const copyIcon = (event) => {
    const copyIcon = document.getElementById("icon-copy");
    const copiedIcon = document.getElementById("icon-copied");

    copiedIcon.classList.add("visible");
    copyIcon.classList.remove("visible");

    setTimeout(() => {
        copiedIcon.classList.remove("visible");
        copyIcon.classList.add("visible");
    }, 1500);

    navigator.clipboard.writeText("verinamichelk@gmail.com");

    // console.log("copied!!");
};

const projectDetails = {
    flux: {
        title: "Music Website Landing Page",
        description: [
            "Responsive, mobile-first landing page for a music recording studio.",
            "Translated Canva design into a responsive, mobile-first landing page, ensuring cross-browser compatibility.",
        ],
        tags: ["Bootstrap", "HTML5", "CSS3"],
        image: "assets/projects/flux-sound-studio.jpg",
        demoLink: "https://verinak.github.io/music-website-clone/",
        repoLink: "https://github.com/verinak/music-website-clone",
    },
    redoist: {
        title: "ReDoist: Full-Stack Task Manager",
        description: [
            "A feature-rich, responsive To-do app with features like: task creation, advanced filtering, customizable user profiles, and Firebase integration for cross-device sync.",
            "Engineered a task synchronization flow that migrates guest users’ local data (LocalStorage) to a cloud database (Firestore) on user authentication, ensuring zero data loss.",
        ],
        tags: ["React", "TailwindCSS", "Firebase"],
        image: "assets/projects/redoist.jpg",
        demoLink: "https://verinak.github.io/react-todo-app/",
        repoLink: "https://github.com/verinak/react-todo-app",
    },
    rankhacker: {
        title: "RankHacker: Online Coding Platform",
        description: [
            "A HackerRank clone built using the MEAN stack.",
            "Simulates coding challenges, submissions, and evaluation",
            "Integrated CodeMirror for real-time syntax highlighting and optimized MongoDB aggregation pipelines to deliver low-latency user performance analytics.",
        ],
        tags: ["Angular", "Express", "TypeScript", "MongodDB", "Bootstrap"],
        image: "assets/projects/rankhacker.jpg",
        repoLink: "https://github.com/verinak/my-hackerrank-demo",
    },
    mcp: {
        title: "NPM Registry MCP Server",
        description: [
            "A simple Model Context Protocol (MCP) server that integrates with the NPM registry.",
        ],
        tags: ["Node.js", "MCP"],
        image: "assets/projects/mcp.jpg",
        repoLink: "https://github.com/verinak/npm-registry-mcp",
    },
};

const detailsModal = document.getElementById("modal");
const modalContent = document.querySelector("#modal .modal-content");

const showDetailsModal = (event) => {
    // console.log(event.target.id);
    const project = projectDetails[event.target.id];
    detailsModal.querySelector("h3").textContent = project.title;
    detailsModal.querySelector("img").src = project.image;
    detailsModal.querySelector("#repoLink").href = project.repoLink;
    if (project.demoLink) {
        detailsModal.querySelector("#demoLink").href = project.demoLink;
        detailsModal.querySelector("#demoLink").style.display = "flex";
    } else {
        detailsModal.querySelector("#demoLink").href = "";
        detailsModal.querySelector("#demoLink").style.display = "none";
    }
    const descriptionDiv = detailsModal.querySelector(".description");
    const tagsDiv = detailsModal.querySelector(".pills");
    // clear old content
    descriptionDiv.textContent = "";
    tagsDiv.textContent = "";

    project.description.map((parText) => {
        const p = document.createElement("p");
        p.innerHTML = parText;
        descriptionDiv.insertAdjacentElement("beforeend", p);
    });

    project.tags.map((tagText) => {
        const span = document.createElement("span");
        span.textContent = tagText;
        tagsDiv.insertAdjacentElement("beforeend", span);
    });

    // show modal
    detailsModal.style.display = "block";
};

const closeDetailsModal = () => {
    modalContent.style.animationName = "slideOut";
    modalContent.style.webkitAnimationName = "slideOut";

    detailsModal.style.animationName = "fadeOut";
    detailsModal.style.webkitAnimationName = "fadeOut";

    // wait for fadeout and slideout animations before setting display to none
    setTimeout(() => {
        detailsModal.style.display = "none";
        modalContent.style.animationName = "slideIn";
        modalContent.style.webkitAnimationName = "slideIn";

        detailsModal.style.animationName = "fadeIn";
        detailsModal.style.webkitAnimationName = "fadeIn";
    }, 400);
};

// When the user clicks anywhere outside of the modal, close it
// and close nav menu when user clicks outside
window.onclick = (event) => {
    // console.log(event.target);
    // if user clicks the modal div (background) not modal-content
    if (event.target == detailsModal) {
        closeDetailsModal();
    }
    // close navbar
    if (showNavbar) {
        if (document.querySelector("#show-menu").contains(event.target)) return;
        // if (document.querySelector("#mobile-nav").contains(event.target))
        //     return;
        toggleNavbar();
    }
};

// Close if user pressed Esc key
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        if (showNavbar) {
            toggleNavbar();
        }

        if (detailsModal.style.display === "none") return;
        closeDetailsModal();
    }
});
