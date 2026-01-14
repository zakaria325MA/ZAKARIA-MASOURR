const mongoose = require('mongoose');
const Course = require('./models/Course');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/antigravity_academy')
.then(() => console.log('✅ MongoDB Connected for Learning System Seeding'))
.catch(err => console.error(err));

const seedData = async () => {
    try {
        await Course.deleteMany({});

        // --- ANTIGRAVITY FRONT-END COURSE ---
        const frontendCourse = new Course({
            title: "Antigravity – Développement Front-End",
            slug: "antigravity-frontend",
            description: "Apprendre HTML, CSS, et Bootstrap avec des exemples pratiques pour chaque élément.",
            level: "Beginner",
            icon: "fas fa-laptop-code",
            modules: [
                {
                    title: "1️⃣ HTML – الهيكلة الأساسية (Exemples Pratiques)",
                    lessons: [
                        {
                            title: "L'heykala w l-anwa3 dyal l-tags",
                            slug: "html-essentials-pratique",
                            content: `
                                <h3>1.1 العناصر الأساسية</h3>
                                <p>Had l-balises homa l'base. Jarreb had l-code:</p>
                                <pre><code>&lt;!DOCTYPE html&gt;\n&lt;html&gt;\n&lt;head&gt;\n  &lt;title&gt;Page Dyali&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  Salam f Antigravity!\n&lt;/body&gt;\n&lt;/html&gt;</code></pre>

                                <h3>1.2 النصوص والعناوين</h3>
                                <p>Styles dyal l-kitaba:</p>
                                <ul>
                                    <li><code>&lt;h1&gt;</code> hta l <code>&lt;h6&gt;</code>: Titles.</li>
                                    <li><code>&lt;strong&gt;</code> bach t-gllad l-text, <code>&lt;em&gt;</code> bach t-maylo.</li>
                                    <li><code>&lt;blockquote&gt;</code> l-citation, <code>&lt;pre&gt;</code> bach t-khalli l-espace kifma hwa.</li>
                                </ul>

                                <h3>1.3 الروابط والصور</h3>
                                <p>Interaction visual:</p>
                                <pre><code>&lt;a href="https://google.com"&gt;Zour Google&lt;/a&gt;\n&lt;img src="https://placehold.co/100" alt="Soura"&gt;</code></pre>

                                <h3>1.4 القوائم (Lists)</h3>
                                <pre><code>&lt;ul&gt;&lt;li&gt;Item 1&lt;/li&gt;&lt;/ul&gt; (Ordre la)\n&lt;ol&gt;&lt;li&gt;1. Item&lt;/li&gt;&lt;/ol&gt; (Ordre ah)</code></pre>

                                <h3>1.5 الجداول (Tables)</h3>
                                <pre><code>&lt;table border="1"&gt;\n  &lt;thead&gt;&lt;tr&gt;&lt;th&gt;Nom&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;\n  &lt;tbody&gt;&lt;tr&gt;&lt;td&gt;Zakaria&lt;/td&gt;&lt;/tr&gt;&lt;/tbody&gt;\n&lt;/table&gt;</code></pre>

                                <h3>1.6 النماذج (Forms)</h3>
                                <pre><code>&lt;form&gt;\n  &lt;label&gt;Smiya:&lt;/label&gt;\n  &lt;input type="text" placeholder="Kteb hna"&gt;\n  &lt;button&gt;Seft&lt;/button&gt;\n&lt;/form&gt;</code></pre>

                                <h3>1.7 Layout & Semantic</h3>
                                <p>Ista3mel <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;footer&gt;</code> bach t-nadam l-page dyalk mzyan l-SEO.</p>

                                <h3>1.9 Multimedia</h3>
                                <p>Khdem b <code>&lt;video&gt;</code>, <code>&lt;audio&gt;</code> aw <code>&lt;iframe&gt;</code> bach t-zid media.</p>
                            `,
                            estimatedTime: "60 min",
                            practiceConfig: {
                                starterCode: { html: "<!-- Jarreb ga3 hadok l-tags hna -->", css: "" },
                                objectives: ["Ssayeb Form", "Zid Table", "Dir semantic tags"]
                            },
                            quiz: [
                                { question: "Ana tag kiy3ni title kbir?", options: ["<h6>", "<h1>", "<p>"], correctAnswer: 1 },
                                { question: "Bach n-maylo l-kitaba?", options: ["<strong>", "<em>", "<span>"], correctAnswer: 1 },
                                { question: "Tag dyal l-images?", options: ["<img>", "<a>", "<link>"], correctAnswer: 0 },
                                { question: "Ana tag dyal input text?", options: ["<input>", "<textarea>", "<select>"], correctAnswer: 0 },
                                { question: "SEO kiy3ajbo?", options: ["Ga3 tags div", "Semantic tags", "Style kbir"], correctAnswer: 1 }
                            ]
                        }
                    ]
                },
                {
                    title: "2️⃣ CSS – تصميم وتنسيق الصفحات (Exemples Pratiques)",
                    lessons: [
                        {
                            title: "Styling exhaustif",
                            slug: "css-mastery-pratique",
                            content: `
                                <h3>2.1 النصوص والخطوط</h3>
                                <pre><code>p {\n  color: blue;\n  font-size: 20px;\n  text-align: center;\n  letter-spacing: 2px;\n}</code></pre>

                                <h3>2.2 الخلفية والألوان</h3>
                                <p>Khdem b <code>background-color</code> aw <code>background-image</code>.</p>

                                <h3>2.3 الصندوق (Box Model)</h3>
                                <pre><code>.box {\n  width: 100px;\n  padding: 10px; /* West */\n  margin: 20px;  /* Barra */\n  border: 2px solid black;\n  border-radius: 10px;\n}</code></pre>

                                <h3>2.4 & 2.5 Layout (Flexbox)</h3>
                                <pre><code>.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}</code></pre>

                                <h3>2.6 Grid Layout</h3>
                                <pre><code>.grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 10px;\n}</code></pre>

                                <h3>2.7 تأثيرات وانتقالات</h3>
                                <pre><code>button:hover {\n  transform: scale(1.1);\n  transition: 0.3s;\n}</code></pre>
                            `,
                            estimatedTime: "75 min",
                            practiceConfig: {
                                starterCode: { html: "<div class='test'>Antigravity</div>", css: ".test {\n  /* Apply exhaustive styles */\n}" },
                                objectives: ["Dir flexbox", "Zid transitions", "Style text kamel"]
                            },
                            quiz: [
                                { question: "Bach n-dir flexbox?", options: ["display: flex", "display: grid", "float: left"], correctAnswer: 0 },
                                { question: "Padding hwa l-massafa:", options: ["L-barra", "D-dakhel", "L-foq"], correctAnswer: 1 },
                                { question: "Transition kaddir:", options: ["Lon", "Animation sahal", "Size"], correctAnswer: 1 },
                                { question: "Color property kaddir:", options: ["Lon d-text", "Lon d-border", "Lon d-bg"], correctAnswer: 0 },
                                { question: "Radius kaddir border:", options: ["Mreba3", "Mdowar", "Mkhatebi"], correctAnswer: 1 }
                            ]
                        }
                    ]
                },
                {
                    title: "3️⃣ Bootstrap – Framework جاهز (Exemples Pratiques)",
                    lessons: [
                        {
                            title: "Bootstrap Pro Component Apply",
                            slug: "bootstrap-essentials-pratique",
                            content: `
                                <h3>3.1 Grid System</h3>
                                <pre><code>&lt;div class="row"&gt;\n  &lt;div class="col-md-6"&gt;Noss&lt;/div&gt;\n  &lt;div class="col-md-6"&gt;Noss&lt;/div&gt;\n&lt;/div&gt;</code></pre>

                                <h3>3.3 & 3.6 Buttons & Cards</h3>
                                <pre><code>&lt;div class="card"&gt;\n  &lt;div class="card-body"&gt;\n    &lt;h5 class="card-title"&gt;Title&lt;/h5&gt;\n    &lt;button class="btn btn-primary"&gt;Ok&lt;/button&gt;\n  &lt;/div&gt;\n&lt;/div&gt;</code></pre>

                                <h3>3.5 Navbar</h3>
                                <p>Copi had l-base dyal l-Navbar f l-editor bach t-choufha:</p>
                                <pre><code>&lt;nav class="navbar navbar-dark bg-dark"&gt;...&lt;/nav&gt;</code></pre>

                                <h3>3.7 & 3.10 Alerts & Utilities</h3>
                                <pre><code>&lt;div class="alert alert-success"&gt;Bravo!&lt;/div&gt;\n&lt;div class="m-5 p-2 text-center"&gt;Spacing&lt;/div&gt;</code></pre>
                            `,
                            estimatedTime: "75 min",
                            practiceConfig: {
                                starterCode: { html: "<div class='container'>\n  <!-- Ibda b Navbar w Grid -->\n</div>", css: "" },
                                objectives: ["Navbar responsive", "3 Cards", "Custom buttons", "Alerts"]
                            },
                            quiz: [
                                { question: "Class dyal l-container kiy-khoud shasha kamla ho:", options: [".container-fluid", ".container", ".box"], correctAnswer: 0 },
                                { question: "Col-12 kaddir:", options: ["12 pixels", "Full width (100%)", "12 items"], correctAnswer: 1 },
                                { question: ".btn-success lon dyalha:", options: ["Azraq", "Khder", "7mer"], correctAnswer: 1 },
                                { question: "Card fih body?", options: ["La", "Ah", "Ghir images"], correctAnswer: 1 },
                                { question: "m-5 kaddir margin kbir?", options: ["Ah", "La", "Padding"], correctAnswer: 0 }
                            ]
                        }
                    ]
                }
            ],
            examConfig: {
                totalQuestions: 10,
                passingScore: 10,
                theoryQuestions: [
                    { question: "HTML 3ndha semantic tags?", options: ["Ah", "La", "Ma-ayrfsh"], correctAnswer: 0 },
                    { question: "CSS Box Model fih padding?", options: ["Ah", "La", "Ma-ayrfsh"], correctAnswer: 0 },
                    { question: "Bootstrap Grid fiha 12 units?", options: ["Ah", "La", "Ma-ayrfsh"], correctAnswer: 0 },
                    { question: "Flexbox kiy-nadam horizontal w vertical?", options: ["Ah", "La", "Ma-ayrfsh"], correctAnswer: 0 },
                    { question: "Media queries dyal l-responsivity?", options: ["Ah", "La", "Ma-ayrfsh"], correctAnswer: 0 },
                    { question: "Balise <video> katkhdem f HTML5?", options: ["Ah", "La", "Ma-ayrfsh"], correctAnswer: 0 },
                    { question: "Class 'btn-lg' f Bootstrap bghat tgoul kbir?", options: ["Ah", "La", "Ma-ayrfsh"], correctAnswer: 0 },
                    { question: "Z-index dyal layering?", options: ["Ah", "La", "Ma-ayrfsh"], correctAnswer: 0 },
                    { question: "Bootstrap ho framework?", options: ["Ah", "La", "Ma-ayrfsh"], correctAnswer: 0 },
                    { question: "Antigravity fiha Front-End?", options: ["Ah", "La", "Ma-ayrfsh"], correctAnswer: 0 }
                ],
                practicalProject: {
                    title: "Dplom Final: Projet Web Complet (Premium)",
                    description: "Ssayeb Portfolio kamel fiha Navbar, Section dyal Skillset (Cards), Video/Audio, w Footer. Ista3mel Flexbox aw Grid + Bootstrap utilities.",
                    starterCode: { html: "<!-- Ibda hna -->", css: "" }
                }
            }
        });

        await frontendCourse.save();

        console.log("✅ Advanced Learning Seeding Done!");
        process.exit();
    } catch (err) {
        console.error("❌ Seeding Error:", err);
        process.exit(1);
    }
};

seedData();
