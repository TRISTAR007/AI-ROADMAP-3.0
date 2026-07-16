       // ===== DATA =====
        const coursesData = [
            { id: 1, title: 'AI Chatbots Mastery', icon: '🤖', desc: 'Build intelligent conversational agents using modern AI frameworks and APIs.', difficulty: 'beginner', duration: '8 hours', instructor: 'Dr. Alex Chen', lessons: 12, category: 'Chatbots' },
            { id: 2, title: 'Voice Assistant Development', icon: '🎤', desc: 'Create voice-powered applications with speech recognition and text-to-speech.', difficulty: 'intermediate', duration: '10 hours', instructor: 'Prof. Maya Singh', lessons: 10, category: 'Voice' },
            { id: 3, title: 'AI Agents Deep Dive', icon: '🧠', desc: 'Design autonomous agents that can reason, plan, and execute complex tasks.', difficulty: 'advanced', duration: '15 hours', instructor: 'Dr. James Wright', lessons: 15, category: 'Agents' },
            { id: 4, title: 'Prompt Engineering Pro', icon: '✍️', desc: 'Master the art of crafting effective prompts for optimal AI outputs.', difficulty: 'beginner', duration: '6 hours', instructor: 'Sarah Kim', lessons: 8, category: 'Prompts' },
            { id: 5, title: 'AI Automation Systems', icon: '⚡', desc: 'Automate workflows and processes using AI-powered tools and systems.', difficulty: 'intermediate', duration: '12 hours', instructor: 'Mike Johnson', lessons: 14, category: 'Automation' },
            { id: 6, title: 'AI-Powered Websites', icon: '🌐', desc: 'Build intelligent websites with AI-powered features and interactions.', difficulty: 'intermediate', duration: '9 hours', instructor: 'Emma Davis', lessons: 11, category: 'Websites' }
        ];

        const projectsData = [
            { title: 'AI Chatbot', icon: '🤖', desc: 'Build a customer service chatbot with context awareness.', difficulty: 'Beginner', skills: ['NLP', 'API Integration', 'State Management'] },
            { title: 'Voice Assistant', icon: '🎤', desc: 'Create a voice-controlled personal assistant.', difficulty: 'Intermediate', skills: ['Speech API', 'TTS', 'Intent Recognition'] },
            { title: 'AI Customer Support', icon: '💬', desc: 'Deploy an AI-powered customer support system.', difficulty: 'Intermediate', skills: ['Classification', 'FAQ Bot', 'Escalation'] },
            { title: 'AI Tutor', icon: '📚', desc: 'Build an adaptive AI tutoring system.', difficulty: 'Advanced', skills: ['Adaptive Learning', 'Assessment', 'Personalization'] },
            { title: 'AI Email Assistant', icon: '📧', desc: 'Automate email responses and categorization.', difficulty: 'Beginner', skills: ['NLP', 'Classification', 'Automation'] },
            { title: 'AI Research Assistant', icon: '🔬', desc: 'Create a research paper summarization tool.', difficulty: 'Advanced', skills: ['Summarization', 'RAG', 'Embeddings'] },
            { title: 'AI Travel Planner', icon: '✈️', desc: 'Build an intelligent trip planning assistant.', difficulty: 'Intermediate', skills: ['Planning', 'APIs', 'Recommendations'] },
            { title: 'AI Portfolio Assistant', icon: '💼', desc: 'Create a portfolio builder with AI suggestions.', difficulty: 'Beginner', skills: ['Content Gen', 'Layout', 'Personalization'] }
        ];

        const blogData = [
            { title: 'The Future of AI Agents in 2025', category: 'AI Agents', icon: '🧠', excerpt: 'Explore how autonomous AI agents are reshaping industries and what to expect next year.', date: 'Dec 10, 2024', readTime: '8 min' },
            { title: '10 Prompt Engineering Tips You Need', category: 'Prompts', icon: '✍️', excerpt: 'Master these essential prompt engineering techniques to get better results from any AI model.', date: 'Dec 8, 2024', readTime: '6 min' },
            { title: 'Building Voice-First Applications', category: 'Voice AI', icon: '🎤', excerpt: 'A comprehensive guide to designing and building voice-first user experiences.', date: 'Dec 5, 2024', readTime: '10 min' },
            { title: 'AI Chatbot Best Practices', category: 'Chatbots', icon: '🤖', excerpt: 'Learn the design patterns and best practices for building production-ready chatbots.', date: 'Dec 3, 2024', readTime: '7 min' },
            { title: 'Automating Workflows with AI', category: 'Automation', icon: '⚡', excerpt: 'Discover how to leverage AI to automate repetitive tasks and boost productivity.', date: 'Dec 1, 2024', readTime: '5 min' },
            { title: 'Web Speech API Deep Dive', category: 'Tutorial', icon: '🌐', excerpt: 'Everything you need to know about using the Web Speech API in modern browsers.', date: 'Nov 28, 2024', readTime: '12 min' }
        ];

        const resourcesData = [
            { title: 'Chatbot Prompt Templates', icon: '📋', desc: '50+ ready-to-use prompts for building chatbots.', type: 'Template' },
            { title: 'AI Tools Cheat Sheet', icon: '📊', desc: 'Quick reference guide for popular AI tools and APIs.', type: 'Cheat Sheet' },
            { title: 'Prompt Engineering E-Book', icon: '📖', desc: 'Complete guide to mastering prompt engineering.', type: 'E-Book' },
            { title: 'AI Development Toolkit', icon: '🧰', desc: 'Essential tools and libraries for AI development.', type: 'Toolkit' },
            { title: 'Voice API Quick Start', icon: '🎤', desc: 'Get started with speech recognition and synthesis.', type: 'Guide' },
            { title: 'Agent Architecture Patterns', icon: '🏗️', desc: 'Design patterns for building AI agents.', type: 'Template' },
            { title: 'Automation Workflow Templates', icon: '⚡', desc: 'Pre-built automation workflows for common tasks.', type: 'Template' },
            { title: 'AI Project Starter Kit', icon: '🚀', desc: 'Boilerplate code and setup for AI projects.', type: 'Starter Kit' }
        ];

        const quizData = [
            { question: 'What does NLP stand for?', options: ['Natural Language Processing', 'Neural Logic Programming', 'Network Layer Protocol', 'Natural Learning Platform'], correct: 0 },
            { question: 'Which API is used for speech recognition in browsers?', options: ['Speech API', 'Web Speech API', 'Audio API', 'Voice API'], correct: 1 },
            { question: 'What is prompt engineering?', options: ['Writing code for AI', 'Crafting inputs to get desired AI outputs', 'Building AI models', 'Training neural networks'], correct: 1 },
            { question: 'What is RAG in AI?', options: ['Random Access Generation', 'Retrieval Augmented Generation', 'Rapid Algorithm Growth', 'Real-time Agent Guidance'], correct: 1 },
            { question: 'Which model is known for conversational AI?', options: ['ResNet', 'GPT', 'YOLO', 'BERT'], correct: 1 },
            { question: 'What is a chatbot?', options: ['A robot', 'A program that simulates conversation', 'A type of database', 'A programming language'], correct: 1 },
            { question: 'What temperature setting makes AI more creative?', options: ['0.0', '0.5', '1.0', '2.0'], correct: 2 },
            { question: 'What is an AI agent?', options: ['A human assistant', 'An autonomous AI that can take actions', 'A type of database', 'A web framework'], correct: 1 },
            { question: 'Which is NOT a common AI chatbot framework?', options: ['LangChain', 'React', 'Dialogflow', 'Rasa'], correct: 1 },
            { question: 'What is fine-tuning in AI?', options: ['Adjusting volume', 'Training a pre-trained model on specific data', 'Writing better code', 'Debugging AI'], correct: 1 }
        ];

        const searchableData = [
            ...coursesData.map(c => ({ title: c.title, type: 'Course', page: 'courses' })),
            ...projectsData.map(p => ({ title: p.title, type: 'Project', page: 'projects' })),
            ...blogData.map(b => ({ title: b.title, type: 'Blog', page: 'blog' })),
            ...resourcesData.map(r => ({ title: r.title, type: 'Resource', page: 'resources' })),
            { title: 'Dashboard', type: 'Page', page: 'dashboard' },
            { title: 'AI Chat Assistant', type: 'Page', page: 'chat' },
            { title: 'Voice Assistant', type: 'Page', page: 'voice' },
            { title: 'Quiz', type: 'Page', page: 'quiz' },
            { title: 'Community', type: 'Page', page: 'community' },
            { title: 'Profile', type: 'Page', page: 'profile' },
            { title: 'Leaderboard', type: 'Page', page: 'gamification' },
            { title: 'Settings', type: 'Page', page: 'settings' }
        ];

        // ===== STATE =====
        let currentPage = 'home';
        let quizCurrentQuestion = 0;
        let quizScore = 0;
        let quizTimer = null;
        let quizSeconds = 0;
        let recognition = null;
        let isListening = false;

        const apiBase = '';

        function getCurrentUserEmail() {
            return localStorage.getItem('currentUserEmail');
        }

        function setCurrentUserEmail(email) {
            if (email) {
                localStorage.setItem('currentUserEmail', email);
            } else {
                localStorage.removeItem('currentUserEmail');
            }
        }

        async function apiRequest(endpoint, options = {}) {
            let response;
            try {
                response = await fetch(`${apiBase}/api/${endpoint}`, {
                    headers: { 'Content-Type': 'application/json' },
                    ...options
                });
            } catch (error) {
                throw new Error('Unable to reach backend. Start the server with npm start and open the site from http://localhost:3000');
            }

            const text = await response.text();
            let data = {};
            if (text) {
                try {
                    data = JSON.parse(text);
                } catch (error) {
                    if (!response.ok) {
                        throw new Error(`Server error ${response.status}: ${response.statusText}`);
                    }
                    // If body is not JSON but response is OK, return raw text
                    return text;
                }
            }

            if (!response.ok) {
                throw new Error(data?.error || text || `Server error ${response.status}: ${response.statusText}`);
            }
            return data;
        }

        async function apiSignUp(name, email, password) {
            return apiRequest('signup', {
                method: 'POST',
                body: JSON.stringify({ name, email, password })
            });
        }

        async function apiLogin(email, password) {
            return apiRequest('login', {
                method: 'POST',
                body: JSON.stringify({ email, password })
            });
        }

        async function apiFetchUser(email) {
            return apiRequest(`user?email=${encodeURIComponent(email)}`);
        }

        async function apiSaveUser(user) {
            return apiRequest('user', {
                method: 'PUT',
                body: JSON.stringify(user)
            });
        }

        async function getCurrentUser() {
            const email = getCurrentUserEmail();
            if (!email) return null;
            try {
                const result = await apiFetchUser(email);
                return result.user;
            } catch (error) {
                console.warn('Could not fetch current user from API:', error.message);
                return null;
            }
        }

        async function saveUserData(user) {
            if (!user || !user.email) return;
            try {
                await apiSaveUser(user);
            } catch (error) {
                console.warn('Could not save user data to API:', error.message);
            }
        }

        function createDefaultUser(name, email, password) {
            return {
                displayName: name || 'Learner',
                email,
                password,
                xp: 0,
                progress: 0,
                coursesCompleted: '0/6',
                dailyGoal: 0,
                streakCount: 0,
                notes: '',
                settings: { theme: 'dark', fontSize: 'medium', language: 'en' },
                quizResults: [],
                certificates: [],
                enrolledCourses: [],
                completedLessons: []
            };
        }

        function showAuthTab(tab) {
            const loginTab = document.getElementById('authLoginTab');
            const signUpTab = document.getElementById('authSignUpTab');
            const loginForm = document.getElementById('loginForm');
            const signUpForm = document.getElementById('signupForm');
            if (!loginTab || !signUpTab || !loginForm || !signUpForm) return;
            loginTab.classList.toggle('active', tab === 'login');
            signUpTab.classList.toggle('active', tab === 'signup');
            loginForm.classList.toggle('active', tab === 'login');
            signUpForm.classList.toggle('active', tab === 'signup');
        }

        async function submitLogin() {
            const email = document.getElementById('loginEmail').value.trim().toLowerCase();
            const password = document.getElementById('loginPassword').value;
            if (!email || !password) {
                showToast('Please enter email and password', 'error');
                return;
            }
            try {
                const result = await apiLogin(email, password);
                setCurrentUserEmail(result.user.email);
                updateNavAuthState();
                await loadUserData();
                navigateTo('dashboard');
                showToast(`Welcome back, ${result.user.displayName}!`, 'success');
            } catch (error) {
                showToast(error.message, 'error');
            }
        }

        async function submitSignUp() {
            const name = document.getElementById('signupName').value.trim() || 'Learner';
            const email = document.getElementById('signupEmail').value.trim().toLowerCase();
            const password = document.getElementById('signupPassword').value;
            if (!name || !email || !password) {
                showToast('Please complete all sign up fields', 'error');
                return;
            }
            try {
                const result = await apiSignUp(name, email, password);
                setCurrentUserEmail(result.user.email);
                updateNavAuthState();
                await loadUserData();
                navigateTo('dashboard');
                showToast('Account created successfully! Welcome aboard.', 'success');
            } catch (error) {
                showToast(error.message, 'error');
            }
        }

        function logoutUser() {
            setCurrentUserEmail(null);
            updateNavAuthState();
            
            // Reset state
            currentCourseId = null;
            currentLessonNum = 1;
            
            // Reset UI to empty state
            const userNameEl = document.getElementById('userName');
            const xpValueEl = document.getElementById('xpValue');
            const progressValueEl = document.getElementById('progressValue');
            const progressFill = document.getElementById('progressFill');
            const coursesCompletedEl = document.getElementById('coursesCompletedValue');
            const streakCountEl = document.getElementById('streakCount');
            
            if (userNameEl) userNameEl.textContent = 'Learner';
            if (xpValueEl) xpValueEl.textContent = '0';
            if (progressValueEl) progressValueEl.textContent = '0%';
            if (progressFill) progressFill.style.width = '0%';
            if (coursesCompletedEl) coursesCompletedEl.textContent = '0/6';
            if (streakCountEl) streakCountEl.textContent = '0';
            
            showAuthTab('login');
            navigateTo('home');
            showToast('You have signed out.', 'success');
        }

        function updateNavAuthState() {
            const isLoggedIn = Boolean(getCurrentUserEmail());
            const navAuthBtn = document.getElementById('navAuthBtn');
            if (!navAuthBtn) return;

            if (isLoggedIn) {
                navAuthBtn.textContent = 'Logout';
                navAuthBtn.className = 'btn btn-secondary';
                navAuthBtn.onclick = logoutUser;
            } else {
                navAuthBtn.textContent = 'Sign Up';
                navAuthBtn.className = 'btn btn-primary';
                navAuthBtn.onclick = () => {
                    showAuthTab('signup');
                    navigateTo('auth');
                };
            }
        }

        // ===== INITIALIZATION =====
        document.addEventListener('DOMContentLoaded', async () => {
            await loadSettings();
            renderCourses();
            renderProjects();
            renderBlog();
            renderResources();
            renderCalendar();
            renderQuiz();
            initScrollAnimations();
            initCounters();
            await loadUserData();
            updateNavAuthState();

            if (getCurrentUserEmail()) {
                navigateTo('dashboard');
            }

            // Hide loading screen
            setTimeout(() => {
                document.getElementById('loadingScreen').classList.add('hidden');
            }, 1500);
        });

        // ===== NAVIGATION =====
        function navigateTo(page) {
            const protectedPages = ['dashboard', 'profile', 'settings', 'certificate', 'gamification', 'courses', 'course-detail'];
            if (!getCurrentUserEmail() && protectedPages.includes(page)) {
                showToast('Please sign in to continue', 'warning');
                showAuthTab('signup');
                page = 'auth';
            }

            document.querySelectorAll('.page-view').forEach(p => p.classList.remove('active'));
            const targetPage = document.getElementById(`page-${page}`);
            if (targetPage) {
                targetPage.classList.add('active');
                currentPage = page;
                window.scrollTo({ top: 0, behavior: 'smooth' });
                hideSearchResults();
            }

            // Show/hide footer
            const footer = document.getElementById('mainFooter');
            if (page === 'home') {
                footer.style.display = 'block';
            } else {
                footer.style.display = 'none';
            }
        }

        // ===== THEME =====
        async function toggleTheme() {
            const html = document.documentElement;
            const current = html.getAttribute('data-theme');
            const newTheme = current === 'dark' ? 'light' : 'dark';
            html.setAttribute('data-theme', newTheme);
            document.getElementById('themeBtn').textContent = newTheme === 'dark' ? '🌙' : '☀️';
            
            const toggle = document.getElementById('darkModeToggle');
            if (toggle) {
                toggle.classList.toggle('active', newTheme === 'dark');
            }
            
            const user = await getCurrentUser();
            if (user) {
                user.settings.theme = newTheme;
                await saveUserData(user);
            }
        }

        // ===== MOBILE MENU =====
        function toggleMobileMenu() {
            document.getElementById('hamburger').classList.toggle('active');
            document.getElementById('mobileMenu').classList.toggle('active');
        }

        function closeMobile() {
            document.getElementById('hamburger').classList.remove('active');
            document.getElementById('mobileMenu').classList.remove('active');
        }

        // ===== RENDER FUNCTIONS =====
        function renderCourses() {
            const grid = document.getElementById('coursesGrid');
            const allGrid = document.getElementById('allCoursesGrid');
            const html = coursesData.map(course => `
                <div class="course-card animate-on-scroll" onclick="openCourse(${course.id})">
                    <div class="course-thumbnail">${course.icon}</div>
                    <div class="course-body">
                        <div class="course-meta">
                            <span>⏱️ ${course.duration}</span>
                            <span>📚 ${course.lessons} lessons</span>
                        </div>
                        <h3>${course.title}</h3>
                        <p>${course.desc}</p>
                        <div class="course-footer">
                            <div class="course-instructor">
                                <div class="instructor-avatar">${course.instructor.split(' ').map(n=>n[0]).join('')}</div>
                                <span style="font-size:0.8rem;color:var(--text-muted);">${course.instructor}</span>
                            </div>
                            <span class="difficulty ${course.difficulty}">${course.difficulty}</span>
                        </div>
                    </div>
                </div>
            `).join('');
            if (grid) grid.innerHTML = html;
            if (allGrid) allGrid.innerHTML = html;
        }

        function renderProjects() {
            const grid = document.getElementById('projectsGrid');
            grid.innerHTML = projectsData.map(project => `
                <div class="project-card animate-on-scroll">
                    <div class="project-image">${project.icon}</div>
                    <div class="project-body">
                        <span class="difficulty ${project.difficulty.toLowerCase()}">${project.difficulty}</span>
                        <h3 style="margin-top:10px;">${project.title}</h3>
                        <p>${project.desc}</p>
                        <div class="project-skills">
                            ${project.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
                        </div>
                        <button class="btn btn-secondary" style="margin-top:15px;width:100%;justify-content:center;" onclick="showToast('Project source code coming soon!', 'success')">View Source Code</button>
                    </div>
                </div>
            `).join('');
        }

        function renderBlog() {
            const grid = document.getElementById('blogGrid');
            grid.innerHTML = blogData.map(post => `
                <div class="blog-card animate-on-scroll">
                    <div class="blog-image">${post.icon}</div>
                    <div class="blog-body">
                        <span class="blog-category">${post.category}</span>
                        <h3>${post.title}</h3>
                        <p>${post.excerpt}</p>
                        <div class="blog-meta">
                            <span>📅 ${post.date}</span>
                            <span>⏱️ ${post.readTime} read</span>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        function renderResources() {
            const grid = document.getElementById('resourcesGrid');
            grid.innerHTML = resourcesData.map(resource => `
                <div class="resource-card animate-on-scroll" onclick="showToast('Downloading ${resource.title}...', 'success')">
                    <div class="resource-icon">${resource.icon}</div>
                    <h4>${resource.title}</h4>
                    <p>${resource.desc}</p>
                    <span class="resource-type">${resource.type}</span>
                </div>
            `).join('');
        }

        function renderCalendar() {
            const grid = document.getElementById('calendarGrid');
            const dayNames = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
            let html = dayNames.map(d => `<div class="calendar-day-name">${d}</div>`).join('');
            
            // December 2024 starts on Sunday
            for (let i = 0; i < 0; i++) html += '<div></div>';
            
            for (let d = 1; d <= 31; d++) {
                const isToday = d === 15;
                const hasEvent = [3, 7, 10, 15, 20, 25].includes(d);
                html += `<div class="calendar-day ${isToday ? 'today' : ''} ${hasEvent ? 'has-event' : ''}">${d}</div>`;
            }
            grid.innerHTML = html;
        }

        // ===== COURSE DETAIL =====
        let currentCourseId = null;
        let currentLessonNum = 1;

        async function openCourse(id) {
            const course = coursesData.find(c => c.id === id);
            if (!course) return;

            currentCourseId = id;
            const user = await getCurrentUser();
            
            const titleEl = document.getElementById('courseDetailTitle');
            const descEl = document.getElementById('courseDetailDesc');
            const durEl = document.getElementById('courseDetailDuration');
            const levelEl = document.getElementById('courseDetailLevel');
            const instEl = document.getElementById('courseDetailInstructor');
            const lessEl = document.getElementById('courseDetailLessons');
            const imgEl = document.getElementById('courseDetailImage');

            if (titleEl) titleEl.textContent = course.title;
            if (descEl) descEl.textContent = course.desc;
            if (durEl) durEl.textContent = course.duration;
            if (levelEl) levelEl.textContent = course.difficulty.charAt(0).toUpperCase() + course.difficulty.slice(1);
            if (instEl) instEl.textContent = course.instructor;
            if (lessEl) lessEl.textContent = course.lessons + ' Lessons';
            if (imgEl) imgEl.textContent = course.icon;

            let progress = 0;
            if (user) {
                if (!user.enrolledCourses.includes(id)) {
                    user.enrolledCourses.push(id);
                    await saveUserData(user);
                }
                const courseLessons = (user.completedLessons || []).filter(lid => lid.startsWith(`${course.id}-`));
                progress = Math.round((courseLessons.length / course.lessons) * 100);
            }
            
            const progressFill = document.getElementById('courseDetailProgress');
            if (progressFill) progressFill.style.width = `${progress}%`;

            renderLessonsList(course, user);
            navigateTo('course-detail');
        }

        function renderLessonsList(course, user) {
            const lessonsList = document.getElementById('lessonsList');
            let lessonsHtml = '';
            const completedLessons = user ? (user.completedLessons || []) : [];
            
            for (let i = 1; i <= course.lessons; i++) {
                const lessonId = `${course.id}-${i}`;
                const completed = completedLessons.includes(lessonId);
                const locked = i > 1 && !completedLessons.includes(`${course.id}-${i-1}`);
                
                lessonsHtml += `
                    <div class="lesson-list-item ${completed ? 'completed' : ''} ${locked ? 'locked' : ''}" onclick="${locked ? 'showToast(\'Complete previous lesson to unlock\', \'warning\')' : `openLesson(${i})`}">
                        <div class="lesson-number">${completed ? '✓' : (locked ? '🔒' : i)}</div>
                        <div class="lesson-list-info">
                            <h4>Lesson ${i}: ${getLessonTitle(i)}</h4>
                            <span>${completed ? 'Completed' : (locked ? 'Locked' : 'Not started')}</span>
                        </div>
                        <div class="lesson-duration">${5 + Math.floor(Math.random() * 15)} min</div>
                    </div>
                `;
            }
            lessonsList.innerHTML = lessonsHtml;
        }

        function openLesson(num) {
            if (!getCurrentUserEmail()) {
                showToast('Please log in to start lessons and track progress', 'warning');
                showAuthTab('signup');
                navigateTo('auth');
                return;
            }

            currentLessonNum = num;
            const course = coursesData.find(c => c.id === currentCourseId);
            if (!course) return;

            const lessonTitle = `Lesson ${num}: ${getLessonTitle(num)}`;
            const titleEl = document.getElementById('lessonTitle');
            if (titleEl) titleEl.textContent = lessonTitle;
            
            const bodyEl = document.getElementById('lessonBody');
            if (bodyEl) bodyEl.innerHTML = getLessonContent(course, num);
            
            // Update navigation buttons
            const prevBtn = document.querySelector('#page-lesson .lesson-navigation button:first-child');
            const nextBtn = document.querySelector('#page-lesson .lesson-navigation button:last-child');
            
            if (prevBtn) prevBtn.onclick = () => num > 1 ? openLesson(num - 1) : showToast('First lesson', 'info');
            if (nextBtn) nextBtn.onclick = () => updateProgress();

            navigateTo('lesson');
        }

        function getLessonContent(course, num) {
            const title = getLessonTitle(num);
            const icon = course.icon;
            return `
                <p>In this lesson on <strong>${course.title}</strong>, we will explore <strong>${title}</strong>.</p>
                <p>This module covers the essential principles and practical applications of ${course.category.toLowerCase()} in modern AI development.</p>
                
                <h3 style="margin:20px 0 10px;">Key Learning Objectives:</h3>
                <p>• Understanding the fundamentals of ${title}<br>
                • Practical implementation of ${course.category} concepts<br>
                • Industry best practices and common pitfalls<br>
                • Real-world use cases and examples</p>
                
                <h3 style="margin:20px 0 10px;">Code Example:</h3>
                <div class="code-block">
<pre>// Example code for ${title}
const aiModule = new AI${course.category.replace(/\s+/g, '')}();
aiModule.initialize({
  mode: 'advanced',
  context: 'lesson-${num}'
});

async function runTask() {
  const result = await aiModule.execute('${title}');
  console.log('Result:', result);
}

runTask();</pre>
                </div>
                
                <p style="margin-top:20px;">By completing this lesson, you will gain a solid foundation in ${title} and be ready to move on to the next topic in your journey to master AI.</p>
            `;
        }

        async function completeLesson() {
            const user = await getCurrentUser();
            if (!user) return;

            const lessonId = `${currentCourseId}-${currentLessonNum}`;
            if (!user.completedLessons.includes(lessonId)) {
                user.completedLessons.push(lessonId);
                user.xp += 50;
                
                const course = coursesData.find(c => c.id === currentCourseId);
                const courseLessons = user.completedLessons.filter(id => id.startsWith(`${currentCourseId}-`));
                
                if (courseLessons.length === course.lessons) {
                    if (!user.certificates.some(c => c.courseId === currentCourseId)) {
                        user.certificates.push({
                            courseId: currentCourseId,
                            title: course.title,
                            date: new Date().toLocaleDateString()
                        });
                        showToast(`Congratulations! You earned a certificate in ${course.title}`, 'success');
                    }
                }
                
                await saveUserData(user);
                await loadUserData(); // Refresh dashboard stats
            }

            const course = coursesData.find(c => c.id === currentCourseId);
            if (currentLessonNum < course.lessons) {
                openLesson(currentLessonNum + 1);
            } else {
                showToast('Course completed!', 'success');
                navigateTo('course-detail');
                openCourse(currentCourseId); // Refresh lessons list
            }
        }

        function getLessonTitle(num) {
            const titles = [
                'Introduction & Setup', 'Core Concepts', 'Building Blocks',
                'Working with APIs', 'Your First Project', 'Advanced Techniques',
                'Error Handling', 'Optimization', 'Testing & Debugging',
                'Deployment', 'Best Practices', 'Real-world Application',
                'Scaling Up', 'Performance Tuning', 'Final Project'
            ];
            return titles[(num - 1) % titles.length];
        }

        // ===== CHAT =====
        function sendMessage() {
            const input = document.getElementById('chatInput');
            const message = input.value.trim();
            if (!message) return;

            addChatMessage(message, 'user');
            input.value = '';

            // Show typing indicator
            const messagesDiv = document.getElementById('chatMessages');
            const typingDiv = document.createElement('div');
            typingDiv.className = 'chat-message ai';
            typingDiv.id = 'typingIndicator';
            typingDiv.innerHTML = `
                <div class="chat-avatar">AI</div>
                <div class="typing-indicator"><span></span><span></span><span></span></div>
            `;
            messagesDiv.appendChild(typingDiv);
            messagesDiv.scrollTop = messagesDiv.scrollHeight;

            // Simulate AI response
            setTimeout(() => {
                document.getElementById('typingIndicator')?.remove();
                const response = generateAIResponse(message);
                addChatMessage(response, 'ai');
            }, 1500);
        }

        function addChatMessage(text, type) {
            const messagesDiv = document.getElementById('chatMessages');
            const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            const msgDiv = document.createElement('div');
            msgDiv.className = `chat-message ${type}`;
            msgDiv.innerHTML = `
                <div class="chat-avatar">${type === 'ai' ? 'AI' : '👤'}</div>
                <div>
                    <div class="chat-bubble">${formatMessage(text)}</div>
                    <div class="chat-time">${time}</div>
                </div>
            `;
            messagesDiv.appendChild(msgDiv);
            messagesDiv.scrollTop = messagesDiv.scrollHeight;
        }

        function formatMessage(text) {
            // Basic markdown formatting
            return text
                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                .replace(/\*(.*?)\*/g, '<em>$1</em>')
                .replace(/`(.*?)`/g, '<code style="background:var(--bg-tertiary);padding:2px 6px;border-radius:4px;">$1</code>')
                .replace(/\n/g, '<br>');
        }

        function generateAIResponse(message) {
            const lower = message.toLowerCase();
            const course = coursesData.find(c => c.id === currentCourseId);
            const context = course ? `Since you are currently in the **${course.title}** course (Lesson ${currentLessonNum}: ${getLessonTitle(currentLessonNum)}), I can help you with that specifically. ` : '';

            if (lower.includes('chatbot')) {
                return context + "Great question! Building a chatbot involves several key steps:\n\n**1. Define the purpose** - What should your chatbot do?\n**2. Choose a framework** - LangChain, Dialogflow, or custom\n**3. Design conversation flow** - Map out user intents\n**4. Implement NLP** - Use AI models for understanding\n**5. Add context management** - Remember conversation history\n\nWould you like me to dive deeper into any of these steps?";
            } else if (lower.includes('prompt')) {
                return context + "**Prompt Engineering** is the art of crafting effective inputs for AI models. Key techniques include:\n\n• **Be specific** - Clear instructions get better results\n• **Use examples** - Few-shot prompting improves accuracy\n• **Chain of thought** - Ask the AI to reason step by step\n• **Role assignment** - Tell the AI what persona to adopt\n• **Output formatting** - Specify exactly how you want the response\n\nWant to try some prompt patterns?";
            } else if (lower.includes('agent')) {
                return context + "**AI Agents** are autonomous systems that can:\n\n• 🧠 **Reason** about problems\n• 📋 **Plan** multi-step actions\n• 🛠️ **Use tools** to accomplish tasks\n• 🔄 **Iterate** and improve results\n\nPopular patterns include ReAct, Plan-and-Execute, and Multi-Agent systems. They're used for research, coding, data analysis, and more!";
            } else if (lower.includes('voice')) {
                return context + "**Voice AI** involves building applications that understand and produce speech:\n\n🎤 **Speech Recognition** - Convert speech to text (Web Speech API, Whisper)\n🔊 **Text-to-Speech** - Convert text to natural speech (Speech Synthesis, ElevenLabs)\n🧠 **Intent Recognition** - Understand what the user wants\n💬 **Dialog Management** - Maintain conversation context\n\nThe Web Speech API makes it easy to get started right in the browser!";
            } else {
                if (course) {
                    return `That's a great question about ${course.category}! ${context}Feel free to ask more about this lesson or anything else in the curriculum.`;
                }
                return "That's a great topic! Here's what I can help you with:\n\n• 🤖 **Building AI Chatbots** - From basic to advanced\n• 🎤 **Voice Assistants** - Speech recognition & synthesis\n• 🧠 **AI Agents** - Autonomous task execution\n• ✍️ **Prompt Engineering** - Crafting effective prompts\n• ⚡ **AI Automation** - Workflow automation\n• 🌐 **AI Websites** - Intelligent web applications\n\nWhich area would you like to explore? I can provide detailed guidance, code examples, or point you to the right course!";
            }
        }

        function sendSuggestion(text) {
            document.getElementById('chatInput').value = text;
            sendMessage();
        }

        function clearChat() {
            const messagesDiv = document.getElementById('chatMessages');
            messagesDiv.innerHTML = `
                <div class="chat-message ai">
                    <div class="chat-avatar">AI</div>
                    <div>
                        <div class="chat-bubble">Chat cleared! How can I help you today?</div>
                        <div class="chat-time">Just now</div>
                    </div>
                </div>
            `;
            showToast('Chat cleared', 'success');
        }

        // ===== VOICE ASSISTANT =====
        function toggleVoiceRecognition() {
            if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
                showToast('Speech recognition not supported in this browser', 'error');
                return;
            }

            if (isListening) {
                stopVoiceRecognition();
            } else {
                startVoiceRecognition();
            }
        }

        function startVoiceRecognition() {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            recognition = new SpeechRecognition();
            recognition.continuous = false;
            recognition.interimResults = true;
            recognition.lang = 'en-US';

            recognition.onstart = () => {
                isListening = true;
                document.getElementById('voiceCircle').classList.add('listening');
                document.getElementById('voiceStatus').textContent = '🎧 Listening...';
            };

            recognition.onresult = (event) => {
                let transcript = '';
                for (let i = event.resultIndex; i < event.results.length; i++) {
                    transcript += event.results[i][0].transcript;
                }
                document.getElementById('voiceTranscript').innerHTML = `<p style="color:var(--text-primary);">${transcript}</p>`;

                if (event.results[event.results.length - 1].isFinal) {
                    processVoiceCommand(transcript);
                }
            };

            recognition.onerror = (event) => {
                document.getElementById('voiceStatus').textContent = '❌ Error: ' + event.error;
                isListening = false;
                document.getElementById('voiceCircle').classList.remove('listening');
            };

            recognition.onend = () => {
                isListening = false;
                document.getElementById('voiceCircle').classList.remove('listening');
                document.getElementById('voiceStatus').textContent = 'Tap to start listening';
            };

            recognition.start();
        }

        function stopVoiceRecognition() {
            if (recognition) {
                recognition.stop();
            }
            isListening = false;
            document.getElementById('voiceCircle').classList.remove('listening');
            document.getElementById('voiceStatus').textContent = 'Tap to start listening';
        }

        function processVoiceCommand(command) {
            const lower = command.toLowerCase();
            let response = '';

            if (lower.includes('hello') || lower.includes('hi')) {
                response = "Hello! I'm your AI learning assistant. How can I help you today?";
            } else if (lower.includes('time')) {
                response = `The current time is ${new Date().toLocaleTimeString()}.`;
            } else if (lower.includes('course')) {
                response = "We have 6 courses available: AI Chatbots, Voice Assistants, AI Agents, Prompt Engineering, AI Automation, and AI-Powered Websites. Which one interests you?";
            } else if (lower.includes('quiz')) {
                response = "I can start a quiz for you! Navigate to the Quiz section to test your AI knowledge with 10 questions.";
                navigateTo('quiz');
            } else if (lower.includes('chat')) {
                response = "Let me take you to the AI Chat interface where you can ask me anything!";
                navigateTo('chat');
            } else if (lower.includes('dashboard')) {
                response = "Opening your dashboard where you can track your learning progress.";
                navigateTo('dashboard');
            } else if (lower.includes('thank')) {
                response = "You're welcome! Happy to help with your AI learning journey.";
            } else {
                response = `I heard you say: "${command}". I'm still learning new commands! Try asking about courses, quizzes, or say hello.`;
            }

            // Speak response
            speakResponse(response);

            // Add to history
            addToVoiceHistory(command, response);
        }

        function speakResponse(text) {
            if ('speechSynthesis' in window) {
                const utterance = new SpeechSynthesisUtterance(text);
                utterance.rate = 1;
                utterance.pitch = 1;
                utterance.volume = 1;
                speechSynthesis.speak(utterance);
            }
        }

        function addToVoiceHistory(command, response) {
            const history = document.getElementById('voiceHistory');
            const item = document.createElement('div');
            item.className = 'voice-history-item';
            item.innerHTML = `
                <div class="command">🎤 "${command}"</div>
                <div class="response">🤖 ${response}</div>
            `;
            history.insertBefore(item, history.children[1]); // After the heading
        }

        function startVoiceInput() {
            if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
                showToast('Speech recognition not supported', 'error');
                return;
            }

            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recog = new SpeechRecognition();
            recog.continuous = false;
            recog.lang = 'en-US';

            recog.onresult = (event) => {
                document.getElementById('chatInput').value = event.results[0][0].transcript;
                sendMessage();
            };

            recog.start();
            showToast('Listening...', 'success');
        }

        // ===== QUIZ =====
        let userQuizAnswers = [];

        function renderQuiz() {
            quizCurrentQuestion = 0;
            quizScore = 0;
            quizSeconds = 0;
            userQuizAnswers = new Array(quizData.length).fill(null);
            
            if (quizTimer) clearInterval(quizTimer);
            quizTimer = setInterval(() => {
                quizSeconds++;
                document.getElementById('quizTimer').textContent = `⏱️ ${formatTime(quizSeconds)}`;
            }, 1000);
            
            showQuestion();
        }

        function showQuestion() {
            if (quizCurrentQuestion >= quizData.length) {
                showQuizResults();
                return;
            }

            const q = quizData[quizCurrentQuestion];
            const content = document.getElementById('quizContent');
            const letters = ['A', 'B', 'C', 'D'];
            const savedAnswer = userQuizAnswers[quizCurrentQuestion];

            content.innerHTML = `
                <div class="quiz-question-card">
                    <h3>${q.question}</h3>
                    <div class="quiz-options">
                        ${q.options.map((opt, i) => {
                            let extraClass = '';
                            if (savedAnswer !== null) {
                                if (i === savedAnswer) extraClass = i === q.correct ? 'correct selected' : 'wrong selected';
                                else if (i === q.correct) extraClass = 'correct';
                            }
                            return `
                                <div class="quiz-option ${extraClass}" onclick="selectAnswer(${i})" id="option-${i}">
                                    <span class="option-letter">${letters[i]}</span>
                                    <span>${opt}</span>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
                <div style="display:flex;justify-content:space-between;margin-top:20px;">
                    <button class="btn btn-secondary" onclick="prevQuestion()" ${quizCurrentQuestion === 0 ? 'disabled' : ''}>← Previous</button>
                    <button class="btn btn-primary" onclick="nextQuestion()" id="nextBtn" ${savedAnswer === null ? 'disabled' : ''}>${quizCurrentQuestion === quizData.length - 1 ? 'Finish Quiz' : 'Next →'}</button>
                </div>
            `;

            document.getElementById('quizProgressText').textContent = `Question ${quizCurrentQuestion + 1} of ${quizData.length}`;
            document.getElementById('quizProgressBar').style.width = `${((quizCurrentQuestion + 1) / quizData.length) * 100}%`;
            document.getElementById('quizScore').textContent = `Score: ${quizScore}`;
        }

        function selectAnswer(index) {
            if (userQuizAnswers[quizCurrentQuestion] !== null) return; // Prevent changing answer

            const q = quizData[quizCurrentQuestion];
            userQuizAnswers[quizCurrentQuestion] = index;
            
            const options = document.querySelectorAll('.quiz-option');
            options.forEach(opt => opt.classList.remove('selected', 'correct', 'wrong'));
            
            document.getElementById(`option-${index}`).classList.add('selected');
            
            if (index === q.correct) {
                document.getElementById(`option-${index}`).classList.add('correct');
                quizScore++;
            } else {
                document.getElementById(`option-${index}`).classList.add('wrong');
                document.getElementById(`option-${q.correct}`).classList.add('correct');
            }

            document.getElementById('quizScore').textContent = `Score: ${quizScore}`;
            document.getElementById('nextBtn').disabled = false;
        }

        function nextQuestion() {
            quizCurrentQuestion++;
            showQuestion();
        }

        function prevQuestion() {
            if (quizCurrentQuestion > 0) {
                quizCurrentQuestion--;
                showQuestion();
            }
        }

        function showQuizResults() {
            clearInterval(quizTimer);
            const percentage = Math.round((quizScore / quizData.length) * 100);
            const passed = percentage >= 70;
            const content = document.getElementById('quizContent');

            content.innerHTML = `
                <div class="quiz-result">
                    <div class="quiz-score">${percentage}%</div>
                    <h2 style="margin:15px 0;">${passed ? '🎉 Congratulations!' : '📚 Keep Learning!'}</h2>
                    <p style="color:var(--text-secondary);margin-bottom:10px;">You scored ${quizScore} out of ${quizData.length} questions correctly.</p>
                    <p style="color:var(--text-muted);margin-bottom:30px;">Time: ${formatTime(quizSeconds)}</p>
                    ${passed ? '<p style="color:var(--success);font-weight:600;">✅ You are eligible for a certificate!</p>' : '<p style="color:var(--warning);">You need 70% to pass. Try again!</p>'}
                    <div style="display:flex;gap:10px;justify-content:center;margin-top:30px;">
                        ${passed ? `<button class="btn btn-primary" onclick="showCertificate(${currentCourseId})">🎓 Get Certificate</button>` : ''}
                        <button class="btn btn-outline" onclick="renderQuiz()">🔄 Try Again</button>
                    </div>
                </div>
            `;

            // Save quiz result
            saveQuizResult(quizScore, quizData.length, percentage, passed);
        }

        async function showCertificate(courseId) {
            const user = await getCurrentUser();
            if (!user) return;

            let cert;
            if (courseId) {
                cert = user.certificates.find(c => c.courseId === courseId);
            } else {
                cert = user.certificates[0];
            }
            
            if (!cert) {
                showToast('Certificate not found', 'error');
                return;
            }

            const certNameEl = document.getElementById('certName');
            const certCourseEl = document.getElementById('certCourse');
            const certDateEl = document.getElementById('certDate');
            const certIdEl = document.getElementById('certId');

            if (certNameEl) certNameEl.textContent = user.displayName;
            if (certCourseEl) certCourseEl.textContent = cert.title;
            if (certDateEl) certDateEl.textContent = cert.date;
            if (certIdEl) certIdEl.textContent = cert.id || ('AIA-' + new Date().getFullYear() + '-' + Math.random().toString(36).substr(2, 5).toUpperCase());

            navigateTo('certificate');
        }

        function resetQuiz() {
            quizCurrentQuestion = 0;
            quizScore = 0;
            quizSeconds = 0;
            startQuizTimer();
            showQuestion();
        }

        function startQuizTimer() {
            clearInterval(quizTimer);
            quizSeconds = 0;
            quizTimer = setInterval(() => {
                quizSeconds++;
                document.getElementById('quizTimer').textContent = `⏱️ ${formatTime(quizSeconds)}`;
            }, 1000);
        }

        function formatTime(seconds) {
            const mins = Math.floor(seconds / 60);
            const secs = seconds % 60;
            return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        }

        // Start timer when quiz page is shown
        const originalNavigateTo = navigateTo;
        navigateTo = function(page) {
            originalNavigateTo(page);
            if (page === 'quiz') {
                startQuizTimer();
            }
        };

        // Certificate functions handled above

        function downloadCertificate() {
            showToast('Certificate downloaded!', 'success');
            // In a real app, this would generate a PDF
        }

        // ===== SEARCH =====
        function handleSearch(query) {
            const results = document.getElementById('searchResults');
            if (!query.trim()) {
                results.classList.remove('active');
                return;
            }

            const filtered = searchableData.filter(item => 
                item.title.toLowerCase().includes(query.toLowerCase())
            ).slice(0, 8);

            if (filtered.length === 0) {
                results.innerHTML = '<p style="padding:10px;color:var(--text-muted);font-size:0.9rem;">No results found</p>';
            } else {
                results.innerHTML = filtered.map(item => `
                    <div class="search-result-item" onmousedown="navigateTo('${item.page}'); document.getElementById('globalSearch').value=''; hideSearchResults();">
                        <h4>${item.title}</h4>
                        <span>${item.type}</span>
                    </div>
                `).join('');
            }
            results.classList.add('active');
        }

        function showSearchResults() {
            const query = document.getElementById('globalSearch').value;
            if (query) handleSearch(query);
        }

        function hideSearchResults() {
            const results = document.getElementById('searchResults');
            if (results) {
                setTimeout(() => {
                    results.classList.remove('active');
                }, 200);
            }
        }

        // ===== FAQ =====
        function toggleFaq(element) {
            const item = element.parentElement;
            const isActive = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            if (!isActive) item.classList.add('active');
        }

        // ===== NEWSLETTER =====
        function subscribeNewsletter() {
            const email = document.getElementById('newsletterEmail').value;
            if (email && email.includes('@')) {
                showToast('Successfully subscribed! 🎉', 'success');
                document.getElementById('newsletterEmail').value = '';
            } else {
                showToast('Please enter a valid email', 'error');
            }
        }

        // ===== TOAST =====
        function showToast(message, type = 'success') {
            const toast = document.getElementById('toast');
            const icon = document.getElementById('toastIcon');
            const msg = document.getElementById('toastMessage');

            toast.className = `toast ${type}`;
            icon.textContent = type === 'success' ? '✓' : type === 'error' ? '✕' : '⚠';
            msg.textContent = message;
            toast.classList.add('show');

            setTimeout(() => toast.classList.remove('show'), 3000);
        }

        // ===== SCROLL ANIMATIONS =====
        function initScrollAnimations() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            }, { threshold: 0.1 });

            document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
        }

        // ===== ANIMATED COUNTERS =====
        function initCounters() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const target = entry.target;
                        const count = parseInt(target.getAttribute('data-count'));
                        animateCounter(target, count);
                        observer.unobserve(target);
                    }
                });
            }, { threshold: 0.5 });

            document.querySelectorAll('[data-count]').forEach(el => observer.observe(el));
        }

        function animateCounter(element, target) {
            let current = 0;
            const increment = target / 60;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                element.textContent = Math.floor(current).toLocaleString() + (target === 95 ? '%' : target >= 1000 ? '+' : '+');
            }, 30);
        }

        // ===== BACK TO TOP =====
        window.addEventListener('scroll', () => {
            const btn = document.getElementById('backToTop');
            if (window.scrollY > 500) {
                btn.classList.add('visible');
            } else {
                btn.classList.remove('visible');
            }
        });

        // ===== LOCAL STORAGE =====
        async function saveNotes() {
            const notes = document.getElementById('userNotes').value;
            const user = await getCurrentUser();
            if (user) {
                user.notes = notes;
                await saveUserData(user);
                showToast('Notes saved successfully!', 'success');
            }
        }

        async function autoSaveNotes() {
            const notes = document.getElementById('userNotes').value;
            const user = await getCurrentUser();
            if (user) {
                user.notes = notes;
                await saveUserData(user);
            }
        }

        async function loadUserData() {
            const user = await getCurrentUser();
            const userNameEl = document.getElementById('userName');
            const profileNameEl = document.getElementById('profileName');
            const certNameEl = document.getElementById('certName');
            const settingsNameInput = document.getElementById('settingsName');
            const settingsEmailEl = document.getElementById('settingsEmail');
            const notesEl = document.getElementById('userNotes');
            const xpValueEl = document.getElementById('xpValue');
            const progressValueEl = document.getElementById('progressValue');
            const progressFill = document.getElementById('progressFill');
            const coursesCompletedEl = document.getElementById('coursesCompletedValue');
            const dailyGoalValueEl = document.getElementById('dailyGoalValue');
            const dailyGoalFill = document.getElementById('dailyGoalFill');
            const streakCountEl = document.getElementById('streakCount');

            if (!user) return;

            // Calculate dynamic progress
            const totalLessons = coursesData.reduce((sum, c) => sum + c.lessons, 0);
            const completedLessonsCount = (user.completedLessons || []).length;
            const progress = totalLessons > 0 ? Math.round((completedLessonsCount / totalLessons) * 100) : 0;
            const completedCoursesCount = coursesData.filter(c => {
                const courseLessons = (user.completedLessons || []).filter(id => id.startsWith(`${c.id}-`));
                return courseLessons.length === c.lessons;
            }).length;

            if (userNameEl) userNameEl.textContent = user.displayName;
            if (profileNameEl) profileNameEl.textContent = user.displayName;
            if (certNameEl) certNameEl.textContent = user.displayName;
            if (settingsNameInput) settingsNameInput.value = user.displayName;
            if (settingsEmailEl) settingsEmailEl.value = user.email;
            if (notesEl) notesEl.value = user.notes || '';
            if (xpValueEl) xpValueEl.textContent = user.xp.toLocaleString();
            if (progressValueEl) progressValueEl.textContent = `${progress}%`;
            if (progressFill) progressFill.style.width = `${progress}%`;
            if (coursesCompletedEl) coursesCompletedEl.textContent = `${completedCoursesCount}/${coursesData.length}`;
            if (dailyGoalValueEl) dailyGoalValueEl.textContent = `${user.dailyGoal}/60 min`;
            if (dailyGoalFill) dailyGoalFill.style.width = `${Math.min(100, user.dailyGoal / 60 * 100)}%`;
            if (streakCountEl) streakCountEl.textContent = user.streakCount;

            renderDashboardWidgets(user);

            if (user.settings) {
                const html = document.documentElement;
                const theme = user.settings.theme || 'dark';
                html.setAttribute('data-theme', theme);
                const themeBtn = document.getElementById('themeBtn');
                if (themeBtn) themeBtn.textContent = theme === 'dark' ? '🌙' : '☀️';
                const toggle = document.getElementById('darkModeToggle');
                if (toggle) toggle.classList.toggle('active', theme === 'dark');
                if (user.settings.fontSize) changeFontSize(user.settings.fontSize, false);
                const languageSelect = document.getElementById('languageSelect');
                if (languageSelect) languageSelect.value = user.settings.language || 'en';
                const fontSizeSelect = document.getElementById('fontSizeSelect');
                if (fontSizeSelect) fontSizeSelect.value = user.settings.fontSize || 'medium';
            }

            // Update profile and gamification
            const level = Math.floor(user.xp / 500) + 1;
            const levelNames = ['Novice', 'Apprentice', 'Explorer', 'Specialist', 'Expert', 'Master', 'Grandmaster'];
            const levelName = levelNames[Math.min(level - 1, levelNames.length - 1)];

            const profileXP = document.getElementById('profileXP');
            const profileCourses = document.getElementById('profileCourses');
            const gamXP = document.getElementById('gamXP');
            const gamLevel = document.getElementById('gamLevel');
            const leaderboardUserXP = document.getElementById('leaderboardUserXP');
            const leaderboardUserLevel = document.getElementById('leaderboardUserLevel');
            const leaderboardUserName = document.getElementById('leaderboardUserName');

            if (profileXP) profileXP.textContent = user.xp.toLocaleString();
            if (profileCourses) profileCourses.textContent = completedCoursesCount;
            if (gamXP) gamXP.textContent = user.xp.toLocaleString();
            if (gamLevel) gamLevel.textContent = `Level ${level}`;
            if (leaderboardUserXP) leaderboardUserXP.textContent = `${user.xp.toLocaleString()} XP`;
            if (leaderboardUserLevel) leaderboardUserLevel.textContent = `Level ${level}`;
            if (leaderboardUserName) leaderboardUserName.textContent = `You (${user.displayName})`;

            // Update Continue Learning
            const continueLearningList = document.getElementById('continueLearningList');
            if (continueLearningList && user.enrolledCourses) {
                const inProgress = coursesData.filter(c => user.enrolledCourses.includes(c.id));
                if (inProgress.length > 0) {
                    continueLearningList.innerHTML = inProgress.map(course => {
                        const courseLessons = (user.completedLessons || []).filter(id => id.startsWith(`${course.id}-`));
                        const progress = Math.round((courseLessons.length / course.lessons) * 100);
                        return `
                            <div class="lesson-item" onclick="openCourse(${course.id})">
                                <div class="lesson-thumb">${course.icon}</div>
                                <div class="lesson-info">
                                    <h4>${course.title}</h4>
                                    <span>Lesson ${courseLessons.length + 1} of ${course.lessons}</span>
                                </div>
                                <div class="progress-bar" style="width:100px"><div class="fill" style="width:${progress}%"></div></div>
                            </div>
                        `;
                    }).join('');
                } else {
                    continueLearningList.innerHTML = '<p style="color:var(--text-muted);font-size:0.8rem;">No courses in progress yet.</p>';
                }
            }
        }

        async function saveSetting(key, value) {
            const user = await getCurrentUser();
            if (user) {
                if (key === 'name') {
                    user.displayName = value;
                } else if (key === 'language') {
                    user.settings.language = value;
                } else if (key === 'theme') {
                    user.settings.theme = value;
                } else if (key === 'fontSize') {
                    user.settings.fontSize = value;
                }
                await saveUserData(user);
            }
            if (key === 'name') {
                const name = value || 'Learner';
                const userNameEl = document.getElementById('userName');
                const profileNameEl = document.getElementById('profileName');
                const certNameEl = document.getElementById('certName');
                if (userNameEl) userNameEl.textContent = name;
                if (profileNameEl) profileNameEl.textContent = name;
                if (certNameEl) certNameEl.textContent = name;
            }
            showToast('Setting saved!', 'success');
        }

        async function saveQuizResult(score, total, percentage, passed) {
            const user = await getCurrentUser();
            const result = { score, total, percentage, passed, date: new Date().toISOString() };
            if (user) {
                user.quizResults = user.quizResults || [];
                user.quizResults.push(result);
                await saveUserData(user);
            }
        }

        async function updateProgress() {
            const user = await getCurrentUser();
            if (user) {
                user.xp = (user.xp || 0) + 50;
                await saveUserData(user);
                document.getElementById('xpValue').textContent = user.xp.toLocaleString();
                showToast('+50 XP earned! 🎉', 'success');
            }
        }

        async function loadSettings() {
            const user = await getCurrentUser();
            const theme = user?.settings?.theme || 'dark';
            document.documentElement.setAttribute('data-theme', theme);
            const themeBtn = document.getElementById('themeBtn');
            if (themeBtn) themeBtn.textContent = theme === 'dark' ? '🌙' : '☀️';
            const toggle = document.getElementById('darkModeToggle');
            if (toggle) toggle.classList.toggle('active', theme === 'dark');

            const fontSize = user?.settings?.fontSize || 'medium';
            await changeFontSize(fontSize, false);
        }

        function renderDashboardWidgets(user) {
            // Certificates
            const certsList = document.querySelector('.certificates-list');
            if (certsList && user.certificates) {
                certsList.innerHTML = user.certificates.map(cert => `
                    <div class="lesson-item" onclick="showCertificate(${cert.courseId})">
                        <div class="lesson-thumb" style="background:linear-gradient(135deg, #ffd700, #ff8c00);">🏅</div>
                        <div class="lesson-info">
                            <h4>${cert.title}</h4>
                            <span>Completed ${cert.date}</span>
                        </div>
                    </div>
                `).join('') || '<p style="color:var(--text-muted);font-size:0.8rem;">No certificates earned yet.</p>';
            }

            // Saved/Enrolled Courses
            const savedList = document.querySelector('.saved-courses');
            if (savedList && user.enrolledCourses) {
                const enrolled = coursesData.filter(c => user.enrolledCourses.includes(c.id));
                savedList.innerHTML = enrolled.map(course => `
                    <div class="saved-course-item" onclick="openCourse(${course.id})">
                        <div class="saved-course-thumb">${course.icon}</div>
                        <div>
                            <div style="font-size:0.9rem;font-weight:600;">${course.title}</div>
                            <div style="font-size:0.75rem;color:var(--text-muted);">${course.difficulty}</div>
                        </div>
                    </div>
                `).join('') || '<p style="color:var(--text-muted);font-size:0.8rem;">No courses enrolled yet.</p>';
            }
        }

        async function changeFontSize(size, save = true) {
            const sizes = { small: '14px', medium: '16px', large: '18px', xlarge: '20px' };
            document.body.style.fontSize = sizes[size] || '16px';
            if (!save) return;
            const user = await getCurrentUser();
            if (user) {
                user.settings.fontSize = size;
                await saveUserData(user);
            }
        }

        // ===== COMMUNITY LIKES =====
        function likePost(element) {
            const text = element.textContent;
            const num = parseInt(text.match(/\d+/)[0]);
            element.textContent = `❤️ ${num + 1}`;
            element.style.color = 'var(--accent)';
        }

        // ===== INITIAL PAGE SETUP =====
        // Start quiz timer only when the quiz page is opened
