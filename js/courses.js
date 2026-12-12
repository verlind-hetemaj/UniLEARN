const subjectsData = {
    sse: {
        code: "SSE",
        title: "Software System Engineering",
        desc: "Explore software development, programming, and system architecture.",
        videos: [
            { title: "Software Engineering Full Course", channel: "freeCodeCamp • 4h 15m", id: "O753uuutqH8" },
            { title: "System Design for Beginners", channel: "NeetCode • 1h 12m", id: "F2FmTdLtb_4" },
            { title: "Object Oriented Programming in Java", channel: "Programming with Mosh • 2h 30m", id: "pTB0EiLXUC8" },
            { title: "Git and GitHub for Beginners", channel: "freeCodeCamp • 1h 08m", id: "RGOj5yH7evk" },
            { title: "Design Patterns in Plain English", channel: "Mosh Hamedani • 12m", id: "tv-_1er1mWI" },
            { title: "Agile Crash Course: Intro to Agile for Developers", channel: "Faraday Academy • 2h 03m", id: "xp5kbbEDPOE" }
        ]
    },
    ce: {
        code: "CE",
        title: "Communication Engineering",
        desc: "Discover computer networks, telecommunications, and communication systems.",
        videos: [
            { title: "Computer Networking Course - Network Engineering [CompTIA Network+ Exam Prep]", channel: "freeCodeCamp.org • 9h 24m", id: "qiQR5rTSshw" },
            { title: "OSI Model & TCP/IP Explained", channel: "NetworkChuck • 28m", id: "vv4y_uOneC0" },
            { title: "Wireless & Digital Communication", channel: "Neso Academy • 1h 45m", id: "zN8YNNHcaZc" },
            { title: "How the Internet Works in 5 Minutes", channel: "Aaron • 6m", id: "7_LPdttKXPc" },
            { title: "Wireshark Network Analysis Tutorial", channel: "Hak5 • 24m", id: "lb1Dw0elw0Q" },
            { title: "Subnetting Mastery for Beginners", channel: "Practical Networking • 45m", id: "ecCuyq-Wprc" }
        ]
    },
    de: {
        code: "DE",
        title: "Data Engineering",
        desc: "Learn about databases, SQL queries, data processing, and data management.",
        videos: [
            { title: "SQL & Relational Databases Full Course", channel: "freeCodeCamp • 4h 20m", id: "HXV3zeQKqGY" },
            { title: "Database Design & Normalization", channel: "Caleb Curry • 2h 10m", id: "ztHopE5Wnpc" },
            { title: "Data Engineering Roadmap & Pipelines", channel: "Seattle Data Guy • 35m", id: "qWru-b6m030" },
            { title: "SQL Joins Explained Clearly", channel: "Alex The Analyst • 16m", id: "9yeOJ0ZMUYw" },
            { title: "Data Lake vs. Data Warehouse vs. Data Lakehouse: Which One to Choose?", channel: "IBM Technology • 7m", id: "PQFWQmL3fLY" },
            { title: "Python for Data Analysis Crash Course", channel: "freeCodeCamp • 4h 00m", id: "r-uOLxNrNk8" }
            
        ]
    },
    wmp: {
        code: "WMP",
        title: "Web & Mobile Programming",
        desc: "Explore modern HTML, CSS, JavaScript, and mobile app development.",
        videos: [
            { title: "HTML & CSS Full Course", channel: "SuperSimpleDev • 6h 31m", id: "G3e-cpL7ofc" },
            { title: "JavaScript Full Course for Beginners", channel: "Bro Code • 8h 00m", id: "lfmg-EJ8gm4" },
            { title: "React Native Mobile App Crash Course", channel: "Traversy Media • 2h 05m", id: "0-S5a0eXPoc" },
            { title: "Flexbox & Grid CSS Complete Guide", channel: "Traversy Media • 48m", id: "3elGSZSWTbM" },
            { title: "Async JS, Promises & Fetch API", channel: "Web Dev Simplified • 25m", id: "DHvZLI7Db8E" },
            { title: "A Practical Guide to Responsive Web Design", channel: "Kevin Powell", id: "x4u1yp3Msao" },
        ]
    },
    cs: {
        code: "CS",
        title: "Cyber Security",
        desc: "Discover cybersecurity, network defense, and information protection.",
        videos: [
            { title: "Linux for Hackers // EP 1 (FREE Linux Course for Beginners)", channel: "NetworkChuck • 11m", id: "1hvVcEhcbLM" },
            { title: "Ethical Hacking in 12 Hours", channel: "The Cyber Mentor • 12h 00m", id: "3Kq1MIfTWCE" },
            { title: "Cryptography & Encryption Basics", channel: "Computerphile • 22m", id: "jhXCTbFnK8o" },
            { title: "How HTTPS, SSL & TLS Work", channel: "ByteByteGo • 9m", id: "T4Df5_cojAs" },
            { title: "OWASP Top 10 Full Course - All 10 Web Vulnerabilities Explained for Beginners", channel: "High Level Cyber • 1h 44m", id: "k9o7AbjLDTs" },
            { title: "Cyber Security Full Course [FREE] | Cybersecurity Tutorial 2026", channel: "Intellipaat • 8h 55m", id: "pg-13F7KXmU" },
        ]
    },
    gm: {
        code: "GM",
        title: "Graphics and Multimedia",
        desc: "Explore graphic design, digital media, UI/UX, and 3D technologies.",
        videos: [
            { title: "UI/UX Design Full Course", channel: "Envato Tuts+ • 3h 40m", id: "c9Wg6Cb_YlU" },
            { title: "Blender 3D Beginner Tutorial", channel: "Blender Guru • 1h 15m", id: "nIoXOplUvAw" },
            { title: "Computer Graphics Fundamentals", channel: "freeCodeCamp • 2h 50m", id: "uDqjIdI4bF4" },
            { title: "Figma Tutorial for Beginners (13-min Crash Course!)", channel: "Flux Academy • 13m", id: "jQ1sfKIl50E" },
            { title: "Everything You Must Know To Master Color", channel: "Flux Academy • 29m", id: "TwaWKfEkMRk" },
            { title: "Learn Motion Graphics in Under 20 Minutes | After Effects Tutorial", channel: "SonduckFilm • 20m", id: "CxDsNJarbBY" },
        ]
    }
};

