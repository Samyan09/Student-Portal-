/**
 * EduPortal Vanilla JS App Logic
 */

const router = {
    currentPage: 'dashboard',
    container: document.getElementById('main-content'),
    navItems: [
        { label: 'Home', id: 'dashboard' },
        { label: 'About', id: 'about' },
        { label: 'Archive', id: 'archive' },
        { label: 'Market', id: 'shop' },
        { label: 'Assessments', id: 'standing' },
        { label: 'Terminal', id: 'terminal' },
        { label: 'Contact', id: 'contact' },
    ],

    tasks: JSON.parse(localStorage.getItem('student-tasks')) || [
        { id: '1', title: 'Complete Research Paper Draft', type: 'Assignment', deadline: '11:59 PM', subtasks: ['Introduction paragraph', 'Literature review', 'Methodology synthesis'], notes: 'Focus on recent citations from 2024-2026 academic journals.' },
        { id: '2', title: 'Review Macroeconomics Chapter 5', type: 'Exam Prep', deadline: '2h remaining', subtasks: ['Read Chapter 5 summary', 'Complete practice set C', 'Draft IS-LM diagrams'], notes: 'Pay special attention to the transition between short-run and long-run equilibrium.' },
    ],

    quizzes: [
        {
            id: 'programming',
            title: 'Programming Fundamentals',
            category: 'Software Engineering',
            description: 'Master the core logic of code: variables, loops, types, and logic flow.',
            questions: [
                { q: "Which data type is typically used to store a single character in C++ or Java?", a: ["string", "char", "int", "float"], correct: 1 },
                { q: "What is the result of '5' + 3 in JavaScript?", a: ["8", "53", "Error", "NaN"], correct: 1 },
                { q: "Which loop is guaranteed to execute at least once?", a: ["while", "for", "do-while", "foreach"], correct: 2 },
                { q: "What does 'DRY' stand for in software development?", a: ["Data Retrieval Yield", "Don't Repeat Yourself", "Digital Real-time Yield", "Direct Resource Yard"], correct: 1 },
                { q: "In recursion, what is the 'base case'?", a: ["The first call", "The condition that stops recursion", "The most complex branch", "The memory limit"], correct: 1 }
            ]
        },
        {
            id: 'ds',
            title: 'Data Structures',
            category: 'Computer Science',
            description: 'Explore Linked Lists, Stacks, Queues, and the logic of data organization.',
            questions: [
                { q: "Which data structure follows the LIFO (Last In First Out) principle?", a: ["Queue", "Stack", "Array", "Linked List"], correct: 1 },
                { q: "What is the time complexity of searching an element in a balanced Binary Search Tree?", a: ["O(1)", "O(n)", "O(log n)", "O(n^2)"], correct: 2 },
                { q: "Which data structure uses a 'Head' and 'Tail' pointer typically?", a: ["Stack", "Array", "Linked List", "Hash Map"], correct: 2 },
                { q: "What is the main advantage of a Linked List over an Array?", a: ["Faster Random Access", "Dynamic Size", "Less Memory Usage", "Easier Cache Optimization"], correct: 1 },
                { q: "Which structure is best for implementing a 'Breadth-First Search'?", a: ["Stack", "Queue", "Priority Queue", "Tree"], correct: 1 }
            ]
        },
        {
            id: 'arch',
            title: 'Architecture & Org',
            category: 'Systems',
            description: 'Learn about CPU registers, memory hierarchies, and the Von Neumann model.',
            questions: [
                { q: "What does CPU stand for?", a: ["Central Process Unit", "Computer Processing Unit", "Central Processing Unit", "Control Power Unit"], correct: 2 },
                { q: "Which type of memory is volatile and loses data when power is off?", a: ["SSD", "HDD", "RAM", "ROM"], correct: 2 },
                { q: "What is the smallest unit of data in a computer?", a: ["Byte", "Bit", "Nibble", "Word"], correct: 1 },
                { q: "Which component of the CPU performs arithmetic and logical operations?", a: ["CU", "Registers", "ALU", "Cache"], correct: 2 },
                { q: "In binary, what is the decimal value of 1011?", a: ["9", "11", "13", "15"], correct: 1 }
            ]
        },
        {
            id: 'network',
            title: 'Networking Essentials',
            category: 'Infrastructure',
            description: 'Understand the protocols that power the internet: HTTP, DNS, and OSI layers.',
            questions: [
                { q: "What does DNS stand for?", a: ["Digital Network System", "Domain Name System", "Data Name Service", "Domain Network Server"], correct: 1 },
                { q: "Which layer of the OSI model is responsible for routing?", a: ["Physical", "Data Link", "Network", "Transport"], correct: 2 },
                { q: "Which protocol is used for secure web browsing?", a: ["HTTP", "FTP", "HTTPS", "SMTP"], correct: 2 },
                { q: "What is the primary function of a Router?", a: ["Connect PCs to a monitor", "Forward data packets", "Store website files", "Boost Wi-Fi signals"], correct: 1 },
                { q: "What is the standard port for HTTPS?", a: ["21", "25", "80", "443"], correct: 3 }
            ]
        },
        {
            id: 'os',
            title: 'Operating Systems',
            category: 'Systems',
            description: 'Analyze process scheduling, deadlocks, and kernel management.',
            questions: [
                { q: "What is a 'Kernel' in an OS?", a: ["The UI", "The file manager", "The core part of the OS", "The hardware drivers"], correct: 2 },
                { q: "What is 'Thrashing' in memory management?", a: ["Excessive CPU heating", "High rate of page faults", "Clearing the cache", "Closing idle apps"], correct: 1 },
                { q: "Which of these is NOT a Deadlock condition?", a: ["Mutual Exclusion", "Circular Wait", "Preemption", "Hold and Wait"], correct: 2 },
                { q: "What is the difference between a Process and a Thread?", a: ["They are identical", "Threads share parent process resources", "Processes are smaller", "OS doesn't manage threads"], correct: 1 },
                { q: "Which scheduling algorithm is strictly non-preemptive?", a: ["Round Robin", "First Come First Serve", "Multilevel Queue", "Priority Scheduling"], correct: 1 }
            ]
        }
    ],
    activeQuiz: null,
    currentQuizStep: 0,
    quizScore: 0,
    theme: localStorage.getItem('theme') || 'light',

    init() {
        this.initTheme();
        this.initCursor();
        this.renderNav();
        this.navigate(this.currentPage);
        
        // Handle browser back/forward
        window.onpopstate = (event) => {
            if (event.state && event.state.page) {
                this.navigate(event.state.page, false);
            }
        };

        // Theme toggle listener
        document.getElementById('theme-toggle').addEventListener('click', () => this.toggleTheme());
    },

    initTheme() {
        document.documentElement.setAttribute('data-theme', this.theme);
        if (this.theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    },

    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        localStorage.setItem('theme', this.theme);
        this.initTheme();
        
        // Refresh icons especially for the toggle itself
        if (window.lucide) {
            window.lucide.createIcons();
        }
    },

    initCursor() {
        const cursor = document.getElementById('cursor');
        const ring = document.getElementById('cursorRing');
        let mx = 0, my = 0, rx = 0, ry = 0;

        document.addEventListener('mousemove', e => {
            mx = e.clientX;
            my = e.clientY;
            if (cursor && ring) {
                cursor.style.left = mx + 'px';
                cursor.style.top = my + 'px';
            }
        });

        const animCursor = () => {
            rx += (mx - rx) * 0.12;
            ry += (my - ry) * 0.12;
            if (ring) {
                ring.style.left = rx + 'px';
                ring.style.top = ry + 'px';
            }
            requestAnimationFrame(animCursor);
        };
        animCursor();
    },

    renderNav() {
        const desktopNav = document.getElementById('desktop-nav');
        const mobileNav = document.getElementById('mobile-nav-links');
        
        const navHtml = this.navItems.map(item => `
            <button
                onclick="router.navigate('${item.id}')"
                class="nav-btn text-[11px] font-bold uppercase tracking-[0.2em] transition-all relative py-1 ${
                    this.currentPage === item.id ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
                }"
                data-page="${item.id}"
            >
                ${item.label}
                ${this.currentPage === item.id ? '<div class="active-indicator absolute -bottom-2 left-0 right-0 h-[3px] bg-primary rounded-full"></div>' : ''}
            </button>
        `).join('');

        desktopNav.innerHTML = navHtml;

        mobileNav.innerHTML = this.navItems.map(item => `
            <button
                onclick="router.navigate('${item.id}'); toggleMobileMenu();"
                class="text-left font-medium px-4 py-2 rounded-lg ${
                    this.currentPage === item.id ? 'bg-primary/10 text-primary' : 'text-on-surface-variant'
                }"
            >
                ${item.label}
            </button>
        `).join('');
    },

    navigate(pageId, addToHistory = true) {
        if (!Pages[pageId]) pageId = 'dashboard';
        
        this.currentPage = pageId;
        this.container.innerHTML = Pages[pageId];
        
        if (addToHistory) {
            window.history.pushState({ page: pageId }, '', `#${pageId}`);
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
        this.updateActiveNav();
        
        // Re-initialize Lucide icons for new content
        if (window.lucide) {
            window.lucide.createIcons();
        }

        // Specific page initializations
        if (pageId === 'tasks') this.initTasks();
        if (pageId === 'shop') this.initShop();
        if (pageId === 'standing') this.initQuiz();
        if (pageId === 'terminal') this.initTerminal();
    },

    initTerminal() {
        const input = document.getElementById('terminal-input');
        if (!input) return;

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const command = input.value.trim().toLowerCase();
                this.handleTerminalCommand(command);
                input.value = '';
            }
        });
        
        // Focus input on click anywhere in terminal
        document.getElementById('terminal-output')?.parentElement?.addEventListener('click', () => {
            input.focus();
        });
    },

    handleTerminalCommand(cmd) {
        const output = document.getElementById('terminal-output');
        if (!output) return;

        const line = document.createElement('div');
        line.className = 'flex gap-3 mt-4';
        line.innerHTML = `
            <span class="text-secondary font-black">samyan@eduportal</span>
            <span class="text-primary">:</span>
            <span class="text-tertiary">~</span>
            <span class="text-primary">$</span>
            <span class="text-[#F9F7F2]">${cmd}</span>
        `;
        output.appendChild(line);

        const response = document.createElement('div');
        response.className = 'pl-4 border-l border-primary/20 text-[#A5A196] italic opacity-80';

        switch (cmd) {
            case 'help':
                response.innerHTML = `
                    Available commands:<br>
                    - <span class="text-primary">tasks</span>: List current academic goals<br>
                    - <span class="text-primary">status</span>: Display system health and GPA<br>
                    - <span class="text-primary">clear</span>: Wipe the current buffer<br>
                    - <span class="text-primary">whoami</span>: Display current user manifest<br>
                    - <span class="text-primary">electron</span>: Display desktop integration status
                `;
                break;
            case 'tasks':
                response.innerHTML = this.tasks.map(t => `[${t.type}] : ${t.title} (${t.deadline})`).join('<br>');
                break;
            case 'status':
                response.innerHTML = `
                    SYSTEM STATUS: OPTIMAL<br>
                    CORE TEMPERATURE: 42°C<br>
                    ACADEMIC GPA: 3.8<br>
                    CREDITS: 78/120<br>
                    STREAK: 14 DAYS
                `;
                break;
            case 'clear':
                output.innerHTML = '';
                return;
            case 'whoami':
                response.innerHTML = `
                    USER: Samyan Garg<br>
                    ROLE: Lead Scholar / Developer<br>
                    DEPT: Computer Science<br>
                    ID: SE-2026-ALPHA
                `;
                break;
            case 'electron':
                response.innerHTML = `
                    ELECTRON INTEGRATION: ENABLED<br>
                    VERSION: 28.1.0<br>
                    NODE: 20.9.0<br>
                    CHROMIUM: 120.0.6099.109<br>
                    PLATFORM: ${navigator.platform}<br>
                    <br>
                    To launch this shell in native mode, run 'npm run electron' in your development terminal.
                `;
                break;
            case '':
                return;
            default:
                response.innerHTML = `Command not recognized: '${cmd}'. Type <span class="text-primary">'help'</span> for assistance.`;
        }

        output.appendChild(response);
        output.scrollTop = output.scrollHeight;
    },

    updateActiveNav() {
        document.querySelectorAll('.nav-btn').forEach(btn => {
            const isActive = btn.getAttribute('data-page') === this.currentPage;
            btn.classList.toggle('text-primary', isActive);
            btn.classList.toggle('text-on-surface-variant', !isActive);
            
            // Manage indicator
            let indicator = btn.querySelector('.active-indicator');
            if (isActive && !indicator) {
                btn.insertAdjacentHTML('beforeend', '<div class="active-indicator absolute -bottom-2 left-0 right-0 h-[3px] bg-primary rounded-full"></div>');
            } else if (!isActive && indicator) {
                indicator.remove();
            }
        });
    },

    initTasks() {
        const taskList = document.getElementById('task-list');

        taskList.innerHTML = `
            <div class="mb-8">
                <div class="flex gap-4">
                    <input id="new-task-input" type="text" placeholder="Add a new goal..." class="flex-1 bg-[#F9F7F2] border border-outline-variant rounded-2xl px-6 py-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20">
                    <button onclick="addTask()" class="bg-primary text-on-primary-container px-8 py-4 rounded-2xl text-xs font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-lg">Add</button>
                </div>
            </div>
        ` + this.tasks.map(task => `
            <div 
                id="task-${task.id}"
                class="flex flex-col p-6 rounded-[32px] transition-all cursor-pointer border shadow-sm group bg-white border-outline-variant hover:scale-[1.01] overflow-hidden mb-4"
            >
                <div class="flex items-start gap-4">
                    <div class="mt-0.5 w-8 h-8 rounded-full border-2 border-outline-variant flex items-center justify-center transition-all shrink-0 hover:bg-pop-coral/10 hover:border-pop-coral group/del" onclick="deleteTask('${task.id}')">
                        <i data-lucide="trash-2" class="w-3.5 h-3.5 text-on-surface-variant group-hover/del:text-pop-coral transition-colors"></i>
                    </div>
                    <div class="flex-1" onclick="toggleTaskDetails('${task.id}')">
                        <div class="flex justify-between items-start">
                            <p class="text-sm font-bold leading-tight uppercase tracking-tight text-primary">
                                ${task.title}
                            </p>
                            <i data-lucide="chevron-down" id="chevron-${task.id}" class="w-4 h-4 text-on-surface-variant transition-transform duration-300"></i>
                        </div>
                        <div class="flex items-center gap-3 mt-3">
                            <span class="text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-widest bg-secondary/10 text-secondary">
                                ${task.type}
                            </span>
                            ${task.deadline ? `<span class="text-[10px] font-bold text-on-surface-variant flex items-center gap-1 uppercase tracking-tighter"><i data-lucide="clock" class="w-3 h-3"></i> ${task.deadline}</span>` : ''}
                        </div>
                    </div>
                </div>
                
                <div id="details-${task.id}" class="hidden mt-6 pt-6 border-t border-outline-variant space-y-5 animate-fade-in">
                    <div class="space-y-3">
                        <p class="text-[9px] font-bold text-on-surface-variant uppercase tracking-[0.2em]">Sub-tasks</p>
                        <div class="space-y-2">
                            ${task.subtasks && task.subtasks.length > 0 ? task.subtasks.map(st => `
                                <div class="flex items-center gap-3">
                                    <div class="w-1.5 h-1.5 rounded-full bg-secondary/40"></div>
                                    <span class="text-[11px] font-medium text-on-surface-variant uppercase tracking-wide">${st}</span>
                                </div>
                            `).join('') : '<p class="text-[10px] text-on-surface-variant italic font-medium">No sub-tasks defined.</p>'}
                        </div>
                    </div>
                    <div class="space-y-2">
                         <p class="text-[9px] font-bold text-on-surface-variant uppercase tracking-[0.2em]">Notes (Click to edit)</p>
                         <textarea 
                            class="w-full bg-transparent text-xs text-on-surface-variant italic-serif leading-relaxed italic border-none focus:ring-0 resize-none p-0 overflow-hidden"
                            oninput="updateTaskNotes('${task.id}', this.value); this.style.height = ''; this.style.height = this.scrollHeight + 'px';"
                            onfocus="this.style.height = ''; this.style.height = this.scrollHeight + 'px';"
                            placeholder="Add your notes here..."
                         >${task.notes || ''}</textarea>
                    </div>
                </div>
            </div>
        `).join('');

        this.initCalendar();
        lucide.createIcons();
    },

    initShop() {
        const grid = document.getElementById('product-grid');
        const products = [
             { id: '1', name: 'Advanced Macroeconomics', category: 'Textbooks', price: 899, description: 'Course: ECON302 • May 2026 Edition', img: 'https://images.unsplash.com/photo-1491841573634-2e93d8b13c1c?q=80&w=600&auto=format&fit=crop' },
             { id: '2', name: 'Premium Varsity Hoodie', category: 'Apparel', price: 3499, description: 'EduPortal Official Merchandise', img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop' },
             { id: '3', name: 'Pro-Sketch Design Kit', category: 'Stationery', price: 1499, description: '12-piece Set with A5 Notebook', img: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=600&auto=format&fit=crop' },
             { id: '4', name: 'Focus Pro Headphones', category: 'Technology', price: 9999, description: 'Active Noise Cancellation', img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format&fit=crop' }
        ];

        grid.innerHTML = products.map(p => `
            <div class="flex flex-col group cursor-pointer animate-fade-in">
                <div class="relative aspect-[3/4] overflow-hidden rounded-[80px] bg-[#E8E4DA] mb-8 transition-transform duration-700 hover:shadow-2xl">
                    <img src="${p.img}" alt="${p.name}" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90 group-hover:opacity-100" crossorigin="anonymous" referrerpolicy="no-referrer">
                    <span class="absolute top-10 right-10 bg-surface/90 backdrop-blur-md text-[#5A5A40] font-bold text-[9px] uppercase tracking-widest px-4 py-1.5 rounded-full shadow-sm">
                        ${p.category}
                    </span>
                </div>
                <div class="px-4 space-y-3">
                    <h3 class="text-2xl font-serif italic text-[#3E4C59] group-hover:text-[#5A5A40] transition-colors">${p.name}</h3>
                    <p class="text-sm text-[#6B665F]/80 italic-serif leading-relaxed mt-2">${p.description}</p>
                    <div class="mt-4 pt-6 border-t border-[#E5E2D9] flex items-center justify-between">
                         <span class="text-3xl font-serif italic text-[#5A5A40]">₹${p.price}</span>
                         <button onclick="router.addToCart('${p.name}')" class="w-12 h-12 flex items-center justify-center bg-[#F9F7F2] rounded-full border border-[#E5E2D9] hover:bg-[#5A5A40] hover:text-on-primary-container transition-all">
                            <i data-lucide="shopping-cart" class="w-5 h-5"></i>
                         </button>
                    </div>
                </div>
            </div>
        `).join('');
        lucide.createIcons();
    },

    addToCart(name) {
        alert(`${name} has been added to your inventory collection.`);
    },

    initQuiz() {
        this.renderQuizList();
    },

    renderQuizList() {
        const container = document.getElementById('quiz-container');
        if (!container) return;

        container.innerHTML = `
            <div class="space-y-12 animate-fade-in stagger-1">
                <div class="text-center space-y-4">
                    <h2 class="text-4xl font-display font-black text-primary tracking-tighter">Academic Assessments</h2>
                    <p class="text-on-surface-variant font-medium">Select a core concept module to evaluate your analytical standing.</p>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    ${this.quizzes.map(quiz => `
                        <div 
                            onclick="router.selectQuiz('${quiz.id}')"
                            class="bg-surface border border-outline-variant p-10 rounded-[50px] hover:shadow-2xl hover:scale-[1.02] transition-all cursor-pointer group relative overflow-hidden"
                        >
                            <div class="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                            <div class="flex justify-between items-start mb-8">
                                <span class="bg-secondary/10 text-secondary text-[9px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-full ring-1 ring-secondary/20">${quiz.category}</span>
                                <i data-lucide="arrow-right" class="w-6 h-6 text-outline group-hover:text-primary transition-all group-hover:translate-x-1"></i>
                            </div>
                            <h3 class="text-3xl font-display font-black text-primary mb-4 leading-tight">${quiz.title}</h3>
                            <p class="text-sm text-on-surface-variant font-medium leading-relaxed opacity-80">${quiz.description}</p>
                            <div class="mt-10 flex items-center gap-3 text-[10px] font-bold text-outline-variant uppercase tracking-widest">
                                <span class="w-2 h-2 rounded-full bg-primary/40"></span>
                                ${quiz.questions.length} Analytical Modules
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        if (window.lucide) window.lucide.createIcons();
    },

    selectQuiz(quizId) {
        this.activeQuiz = this.quizzes.find(q => q.id === quizId);
        this.currentQuizStep = 0;
        this.quizScore = 0;
        this.renderQuizStep();
    },

    renderQuizStep() {
        const container = document.getElementById('quiz-container');
        const quiz = this.activeQuiz;
        if (!quiz) return;

        if (this.currentQuizStep >= quiz.questions.length) {
            this.showQuizResult();
            return;
        }

        const data = quiz.questions[this.currentQuizStep];
        container.innerHTML = `
            <div class="space-y-12 animate-fade-in py-10 max-w-3xl mx-auto">
                <div class="flex items-center gap-6 mb-12">
                    <button onclick="router.initQuiz()" class="w-14 h-14 flex items-center justify-center bg-outline-variant/10 rounded-[20px] hover:bg-primary/10 text-primary transition-all">
                        <i data-lucide="arrow-left" class="w-6 h-6"></i>
                    </button>
                    <div>
                        <h3 class="text-2xl font-display font-black text-primary leading-none uppercase tracking-tight">${quiz.title}</h3>
                        <p class="text-[10px] font-bold text-outline mt-2 uppercase tracking-widest opacity-60">${quiz.category} • Module Alpha</p>
                    </div>
                </div>

                <div class="relative h-2 bg-outline-variant/30 rounded-full overflow-hidden mb-12">
                     <div class="absolute top-0 left-0 h-full bg-primary transition-all duration-700" style="width: ${(this.currentQuizStep / quiz.questions.length) * 100}%"></div>
                </div>

                <div class="flex justify-between items-center mb-10">
                    <span class="text-[11px] font-black uppercase tracking-widest text-primary/60">Step ${this.currentQuizStep + 1} / ${quiz.questions.length}</span>
                    <span class="text-[11px] font-black uppercase tracking-widest text-secondary bg-secondary/10 px-4 py-1.5 rounded-full">Merit: ${this.quizScore}</span>
                </div>

                <div class="space-y-8">
                    <h3 class="text-4xl md:text-5xl font-display font-black text-primary tracking-tight leading-[1.1]">${data.q}</h3>
                </div>

                <div class="grid grid-cols-1 gap-6 pt-6">
                    ${data.a.map((answer, index) => `
                        <button 
                            onclick="router.handleQuizAnswer(${index})"
                            class="w-full text-left p-10 rounded-[40px] border-2 border-outline-variant hover:border-primary hover:bg-primary/5 transition-all text-base group relative overflow-hidden"
                        >
                            <div class="relative z-10 flex items-center">
                                <span class="inline-block w-12 h-12 rounded-2xl bg-outline-variant/40 group-hover:bg-primary group-hover:text-on-primary-container text-center leading-[48px] mr-8 text-[11px] font-black uppercase transition-all">${String.fromCharCode(65 + index)}</span>
                                <span class="font-bold text-primary group-hover:translate-x-2 transition-transform">${answer}</span>
                            </div>
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
        if (window.lucide) window.lucide.createIcons();
    },

    handleQuizAnswer(index) {
        const quiz = this.activeQuiz;
        const data = quiz.questions[this.currentQuizStep];
        if (index === data.correct) {
            this.quizScore += 100;
        }
        this.currentQuizStep++;
        this.renderQuizStep();
    },

    showQuizResult() {
        const container = document.getElementById('quiz-container');
        container.innerHTML = `
            <div class="text-center space-y-16 animate-fade-in py-16 max-w-2xl mx-auto">
                <div class="relative inline-block scale-110">
                    <div class="absolute -inset-10 bg-secondary rounded-[100px] blur-3xl opacity-20 animate-pulse"></div>
                    <div class="relative w-40 h-40 rounded-[60px] bg-secondary/10 flex items-center justify-center text-8xl shadow-inner border border-secondary/20 rotate-12">🎓</div>
                </div>
                <div class="space-y-6">
                    <h2 class="text-6xl font-display font-black text-primary tracking-tighter">Academic Growth Logged</h2>
                    <div class="flex flex-col items-center gap-2">
                        <p class="text-lg text-on-surface-variant font-medium mt-2">Analytical Module: <span class="text-primary font-black uppercase tracking-tight">${this.activeQuiz.title}</span></p>
                        <div class="h-1 w-20 bg-secondary/30 rounded-full mt-4"></div>
                    </div>
                    <p class="text-2xl text-on-surface-variant font-medium pt-4">You have consolidated <span class="text-secondary font-black text-4xl italic">${this.quizScore}</span> academic merit points.</p>
                </div>
                <div class="pt-10 flex flex-col sm:flex-row justify-center gap-8">
                    <button onclick="router.selectQuiz('${this.activeQuiz.id}')" class="bg-primary text-on-primary-container px-14 py-7 rounded-[32px] text-xs font-bold uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-primary/30">Retry Module</button>
                    <button onclick="router.initQuiz()" class="border-2 border-outline-variant text-primary px-14 py-7 rounded-[32px] text-xs font-bold uppercase tracking-[0.2em] hover:bg-outline-variant/10 transition-all">Select New Module</button>
                </div>
            </div>
        `;
    },

    initCalendar() {
        const grid = document.getElementById('calendar-grid');
        if (!grid) return;

        grid.innerHTML = Array.from({length: 31}).map((_, i) => {
            const day = i + 1;
            const hasDeadline = [12, 15, 22].includes(day);
            return `
                <div class="aspect-square p-4 flex flex-col items-start justify-between text-sm font-bold text-primary relative overflow-hidden group hover:bg-primary/5 transition-colors cursor-pointer bg-white">
                    <span>${day}</span>
                    ${hasDeadline ? `
                        <div class="w-1.5 h-1.5 bg-secondary rounded-full shadow-[0_0_8px_rgba(194,123,88,0.5)]"></div>
                        <div class="absolute inset-0 bg-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    ` : ''}
                </div>
            `;
        }).join('');
    }
};

function updateTaskNotes(taskId, newValue) {
    const task = router.tasks.find(t => t.id === taskId);
    if (task) {
        task.notes = newValue;
        localStorage.setItem('student-tasks', JSON.stringify(router.tasks));
    }
}

function addTask() {
    const input = document.getElementById('new-task-input');
    if (!input.value.trim()) return;

    const newTask = {
        id: Date.now().toString(),
        title: input.value,
        type: 'Personal Goal',
        deadline: 'Today',
        notes: '',
        subtasks: []
    };

    router.tasks.unshift(newTask);
    localStorage.setItem('student-tasks', JSON.stringify(router.tasks));
    router.initTasks();
    input.value = '';
}

function deleteTask(taskId) {
    router.tasks = router.tasks.filter(t => t.id !== taskId);
    localStorage.setItem('student-tasks', JSON.stringify(router.tasks));
    router.initTasks();
}

function toggleTaskDetails(taskId) {
    const details = document.getElementById(`details-${taskId}`);
    const chevron = document.getElementById(`chevron-${taskId}`);
    const taskContainer = document.getElementById(`task-${taskId}`);
    
    if (details.classList.contains('hidden')) {
        details.classList.remove('hidden');
        chevron.style.transform = 'rotate(180deg)';
        taskContainer.classList.add('shadow-xl', 'scale-[1.02]', 'border-[#5A5A40]/40');
    } else {
        details.classList.add('hidden');
        chevron.style.transform = 'rotate(0deg)';
        taskContainer.classList.remove('shadow-xl', 'scale-[1.02]', 'border-[#5A5A40]/40');
    }
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
}

// Initial Load
document.addEventListener('DOMContentLoaded', () => {
    router.init();
});
