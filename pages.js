const Pages = {
    dashboard: `
        <div class="animate-fade-in space-y-16">
            <section class="relative overflow-hidden min-h-[85vh] flex items-center rounded-[60px]">
                <div class="absolute inset-0 z-0">
                    <div class="absolute inset-0 bg-gradient-to-br from-background via-surface to-outline-variant/30"></div>
                    <div class="absolute -top-[100px] -right-[80px] w-[500px] h-[500px] bg-secondary/10 blur-[60px] rounded-full animate-blob-1"></div>
                    <div class="absolute -bottom-[80px] left-[20%] w-[400px] h-[400px] bg-outline-variant/30 blur-[60px] rounded-full animate-blob-2"></div>
                </div>

                <div class="relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-8 md:px-20">
                    <div class="space-y-10 stagger-1">
                        <div class="inline-flex items-center gap-3 px-4 py-1.5 rounded-full glass-dark text-secondary text-[11px] font-bold uppercase tracking-[0.1em] border border-secondary/20">
                            <span class="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                            Welcome back, Samyan 👋
                        </div>
                        <h1 class="text-6xl md:text-8xl font-display font-black text-on-surface leading-[0.95] tracking-tighter">
                            Your Campus.<br>
                            <span class="font-serif italic text-secondary">All in one</span><br>
                            Place.
                        </h1>
                        <p class="text-xl text-on-surface-variant max-w-lg leading-relaxed font-medium">
                            Manage assignments, track grades, showcase your work, and stay on top of campus life — all from one beautiful sanctuary built for you.
                        </p>
                        <div class="flex flex-wrap gap-6">
                            <button onclick="router.navigate('tasks')" class="bg-primary text-on-primary-container px-10 py-5 rounded-2xl text-sm font-bold shadow-2xl shadow-primary/20 hover:bg-primary-container hover:-translate-y-1 transition-all active:scale-95">Open Tasks →</button>
                            <button onclick="router.navigate('archive')" class="border-2 border-outline text-primary px-10 py-5 rounded-2xl text-sm font-bold hover:bg-outline-variant transition-all">My Portfolio</button>
                        </div>
                        <div class="flex flex-wrap gap-10 pt-4">
                            <div class="flex items-center gap-4">
                                <div class="text-3xl">📚</div>
                                <div class="flex flex-col">
                                    <span class="font-display font-extrabold text-2xl text-primary leading-none">6</span>
                                    <span class="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mt-1">Courses</span>
                                </div>
                            </div>
                            <div class="flex items-center gap-4">
                                <div class="text-3xl">✅</div>
                                <div class="flex flex-col">
                                    <span class="font-display font-extrabold text-2xl text-primary leading-none">84%</span>
                                    <span class="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mt-1">Tasks Done</span>
                                </div>
                            </div>
                            <div class="flex items-center gap-4">
                                <div class="text-3xl">⭐</div>
                                <div class="flex flex-col">
                                    <span class="font-display font-extrabold text-2xl text-primary leading-none">3.8</span>
                                    <span class="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mt-1">Current GPA</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="hidden lg:flex justify-center items-center relative stagger-2">
                        <div class="absolute top-5 -right-10 glass p-5 rounded-3xl shadow-xl flex items-center gap-4 animate-float z-20">
                            <div class="text-2xl">🏆</div>
                            <div>
                                <p class="text-xs font-bold">Dean's List!</p>
                                <p class="text-[10px] text-on-surface-variant font-medium">Spring 2026</p>
                            </div>
                        </div>
                        <div class="absolute bottom-20 -left-10 glass p-5 rounded-3xl shadow-xl flex items-center gap-4 animate-float z-20" style="animation-delay: -2s;">
                            <div class="text-2xl">📅</div>
                            <div>
                                <p class="text-xs font-bold">Next: CS302</p>
                                <p class="text-[10px] text-on-surface-variant font-medium">Today 2:00 PM</p>
                            </div>
                        </div>
                        <div class="w-[300px] h-[580px] bg-surface rounded-[50px] border-[10px] border-on-surface shadow-[0_40px_80px_rgba(0,0,0,0.15)] overflow-hidden scale-110 relative">
                            <div class="absolute top-0 inset-x-0 h-8 bg-on-surface flex justify-center">
                                <div class="w-24 h-5 bg-on-surface rounded-b-2xl"></div>
                            </div>
                            <div class="p-6 pt-10 space-y-6">
                                <div class="flex justify-between items-center">
                                    <p class="text-xs font-bold">Samyan's Pulse</p>
                                    <div class="w-8 h-8 rounded-full overflow-hidden border">
                                        <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=256&h=256&auto=format&fit=crop" class="w-full h-full object-cover">
                                    </div>
                                </div>
                                <div class="bg-primary p-6 rounded-3xl text-on-primary-container space-y-2">
                                    <p class="text-[9px] uppercase tracking-widest opacity-80 font-bold">Current GPA</p>
                                    <p class="text-4xl font-display font-black leading-none">3.8</p>
                                    <p class="text-[9px] font-bold opacity-90">↑ +0.2 this semester</p>
                                </div>
                                <div class="grid grid-cols-2 gap-3">
                                    <div class="bg-outline-variant p-4 rounded-2xl space-y-1">
                                        <div class="text-lg">📝</div>
                                        <p class="text-base font-bold text-primary">5</p>
                                        <p class="text-[8px] font-bold uppercase text-on-surface-variant">Tasks Due</p>
                                    </div>
                                    <div class="bg-outline-variant p-4 rounded-2xl space-y-1">
                                        <div class="text-lg">📖</div>
                                        <p class="text-base font-bold text-primary">6</p>
                                        <p class="text-[8px] font-bold uppercase text-on-surface-variant">Courses</p>
                                    </div>
                                </div>
                                <div class="space-y-3">
                                    <p class="text-[9px] font-bold uppercase tracking-widest text-on-surface-variant">Today's Bloom</p>
                                    <div class="bg-outline-variant p-3 rounded-xl flex justify-between items-center">
                                        <div class="flex items-center gap-2">
                                            <div class="w-2 h-2 rounded-full bg-pop-coral"></div>
                                            <span class="text-[10px] font-bold">Algorithm Thesis</span>
                                        </div>
                                        <span class="text-[8px] font-bold text-on-surface-variant">5 PM</span>
                                    </div>
                                    <div class="bg-outline-variant p-3 rounded-xl flex justify-between items-center">
                                        <div class="flex items-center gap-2">
                                            <div class="w-2 h-2 rounded-full bg-pop-green"></div>
                                            <span class="text-[10px] font-bold">Lab Report ✓</span>
                                        </div>
                                        <span class="text-[8px] font-bold text-pop-green">DONE</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 stagger-2">
                <div class="bg-primary p-8 rounded-[40px] text-on-primary-container space-y-4 shadow-2xl relative overflow-hidden group">
                    <div class="absolute -top-10 -right-10 w-32 h-32 bg-surface/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700"></div>
                    <p class="text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">Current GPA</p>
                    <p class="text-6xl font-display font-black leading-none">3.8</p>
                    <p class="text-xs font-medium opacity-80 italic-serif">↑ Higher than 92% of peers</p>
                </div>

                <div class="bg-surface p-8 rounded-[40px] border border-outline-variant space-y-4 shadow-sm group">
                    <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">Attendance</p>
                    <p class="text-6xl font-display font-black text-primary leading-none">91%</p>
                    <p class="text-xs font-medium text-on-surface-variant italic-serif">42 of 46 classes attended</p>
                </div>

                <div class="bg-secondary p-8 rounded-[40px] text-on-primary-container space-y-4 shadow-2xl group relative overflow-hidden">
                    <div class="absolute -bottom-10 -left-10 w-32 h-32 bg-surface/10 rounded-full blur-2xl"></div>
                    <p class="text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">Credits Earned</p>
                    <p class="text-6xl font-display font-black leading-none">78</p>
                    <p class="text-xs font-medium opacity-80 italic-serif">of 120 required</p>
                </div>

                <div class="bg-tertiary p-8 rounded-[40px] text-on-primary-container space-y-4 shadow-2xl group relative overflow-hidden">
                    <p class="text-[10px] font-bold uppercase tracking-[0.2em] opacity-60 relative z-10">Study Streak</p>
                    <p class="text-6xl font-display font-black leading-none relative z-10">14</p>
                    <p class="text-xs font-medium opacity-80 italic-serif relative z-10">Days of deep work</p>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div class="lg:col-span-8 space-y-10 reveal">
                    <div class="flex items-center justify-between">
                        <h2 class="text-4xl font-display font-black text-primary tracking-tighter">Current Growth</h2>
                        <button class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant hover:text-primary">View All Courses</button>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        <div class="glass p-8 rounded-[40px] space-y-6 group">
                            <div class="w-16 h-16 bg-[#E8E4DA] rounded-3xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">💻</div>
                            <div>
                                <h3 class="text-xl font-bold">Algorithms</h3>
                                <p class="text-xs text-on-surface-variant font-medium mt-1">CS301 • Prof. Roy</p>
                            </div>
                            <div class="space-y-2">
                                <div class="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                                    <span>Progress</span>
                                    <span>88%</span>
                                </div>
                                <div class="w-full bg-outline-variant h-1 rounded-full overflow-hidden">
                                    <div class="bg-primary h-full w-[88%]"></div>
                                </div>
                            </div>
                        </div>
                        <div class="glass p-8 rounded-[40px] space-y-6 group">
                            <div class="w-16 h-16 bg-pop-green/10 rounded-3xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">🔬</div>
                            <div>
                                <h3 class="text-xl font-bold">Cell Biology</h3>
                                <p class="text-xs text-on-surface-variant font-medium mt-1">BIO201 • Dr. Sharma</p>
                            </div>
                            <div class="space-y-2">
                                <div class="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                                    <span>Progress</span>
                                    <span>91%</span>
                                </div>
                                <div class="w-full bg-outline-variant h-1 rounded-full overflow-hidden">
                                    <div class="bg-pop-green h-full w-[91%]"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="lg:col-span-4 space-y-10 reveal">
                    <h2 class="text-4xl font-display font-black text-primary tracking-tighter">Urgent</h2>
                    <div class="space-y-6">
                        <div class="bg-surface p-6 rounded-[32px] border border-outline-variant flex items-center gap-6 group cursor-pointer hover:shadow-lg transition-all">
                            <div class="w-12 h-12 bg-pop-yellow/10 text-pop-yellow rounded-2xl flex flex-col items-center justify-center group-hover:bg-pop-yellow group-hover:text-on-primary-container transition-all">
                                <span class="text-[9px] font-bold">MAY</span>
                                <span class="text-lg font-black">18</span>
                            </div>
                            <div class="flex-1">
                                <p class="text-sm font-bold text-on-surface truncate">Algorithm Thesis</p>
                                <p class="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mt-1">High Priority</p>
                            </div>
                        </div>
                        <div class="bg-surface p-6 rounded-[32px] border border-outline-variant flex items-center gap-6 group cursor-pointer hover:shadow-lg transition-all">
                            <div class="w-12 h-12 bg-on-surface-variant/10 text-on-surface-variant rounded-2xl flex flex-col items-center justify-center group-hover:bg-primary group-hover:text-on-primary-container transition-all">
                                <span class="text-[9px] font-bold">MAY</span>
                                <span class="text-lg font-black">20</span>
                            </div>
                            <div class="flex-1">
                                <p class="text-sm font-bold text-on-surface truncate">Problem Set 8</p>
                                <p class="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mt-1">Regular</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `,
    archive: `
        <div class="animate-fade-in space-y-20">
            <!-- Portfolio Hero -->
            <section class="relative min-h-[70vh] flex flex-col justify-center items-center text-center px-6 overflow-hidden rounded-[60px] bg-on-surface text-surface">
                <div class="absolute inset-0 opacity-20">
                    <div class="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                </div>
                <div class="relative z-10 space-y-8 max-w-4xl stagger-1">
                    <div class="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-surface/10 border border-surface/20 text-secondary text-[11px] font-bold uppercase tracking-[0.2em] shadow-xl">
                        Official Academic Record • 2026
                    </div>
                    <h1 class="text-7xl md:text-9xl font-display font-black tracking-tighter leading-[0.8] mb-4">
                        Samyan's <br><span class="font-serif italic text-secondary">Creative Archive</span>
                    </h1>
                    <p class="text-xl text-on-surface font-medium leading-relaxed max-w-2xl mx-auto opacity-85">
                        A curated collection of digital experiences, algorithmic researches, and campus contributions during the first year of Bachelor of Computer Science.
                    </p>
                    <div class="pt-6 flex flex-wrap justify-center gap-6">
                        <button onclick="router.navigate('shop')" class="bg-secondary text-on-primary-container px-10 py-5 rounded-2xl text-[11px] font-bold uppercase tracking-widest hover:scale-105 hover:bg-[#D48963] active:scale-95 transition-all shadow-2xl">
                            Digital Inventory
                        </button>
                        <button class="glass text-on-surface px-10 py-5 rounded-2xl text-[11px] font-bold uppercase tracking-widest border border-surface/30 hover:bg-surface/10 transition-all">
                            Export Dossier
                        </button>
                    </div>
                </div>
                <!-- Animated background element -->
                <div class="absolute -bottom-40 w-full h-80 bg-gradient-to-t from-primary to-transparent opacity-30 blur-[120px]"></div>
            </section>

            <!-- Student Identity Profile -->
            <section class="reveal">
                <div class="bg-surface rounded-[60px] p-10 md:p-16 border border-outline-variant shadow-2xl relative overflow-hidden">
                    <div class="absolute top-0 right-0 w-1/3 h-full bg-background -skew-x-12 translate-x-1/2 md:block hidden"></div>
                    
                    <div class="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
                        <div class="md:col-span-4 lg:col-span-3 space-y-6">
                            <div class="relative group">
                                <div class="absolute -inset-2 bg-gradient-to-br from-secondary to-primary rounded-[50px] blur-xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                                <div class="relative aspect-square rounded-[40px] overflow-hidden border-[8px] border-surface shadow-2xl">
                                    <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=800&auto=format&fit=crop" class="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 hover:scale-105" alt="Samyan Garg Profile">
                                </div>
                            </div>
                            <div class="text-center md:text-left">
                                <h2 class="text-3xl font-display font-black text-primary">Samyan Garg</h2>
                                <p class="text-sm font-bold text-secondary uppercase tracking-widest mt-1">Student #2026-CS-0042</p>
                            </div>
                        </div>

                        <div class="md:col-span-8 lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                            <div class="space-y-2">
                                <p class="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em]">Academic Status</p>
                                <div class="flex items-center gap-3">
                                    <span class="w-2 h-2 rounded-full bg-pop-green animate-pulse"></span>
                                    <p class="text-lg font-bold text-primary">First Year • Active</p>
                                </div>
                            </div>
                            <div class="space-y-2">
                                <p class="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em]">Primary Major</p>
                                <p class="text-lg font-bold text-primary italic-serif">Bachelor of Computer Science</p>
                            </div>
                            <div class="space-y-2">
                                <p class="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em]">Department</p>
                                <p class="text-lg font-bold text-primary">Faculty of Engineering</p>
                            </div>
                            <div class="space-y-2">
                                <p class="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em]">Campus Roots</p>
                                <p class="text-lg font-bold text-primary">Academic Excellence University</p>
                            </div>
                            <div class="space-y-2">
                                <p class="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em]">Expected Graduation</p>
                                <p class="text-lg font-bold text-primary">Spring 2029</p>
                            </div>
                            <div class="space-y-2">
                                <p class="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em]">Honor Society</p>
                                <p class="text-lg font-bold text-secondary italic">Dean's List Delegate</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Projects Grid -->
            <section class="space-y-12">
                <div class="flex items-end justify-between reveal">
                    <div class="space-y-2">
                        <h2 class="text-4xl font-display font-black text-primary tracking-tighter">Academic Artifacts</h2>
                        <p class="text-primary/70 font-medium italic-serif">Selected works from the first year journey.</p>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    <!-- Project 1 -->
                    <div class="group cursor-pointer stagger-2">
                        <div class="relative aspect-[4/5] rounded-[48px] overflow-hidden bg-outline-variant mb-6 shadow-xl transition-transform duration-700 group-hover:-translate-y-2">
                            <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110">
                        </div>
                        <div class="space-y-2 px-4">
                            <div class="flex justify-between items-start">
                                <h3 class="text-2xl font-bold group-hover:text-primary transition-colors">Neural Sync App</h3>
                                <span class="text-[10px] font-black text-secondary uppercase tracking-widest mt-1">2026</span>
                            </div>
                            <p class="text-on-surface-variant text-sm font-medium">A decentralized collaboration tool for student researchers.</p>
                        </div>
                    </div>

                    <!-- Project 2 -->
                    <div class="group cursor-pointer stagger-2" style="animation-delay: 0.1s;">
                        <div class="relative aspect-[4/5] rounded-[48px] overflow-hidden bg-outline-variant mb-6 shadow-xl transition-transform duration-700 group-hover:-translate-y-2">
                            <img src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=800&auto=format&fit=crop" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110">
                        </div>
                        <div class="space-y-2 px-4">
                            <div class="flex justify-between items-start">
                                <h3 class="text-2xl font-bold group-hover:text-primary transition-colors">Ghost Algorithm</h3>
                                <span class="text-[10px] font-black text-secondary uppercase tracking-widest mt-1">2026</span>
                            </div>
                            <p class="text-on-surface-variant text-sm font-medium">Advanced pattern recognition in high-frequency data streams.</p>
                        </div>
                    </div>

                    <!-- Project 3 -->
                    <div class="group cursor-pointer stagger-2" style="animation-delay: 0.2s;">
                        <div class="relative aspect-[4/5] rounded-[48px] overflow-hidden bg-outline-variant mb-6 shadow-xl transition-transform duration-700 group-hover:-translate-y-2">
                            <img src="https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=800&auto=format&fit=crop" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110">
                        </div>
                        <div class="space-y-2 px-4">
                            <div class="flex justify-between items-start">
                                <h3 class="text-2xl font-bold group-hover:text-primary transition-colors">Campus Oasis</h3>
                                <span class="text-[10px] font-black text-secondary uppercase tracking-widest mt-1">2026</span>
                            </div>
                            <p class="text-on-surface-variant text-sm font-medium">Architectural visualization for a sustainable student hub.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    `,
    tasks: `
        <div class="animate-fade-in space-y-10">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <section class="lg:col-span-4 space-y-8">
                    <div class="bg-surface rounded-[40px] p-8 shadow-sm border border-outline-variant relative overflow-hidden">
                        <div class="flex justify-between items-center mb-8 relative z-10">
                            <h2 class="text-2xl font-display font-black text-primary tracking-tighter">Academic Goals</h2>
                        </div>
                        <div class="space-y-4 relative z-10" id="task-list">
                            <!-- Tasks injected here -->
                        </div>
                    </div>
                </section>
                <section class="lg:col-span-8 space-y-8">
                    <div class="bg-surface border border-outline-variant rounded-[40px] p-8 shadow-sm relative overflow-hidden">
                        <div class="relative z-10">
                            <div class="flex flex-col sm:flex-row sm:items-center justify-between mb-10 gap-6">
                                <div>
                                    <h2 class="text-3xl font-display font-black text-primary tracking-tighter">Campus Calendar</h2>
                                    <p class="text-on-surface-variant text-[10px] font-bold uppercase tracking-[0.2em] mt-1">First Year • May 2026</p>
                                </div>
                            </div>
                            <div class="grid grid-cols-7 border border-outline-variant rounded-3xl overflow-hidden bg-outline-variant/30 gap-[1px]">
                                <!-- Calendar grid injected here -->
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    `,
    quiz: `
        <div class="animate-fade-in space-y-12">
            <section class="max-w-3xl mx-auto space-y-8 text-center pt-10">
                <div class="inline-flex items-center gap-3 px-4 py-1.5 rounded-full glass text-secondary text-[10px] font-bold uppercase tracking-[0.3em]">
                    Knowledge Check
                </div>
                <h1 class="text-6xl md:text-8xl font-display font-black text-primary tracking-tighter leading-none">The <br><span class="font-serif italic text-secondary">Academic Quiz</span></h1>
                <p class="text-xl text-on-surface-variant font-medium">Test your retention of this season's core concepts across your curriculum.</p>
            </section>

            <div id="quiz-container" class="max-w-2xl mx-auto bg-surface p-10 md:p-16 rounded-[60px] border border-outline-variant shadow-2xl space-y-10">
                <div class="text-center py-20">
                    <button onclick="router.startQuiz()" class="bg-primary text-on-primary-container px-12 py-6 rounded-[32px] text-sm font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-2xl">
                        Start Assessment
                    </button>
                </div>
            </div>
        </div>
    `,
    shop: `
        <div class="animate-fade-in space-y-12 relative overflow-hidden">
            <div class="absolute top-0 right-0 w-full h-96 bg-mesh opacity-30 -scale-x-100"></div>
            
            <div class="relative h-[320px] md:h-[420px] rounded-[60px] overflow-hidden shadow-2xl group z-10">
                <img src="https://images.unsplash.com/photo-1491841573634-2e93d8b13c1c?q=80&w=1200&auto=format&fit=crop" class="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Campus Bookstore" crossorigin="anonymous" referrerpolicy="no-referrer">
                <div class="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/60 to-transparent"></div>
                <div class="absolute top-10 right-10 w-24 h-24 glass rounded-full animate-float opacity-20"></div>
                
                <div class="relative z-10 h-full flex flex-col justify-center px-8 md:px-16 max-w-2xl space-y-6">
                    <div class="inline-flex items-center gap-3 px-4 py-1.5 rounded-full glass-dark text-on-primary-container text-[10px] font-bold uppercase tracking-[0.2em] border border-surface/20">
                        Seasonal Collection Available
                    </div>
                    <h1 class="text-6xl md:text-8xl font-serif italic text-on-primary-container leading-[0.9] tracking-tight">Gear Up for<br>Success.</h1>
                    <p class="text-xl text-on-primary-container/90 font-medium italic-serif leading-relaxed">From premium stationery to official university apparel, find everything you need to excel.</p>
                </div>
            </div>
            <div id="product-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
                <!-- Products injected here -->
            </div>
        </div>
    `,
    standing: `
        <div class="animate-fade-in space-y-24 relative overflow-hidden">
            <div class="absolute -top-20 -left-20 w-[600px] h-[600px] bg-[#5A5A40]/10 blur-[180px] rounded-full animate-blob-1"></div>
            <div class="absolute top-1/2 -right-20 w-[400px] h-[400px] bg-[#C27B58]/10 blur-[150px] rounded-full animate-blob-2"></div>
            
            <section class="space-y-8 relative z-10 text-center max-w-4xl mx-auto stagger-1 pt-10">
                <div class="inline-flex items-center gap-3 px-6 py-2 rounded-full glass-dark text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-4">
                    <i data-lucide="brain-circuit" class="w-4 h-4"></i>
                    Cognitive Evaluation • Semester I
                </div>
                <h1 class="text-7xl md:text-9xl font-serif italic text-tertiary leading-tight text-center tracking-tighter">Knowledge <br><span class="text-secondary">Merit System</span></h1>
                <p class="text-on-surface-variant text-xl italic-serif max-w-2xl mx-auto leading-relaxed">
                    Evaluate your mastery across core Computer Science domains. Each module designed to test deep conceptual understanding.
                </p>
            </section>

            <!-- Quiz Selection Section -->
            <section id="quiz-container" class="relative z-10">
                <!-- Quizzes will be injected here by app.js -->
                <div class="flex flex-col items-center justify-center py-20 text-outline">
                    <div class="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                    <p class="mt-4 text-[10px] font-bold uppercase tracking-widest">Initialising Assessment Modules...</p>
                </div>
            </section>
                
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 reveal">
                <div class="lg:col-span-8 bg-surface p-10 rounded-[60px] shadow-sm border border-outline-variant flex flex-col sm:flex-row gap-12 items-center group">
                    <div class="relative w-48 h-48 flex items-center justify-center shrink-0">
                         <svg class="w-full h-full -rotate-90 drop-shadow-sm transition-transform duration-700 group-hover:scale-105">
                             <circle cx="96" cy="96" r="82" fill="none" stroke="currentColor" class="text-outline-variant" stroke-width="8" />
                             <circle cx="96" cy="96" r="82" fill="none" stroke="currentColor" class="text-primary" stroke-width="8" stroke-dasharray="515" stroke-dashoffset="77" stroke-linecap="round" />
                         </svg>
                         <div class="absolute flex flex-col items-center">
                             <span class="text-5xl font-serif italic text-primary">85%</span>
                             <span class="text-[9px] font-bold text-outline uppercase tracking-[0.3em] mt-1">Average Mastery</span>
                         </div>
                    </div>
                    <div class="flex-1 space-y-6">
                        <div>
                            <h3 class="text-3xl font-display font-black text-primary tracking-tight">Performance Summary</h3>
                            <p class="text-on-surface-variant text-[11px] font-bold uppercase tracking-widest mt-2">Analysis: 5 Active Concept Domains</p>
                        </div>
                        <div class="grid grid-cols-2 gap-6">
                            <div class="bg-background/50 rounded-[32px] p-8 border border-outline-variant/30 text-on-surface hover:bg-surface transition-colors">
                                <span class="text-[9px] font-bold text-outline uppercase tracking-widest mb-2 block">Standing</span>
                                <span class="text-2xl font-serif italic text-primary">Top 5%</span>
                            </div>
                            <div class="bg-background/50 rounded-[32px] p-8 border border-outline-variant/30 text-on-surface hover:bg-surface transition-colors">
                                <span class="text-[9px] font-bold text-outline uppercase tracking-widest mb-2 block">Analytical Speed</span>
                                <span class="text-2xl font-serif italic text-primary">High</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="lg:col-span-4 bg-outline-variant/40 p-10 rounded-[60px] shadow-inner space-y-10 border border-outline-variant/20">
                    <h3 class="text-2xl font-display font-black text-primary uppercase tracking-tighter">Merit Table</h3>
                    <div class="space-y-8">
                         <div class="flex items-center justify-between group">
                             <div class="flex items-center gap-5">
                                 <div class="w-14 h-14 rounded-full overflow-hidden border-2 border-surface cursor-pointer hover:border-primary transition-all">
                                     <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=256&h=256&auto=format&fit=crop" class="w-full h-full object-cover">
                                 </div>
                                 <div>
                                     <p class="text-sm font-bold text-on-surface">Ketan Verma</p>
                                     <p class="text-[9px] font-bold text-outline uppercase tracking-widest">S.E. Rank 01</p>
                                 </div>
                             </div>
                             <span class="text-sm font-black text-primary">2,450</span>
                         </div>
                         <div class="flex items-center justify-between group">
                             <div class="flex items-center gap-5">
                                 <div class="w-14 h-14 rounded-full overflow-hidden border-2 border-primary cursor-pointer transition-all shadow-xl shadow-primary/20">
                                     <img src="https://images.unsplash.com/photo-1544168190-79c17527004f?q=80&w=256&h=256&auto=format&fit=crop" class="w-full h-full object-cover">
                                 </div>
                                 <div>
                                     <p class="text-sm font-bold text-on-surface">Samyan Garg</p>
                                     <p class="text-[9px] font-bold text-primary uppercase tracking-widest">C.S. Rank 02</p>
                                 </div>
                             </div>
                             <span class="text-sm font-black text-secondary">2,380</span>
                         </div>
                         <div class="flex items-center justify-between group opacity-60">
                             <div class="flex items-center gap-5">
                                 <div class="w-14 h-14 rounded-full overflow-hidden border-2 border-surface cursor-pointer hover:border-primary transition-all">
                                     <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&h=256&auto=format&fit=crop" class="w-full h-full object-cover">
                                 </div>
                                 <div>
                                     <p class="text-sm font-bold text-on-surface">Anahita</p>
                                     <p class="text-[9px] font-bold text-outline uppercase tracking-widest">D.S. Rank 03</p>
                                 </div>
                             </div>
                             <span class="text-sm font-black text-on-surface-variant">2,180</span>
                         </div>
                    </div>
                </div>
            </div>
        </div>
    `,
    terminal: `
        <div class="max-w-5xl mx-auto animate-fade-in space-y-12">
            <div class="space-y-6 text-center">
                <h1 class="text-6xl font-display font-black text-primary tracking-tighter">Academic <span class="text-tertiary">Shell v1.0</span></h1>
                <p class="text-on-surface-variant font-medium max-w-xl mx-auto">Access the core system protocols and academic databases through the low-level interface.</p>
            </div>

            <div class="bg-[#1A1A14] rounded-[40px] p-2 border-4 border-[#2A2A20] shadow-2xl relative group">
                <div class="absolute top-8 left-8 flex gap-2">
                    <div class="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
                    <div class="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
                    <div class="w-3 h-3 rounded-full bg-[#27C93F]"></div>
                </div>
                
                <div id="terminal-output" class="h-[600px] overflow-y-auto p-12 pt-16 font-mono text-sm space-y-4 text-[#A5A196] scrollbar-hide">
                    <div class="text-[#D48963] font-bold">EDUCATIONAL OS [Version 1.0.42]</div>
                    <div class="text-primary/60">(c) 2026 EduPortal Corporation. All rights reserved.</div>
                    <br>
                    <div class="flex gap-3">
                        <span class="text-secondary font-black">samyan@eduportal</span>
                        <span class="text-primary">:</span>
                        <span class="text-tertiary">~</span>
                        <span class="text-primary">$</span>
                        <span class="text-on-primary-container animate-pulse">_</span>
                    </div>
                </div>

                <div class="p-6 border-t border-[#2A2A20] bg-[#141410] flex items-center gap-4 rounded-b-[36px]">
                    <span class="text-secondary font-bold text-xs shrink-0">➜</span>
                    <input 
                        id="terminal-input" 
                        type="text" 
                        class="bg-transparent border-none outline-none w-full font-mono text-sm text-[#F9F7F2] placeholder:opacity-20"
                        placeholder="Type a command... (help, tasks, status, clear)"
                    >
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="bg-surface/50 border border-outline-variant p-6 rounded-3xl space-y-2">
                    <p class="text-[9px] font-black uppercase text-outline tracking-widest">Latency</p>
                    <p class="text-xl font-display font-bold text-primary">14ms</p>
                </div>
                <div class="bg-surface/50 border border-outline-variant p-6 rounded-3xl space-y-2">
                    <p class="text-[9px] font-black uppercase text-outline tracking-widest">Environment</p>
                    <p class="text-xl font-display font-bold text-secondary">Electron Isolated</p>
                </div>
                <div class="bg-surface/50 border border-outline-variant p-6 rounded-3xl space-y-2">
                    <p class="text-[9px] font-black uppercase text-outline tracking-widest">Protocol</p>
                    <p class="text-xl font-display font-bold text-tertiary">SSH-RSA 4096</p>
                </div>
            </div>
        </div>
    `,
    about: `
        <div class="animate-fade-in space-y-24">
            <!-- Hero with a Narrative -->
            <section class="max-w-4xl mx-auto space-y-12 text-center pt-20">
                <div class="inline-flex items-center gap-3 px-4 py-1.5 rounded-full glass text-secondary text-[10px] font-bold uppercase tracking-[0.3em] mb-4">
                    The Human Behind The Code
                </div>
                <h1 class="text-7xl md:text-9xl font-display font-black tracking-tighter leading-[0.85] text-primary">
                    Designing <br>
                    <span class="font-serif italic text-secondary">Futures,</span><br>
                    Bit by Bit.
                </h1>
                <p class="text-2xl text-on-surface-variant leading-relaxed font-medium">
                    I believe that code is more than logic — it's a medium for human connection. I build systems that don't just solve problems, but tell stories.
                </p>
                <div class="flex justify-center gap-6 pt-6 text-primary">
                    <div class="w-16 h-16 rounded-full border border-outline flex items-center justify-center animate-bounce">↓</div>
                </div>
            </section>

            <!-- Manifesto -->
            <section class="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                <div class="relative rounded-[60px] overflow-hidden aspect-square shadow-2xl">
                    <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop" class="w-full h-full object-cover">
                    <div class="absolute inset-0 bg-primary/20 mix-blend-overlay"></div>
                </div>
                <div class="space-y-12">
                    <div class="space-y-4">
                        <h2 class="text-5xl font-display font-black text-primary tracking-tight">The Manifesto.</h2>
                        <div class="h-1 w-20 bg-secondary rounded-full"></div>
                    </div>
                    
                    <div class="space-y-10 group">
                        <div class="space-y-4">
                            <span class="text-5xl font-serif italic text-secondary opacity-30">01</span>
                            <h3 class="text-2xl font-bold text-primary">Simplicity is Radical</h3>
                            <p class="text-lg text-on-surface-variant leading-relaxed">In a world of noise, intentional simplicity is the greatest gift we can give a user. I strip away the ego to let the purpose shine.</p>
                        </div>
                        <div class="space-y-4">
                            <span class="text-5xl font-serif italic text-secondary opacity-30">02</span>
                            <h3 class="text-2xl font-bold text-primary">Empathy Driven Engineering</h3>
                            <p class="text-lg text-on-surface-variant leading-relaxed">I don't just write functions; I consider the person on the other side of the screen. Accessibility isn't a feature, it's a standard.</p>
                        </div>
                        <div class="space-y-4">
                            <span class="text-5xl font-serif italic text-secondary opacity-30">03</span>
                            <h3 class="text-2xl font-bold text-primary">Agile Evolution</h3>
                            <p class="text-lg text-on-surface-variant leading-relaxed">Growth is perpetual. I embrace the "beta" mindset, always iterating, always learning, always evolving my craft.</p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Final CTA -->
            <section class="bg-primary p-20 rounded-[80px] text-center space-y-10 text-on-primary-container relative overflow-hidden group">
                <div class="absolute -top-20 -left-20 w-[600px] h-[600px] bg-surface/5 blur-[100px] rounded-full group-hover:scale-110 transition-transform duration-1000"></div>
                <div class="relative z-10 space-y-8">
                    <h2 class="text-6xl font-display font-black tracking-tighter text-on-primary-container">Ready to ignite a project?</h2>
                    <p class="text-xl text-on-primary-container/60 max-w-xl mx-auto font-medium">Whether it's a revolutionary idea or a subtle refinement, I'm here to bring it to life with precision and soul.</p>
                    <button onclick="router.navigate('contact')" class="bg-surface text-primary px-12 py-6 rounded-[32px] text-sm font-bold uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-all shadow-2xl">Start a Conversation</button>
                </div>
            </section>
        </div>
    `,
    contact: `
        <div class="animate-fade-in space-y-16 max-w-5xl mx-auto relative">
            <div class="absolute -top-10 left-1/2 -translate-x-1/2 w-80 h-80 bg-secondary/10 blur-3xl rounded-full"></div>
            
            <div class="text-center space-y-6 relative z-10">
                <div class="inline-flex items-center gap-3 px-4 py-1.5 rounded-full glass-dark text-secondary text-[10px] font-bold uppercase tracking-[0.2em]">
                    Open Channels
                </div>
                <h1 class="text-6xl md:text-8xl font-serif italic text-tertiary leading-tight">Inquiry & Connection.</h1>
                <p class="text-on-surface-variant italic-serif text-xl max-w-2xl mx-auto leading-relaxed">Whether you have a query about your curriculum or want to share your growth journey, we are here to listen.</p>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-12 gap-12 items-start relative z-10">
                <div class="md:col-span-4 space-y-8">
                    <div class="bg-outline-variant/30 p-10 rounded-[50px] shadow-inner space-y-8">
                        <h3 class="text-xl font-serif italic text-primary">Roots of Support</h3>
                        <div class="space-y-6">
                            <div class="flex items-center gap-4">
                                <div class="w-10 h-10 bg-surface rounded-full flex items-center justify-center shadow-sm">
                                    <i data-lucide="mail" class="w-5 h-5 text-primary"></i>
                                </div>
                                <div>
                                    <p class="text-[9px] font-bold text-outline uppercase tracking-widest">Email</p>
                                    <p class="text-sm font-medium">hello@sylvaned.edu</p>
                                </div>
                            </div>
                            <div class="flex items-center gap-4">
                                <div class="w-10 h-10 bg-surface rounded-full flex items-center justify-center shadow-sm">
                                    <i data-lucide="phone" class="w-5 h-5 text-primary"></i>
                                </div>
                                <div>
                                    <p class="text-[9px] font-bold text-outline uppercase tracking-widest">Voice</p>
                                    <p class="text-sm font-medium">+1 (555) 234-5678</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="md:col-span-8 bg-surface/60 backdrop-blur-md p-10 md:p-12 rounded-[50px] border border-outline-variant shadow-sm">
                    <form class="space-y-8" onsubmit="event.preventDefault(); alert('Message sent to the sanctuary.');">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div class="space-y-2">
                                <label class="text-[10px] font-bold text-outline uppercase tracking-[0.2em] ml-1">Your Name</label>
                                <input type="text" placeholder="SAMYAN GARG" class="w-full bg-surface/50 border border-outline-variant rounded-2xl px-6 py-4 outline-none focus:border-primary text-sm font-medium">
                            </div>
                            <div class="space-y-2">
                                <label class="text-[10px] font-bold text-outline uppercase tracking-[0.2em] ml-1">Email Address</label>
                                <input type="email" placeholder="SAMYAN@EDUPORTAL.EDU" class="w-full bg-surface/50 border border-outline-variant rounded-2xl px-6 py-4 outline-none focus:border-primary text-sm font-medium">
                            </div>
                        </div>
                        <div class="space-y-2">
                            <label class="text-[10px] font-bold text-outline uppercase tracking-[0.2em] ml-1">Your Message</label>
                            <textarea rows="5" placeholder="PLANT YOUR SEEDS OF THOUGHT HERE..." class="w-full bg-surface/50 border border-outline-variant rounded-3xl px-6 py-4 outline-none focus:border-primary text-sm font-medium resize-none"></textarea>
                        </div>
                        <button type="submit" class="w-full py-5 bg-primary text-on-primary-container rounded-full text-[11px] font-bold uppercase tracking-[0.3em] shadow-2xl shadow-primary/20 hover:bg-primary/80 transition-all flex items-center justify-center gap-3">
                            <i data-lucide="send" class="w-4 h-4"></i> Dispatch Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    `,
    calendar: `
        <div class="animate-fade-in space-y-12 relative">
             <div class="absolute -top-40 -left-40 w-[800px] h-[800px] liquid-bg opacity-5 blur-[120px] pointer-events-none"></div>
             
             <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative">
                <div class="absolute -top-20 -left-20 w-64 h-64 bg-secondary/10 blur-3xl rounded-full animate-blob-1"></div>
                <div class="relative z-10 stagger-1">
                  <h1 class="text-6xl md:text-8xl font-serif italic font-bold text-tertiary mb-2 leading-tight">Academic Flow</h1>
                  <p class="text-on-surface-variant font-medium tracking-wide italic-serif text-xl">Harmonize your deadlines within the liquid sanctuary.</p>
                </div>
                <button class="bg-primary text-on-primary-container px-10 py-5 rounded-full flex items-center gap-3 font-bold text-xs shadow-2xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all stagger-2">
                  <i data-lucide="plus" class="w-4 h-4"></i> Sync Stream
                </button>
            </div>
            
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div class="lg:col-span-8 bg-surface/80 backdrop-blur-md rounded-[50px] p-10 border border-outline-variant/30 shadow-2xl">
                    <div class="flex items-center justify-between mb-12">
                        <h2 class="text-3xl font-serif italic flex items-center gap-4">
                            <i data-lucide="calendar" class="w-8 h-8 text-primary"></i> May 2026
                        </h2>
                        <div class="flex gap-4">
                            <button class="w-12 h-12 flex items-center justify-center glass rounded-full hover:bg-background transition-colors"><i data-lucide="chevron-left" class="w-5 h-5 text-primary"></i></button>
                            <button class="w-12 h-12 flex items-center justify-center glass rounded-full hover:bg-background transition-colors"><i data-lucide="chevron-right" class="w-5 h-5 text-primary"></i></button>
                        </div>
                    </div>
                    <div class="grid grid-cols-7 gap-4 mb-6 text-outline text-[10px] font-bold uppercase tracking-[0.3em] text-center">
                        <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
                    </div>
                    <div class="grid grid-cols-7 gap-4" id="calendar-grid">
                        ${Array.from({length: 31}).map((_, i) => {
                            const day = i + 1;
                            const hasDeadline = [12, 15, 22].includes(day);
                            return `
                                <div class="aspect-square p-4 border border-outline-variant/20 rounded-[24px] flex flex-col items-start justify-between text-sm font-bold text-on-surface relative overflow-hidden group hover:bg-primary/5 transition-colors cursor-pointer">
                                    <span>${day}</span>
                                    ${hasDeadline ? `
                                        <div class="w-1.5 h-1.5 bg-secondary rounded-full shadow-[0_0_5px_currentColor] text-secondary"></div>
                                        <div class="absolute inset-0 bg-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    ` : ''}
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>

                <aside class="lg:col-span-4 space-y-10">
                    <div class="glass p-10 rounded-[50px] space-y-8 shadow-xl">
                        <h3 class="text-2xl font-serif italic text-tertiary">Critical Dates</h3>
                        <div class="space-y-8">
                            <div class="flex gap-5 group cursor-pointer relative">
                                <div class="absolute -left-4 top-0 bottom-0 w-1 bg-secondary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div class="w-14 h-14 glass-dark rounded-3xl flex flex-col items-center justify-center border border-secondary/30 shrink-0">
                                    <span class="text-[10px] font-bold uppercase text-on-surface-variant">May</span>
                                    <span class="text-xl font-bold text-secondary">12</span>
                                </div>
                                <div>
                                    <h4 class="text-base font-bold group-hover:text-secondary transition-colors leading-tight">Advanced Algorithms</h4>
                                    <p class="text-[10px] text-outline mt-2 font-bold uppercase tracking-widest">Midterm Examination</p>
                                </div>
                            </div>
                            <div class="flex gap-5 group cursor-pointer relative">
                                <div class="absolute -left-4 top-0 bottom-0 w-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div class="w-14 h-14 glass-dark rounded-3xl flex flex-col items-center justify-center border border-primary/30 shrink-0">
                                    <span class="text-[10px] font-bold uppercase text-on-surface-variant">May</span>
                                    <span class="text-xl font-bold text-primary">15</span>
                                </div>
                                <div>
                                    <h4 class="text-base font-bold group-hover:text-primary transition-colors leading-tight">System Ethics</h4>
                                    <p class="text-[10px] text-outline mt-2 font-bold uppercase tracking-widest">Research Proposal</p>
                                </div>
                            </div>
                            <div class="flex gap-5 group cursor-pointer relative">
                                <div class="absolute -left-4 top-0 bottom-0 w-1 bg-on-surface rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div class="w-14 h-14 glass-dark rounded-3xl flex flex-col items-center justify-center border border-on-surface/30 shrink-0">
                                    <span class="text-[10px] font-bold uppercase text-on-surface-variant">May</span>
                                    <span class="text-xl font-bold text-on-surface">22</span>
                                </div>
                                <div>
                                    <h4 class="text-base font-bold group-hover:text-on-surface transition-colors leading-tight">Spring Showcase</h4>
                                    <p class="text-[10px] text-outline mt-2 font-bold uppercase tracking-widest">Project Submission</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    `
};
