// <!-- Side Bar Search and Filter -->

document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.querySelector(".sidebar input");
    const blogPosts = document.querySelectorAll(".blog-post");
    const categoryLinks = document.querySelectorAll(".category-link");

    const blogPostsData = [
        { title: "Learning Python in 2025", category: "Programming" },
        { title: "Web Design Trends", category: "Web Design" },
        { title: "Business Growth Strategies", category: "Business" }
    ];

    function filterPosts(search = "", category = "All") {
        blogPosts.forEach((post, index) => {
            const title = post.querySelector("h3").innerText.toLowerCase();
            const content = post.querySelector("p").innerText.toLowerCase();
            const postCategory = blogPostsData[index].category;

            const matchesSearch = title.includes(search) || content.includes(search);
            const matchesCategory = category === "All" || postCategory === category;

            if (matchesSearch && matchesCategory) {
                post.style.display = "block";
            } else {
                post.style.display = "none";
            }
        });
    }

    searchInput.addEventListener("input", function () {
        const search = searchInput.value.toLowerCase();
        filterPosts(search);
    });

    categoryLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            const category = this.getAttribute("data-category");
            searchInput.value = ""; // Reset search
            filterPosts("", category);
        });
    });
});

// <!-- Side Bar Search and Filter -->


// <!-- Page Loader when you want to read more -->

const blogPostsData = [
    {
        title: "Learning Python in 2025",
        image: "images/post-1.png",
        content: "Python continues to dominate the programming landscape in 2025, not just as a beginner-friendly language but as a powerhouse for AI, data science, web development, and automation. Whether you're a student, a career switcher, or a seasoned developer looking to sharpen your skills, mastering Python today means tapping into a world of opportunity. Its simplicity and readability make it ideal for rapid development, and its vast ecosystem—think TensorFlow, Pandas, Flask, and FastAPI—enables developers to build everything from machine learning models to scalable web apps. The most efficient way to learn Python now is through project-based learning, using platforms like Replit, Jupyter Notebooks, and GitHub Codespaces, often enhanced by AI-powered tutors that offer instant feedback. Modern learners benefit from tools like Copilot-style assistants, gamified platforms such as CodeCombat, and mobile microlearning apps that deliver bite-sized lessons. Collaborative coding is the norm, with communities on Discord, Stack Overflow, and GitHub Discussions providing support and inspiration. Specialization is key: aspiring AI engineers focus on NumPy, PyTorch, and Hugging Face; web developers turn to Django or FastAPI; automation enthusiasts master Selenium and PyAutoGUI. Staying current means subscribing to newsletters, following GitHub trends, and experimenting with new libraries. In short, Python in 2025 offers a rich, flexible, and exciting path to tech mastery—so dive in, build boldly, and let your code shape the future."
    },
    {
        title: "Web Design Trends",
        image: "images/post-2.png",
        content: "Discover the latest trends in web design that make websites stand out in 2025. Web design in 2025 is defined by immersive user experiences, minimalist aesthetics, and intelligent interactivity that adapts to user behavior in real time. Designers are embracing bold typography, vibrant gradients, and dynamic micro-interactions to create visually engaging interfaces that feel alive. Dark mode is no longer just a preference—it’s a default design choice for many platforms, paired with neon accents and glassmorphism effects that add depth and sophistication. AI-driven personalization tailors layouts and content to individual users, while voice-enabled navigation and gesture-based controls are becoming more common across devices. Accessibility is front and center, with inclusive design practices ensuring that websites are usable by everyone, regardless of ability. Sustainability also plays a role, with lightweight code and eco-conscious hosting gaining traction. From scroll-triggered animations to immersive 3D elements powered by WebGL, the web in 2025 is not just functional—it’s an experience."
    },
    {
        title: "Business Growth Strategies",
        image: "images/post-3.jpeg",
        content: "Learn how technology-driven business strategies are transforming industries. Technology-driven business strategies in 2025 are reshaping industries by accelerating innovation, enhancing customer experiences, and unlocking new revenue streams. Companies are leveraging artificial intelligence to automate operations, predict market trends, and personalize services at scale. Cloud computing and edge technologies enable businesses to operate with agility, reducing infrastructure costs while expanding global reach. Data analytics plays a central role in decision-making, helping organizations optimize supply chains, forecast demand, and identify emerging opportunities. Digital platforms and e-commerce ecosystems allow even small enterprises to compete globally, while blockchain ensures transparency and trust in transactions. Remote collaboration tools and virtual workspaces have redefined productivity, making talent acquisition borderless. From smart manufacturing to fintech disruption, technology is not just supporting growth—it’s driving it. Businesses that embrace these strategies are not only surviving—they’re leading the transformation."
    }
];

document.addEventListener("DOMContentLoaded", function () {
    const readMoreLinks = document.querySelectorAll(".read-more");

    readMoreLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            const index = parseInt(this.getAttribute("data-index"));
            const post = blogPostsData[index];

            document.body.innerHTML = `
                <header style="background: var(--white); padding: 15px 30px; display:flex; justify-content: space-between;">
                    <div class="logo">Nuera<span>Forge</span>
                    
                    </div>
                    <a href="blog.html" style="display:inline-block; padding:10px 20px; background:var(--primary); color:white; border-radius:8px;">← Back to Blog</a>
                    
                </header>
                <section style="padding: 40px;">
                    <h1>${post.title}</h1>
                    <center>
                    <img src="${post.image}" alt="${post.title}" style="width:95%; border-radius:10px; margin-bottom:20px;">
                    </center>
                    <p style="font-size:1.2rem; line-height:1.8;">${post.content}</p>
                    <a href="blog.html" style="display:inline-block; padding:10px 20px; background:var(--primary); color:white; border-radius:8px;">← Back to Blog</a>
                </section>
            `;
        });
    });
});