function loadSubject(key, clickedBtn) {
    const subject = subjectsData[key] || subjectsData.sse;

    document.getElementById("subject-code").textContent = subject.code;
    document.getElementById("subject-title").textContent = subject.title;
    document.getElementById("subject-desc").textContent = subject.desc;

    if (clickedBtn) {
        document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
        clickedBtn.classList.add("active");
    }

    const grid = document.getElementById("video-grid");
    grid.innerHTML = "";

    subject.videos.forEach(video => {
        grid.innerHTML += `
            <div class="video-card">
                <img src="https://img.youtube.com/vi/${video.id}/hqdefault.jpg" alt="${video.title}">
                <div class="card-body">
                    <span class="channel-info">${video.channel}</span> 
                    <h3>${video.title}</h3>
                    <div class="card-actions">
                        <button class="watch-btn" onclick="openVideo('${video.id}', '${video.title}', '${subject.desc}')">▶ Watch Video</button>
                        <button class="save-btn" onclick="saveCourse(this, '${video.title}')">+ Shelf</button>
                    </div>
                </div>
            </div>
        `;
    });
}

function openVideo(videoId, title, desc) {
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-title").style.color = "#fcfcfc";
    document.getElementById("youtube-player").src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    document.getElementById("youtube-player").style.width = "80%";
    document.getElementById("youtube-player").style.height = "80%";
    document.getElementById("youtube-player").style.borderRadius = "12px";
    document.getElementById("youtube-player").style.alignItems = "center";
    document.getElementById("video-modal").style.display = "flex";
    document.getElementById("modal-description").textContent = desc;
    document.getElementById("modal-description").style.marginTop = "16px";
    document.getElementById("modal-description").style.color = "#fcfcfc";
}

function closeVideo() {
    document.getElementById("youtube-player").src = "";
    document.getElementById("video-modal").style.display = "none";
}

function saveCourse(btn, title) {
    let shelf = JSON.parse(localStorage.getItem("unilearn_shelf")) || [];
    if (!shelf.includes(title)) {
        shelf.push(title);
        localStorage.setItem("unilearn_shelf", JSON.stringify(shelf));
    }
    btn.textContent = "✓ Saved";
    btn.style.borderColor = "#2563eb";
    btn.style.color = "#60a5fa";
}

const params = new URLSearchParams(window.location.search);
const initialSubject = params.get("code")?.toLowerCase() || "sse";
const clickedBtn = document.getElementById(initialSubject);
loadSubject(initialSubject, clickedBtn);