


function Navbar() {
    return (
        <nav className="m-auto bg-[#FFF8F3] shadow-[0_4px_8px_rgba(171,53,0,0.08)]">
            <div className="flex items-center justify-between mr-30 ml-30 py-6">
                <div className="flex items-center gap-1 text-[#AB3500]">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>book</span>
                    <h1 className="text-[24px] font-semibold leading-[1.5] tracking-[-0.01em] text-[#AB3500]"><a href="/">RemLearn</a></h1>
                </div>
                    <div className="flex items-center justify-between w-3/12 text-[14px] font-medium text-[#594139]">
                        <a className="flex items-center justify-center leading-[1.5] hover:text-[#AB3500]" href="#features">
                            Features
                        </a>

                        <a className="flex items-center justify-center leading-[1.5] hover:text-[#AB3500]" href="#how-it-works">
                            How it works
                        </a>

                        <a className="flex items-center justify-center leading-[1.5] hover:text-[#AB3500]" href="#faq">
                            FAQ
                        </a>
                    </div>
                <div className="flex items-center justify-center gap-6 text-[#594139]">
                    <a className="hover:text-[#AB3500]" href="/login">
                        Sign in
                    </a>
                    <a className="bg-primary text-on-primary p-2 pl-6 pr-6 rounded-full transition-transform duration-500 ease-in-out hover:-translate-y-0.5" href="/register">
                        Get started free
                    </a>
                </div>
            </div>
        </nav>
    )
}

function Hero() {
    return (
        <section className="relative pb-xl px-margin-desktop max-w-[1200px] mx-auto min-h-[921px] flex items-center mt-l">
            <div className="blob-bg w-[400px] h-[400px] bg-primary-fixed top-[10%] right-[-5%]"></div>
            <div className="blob-bg w-[300px] h-[300px] bg-tertiary-fixed top-[40%] right-[15%]"></div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
                <div className="lg:col-span-6 z-10">
                    <h1 className="text-[56px] lg:text-[84px] leading-[1.05] font-bold tracking-[-0.03em] text-on-background mb-lg">
                        Remember what you learn. <span className="text-primary">Actually.</span>
                    </h1>
                    <p className="font-body-lg text-body-lg text-on-surface-variant mb-lg max-w-[500px]">
                        Log a topic the second you learn it. We'll test you weekly and show you exactly where your knowledge is holding — and where it's fading.
                    </p>
                    <div className="flex flex-wrap gap-md">
                        <a href="/register">
                            <button className="bg-primary text-on-primary px-xl py-md rounded-full font-label-lg text-label-lg transition-transform duration-500 ease-in-out hover:bg-secondary -translate-y-0.5 transition-colors hover-lift shadow-[0_8px_16px_rgba(171,53,0,0.2)]">
                                Start tracking free
                            </button>
                        </a>
                        <a href="#how-it-works">
                        <button className="bg-transparent border-2 border-surface-dim text-on-surface px-xl py-md rounded-full font-label-lg text-label-lg hover:border-primary hover:text-primary transition-colors">
                            See how it works
                        </button>
                        </a>
                    </div>
                </div>
                <div className="lg:col-span-6 relative h-[500px] hidden lg:block">
                    <div className="absolute top-[10%] left-[10%] w-[320px] bg-surface-container-lowest rounded-2xl p-md border-2 border-surface-container-high custom-shadow floating-card z-20">
                        <div className="flex items-center gap-sm mb-sm text-surface-variant">
                            <span className="material-symbols-outlined text-primary">add_circle</span>
                            <span className="font-label-sm text-label-sm text-on-surface-variant">Quick Log</span>
                        </div>
                        <div className="font-headline-md text-headline-md mb-xs">React Hooks Lifecycle</div>
                        <div className="flex gap-xs mt-sm">
                            <span className="px-sm py-xs bg-surface-container rounded-full font-label-sm text-label-sm text-on-surface-variant">Programming</span>
                        </div>
                    </div>
                    <div className="absolute top-[40%] right-[0%] w-[300px] bg-surface-container-lowest rounded-2xl p-md border-2 border-surface-container-high custom-shadow floating-card-delayed z-10">
                        <div className="flex justify-between items-center mb-md">
                            <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider font-bold">Weekly Check</span>
                            <span className="material-symbols-outlined text-surface-variant">schedule</span>
                        </div>
                        <p className="font-body-md text-body-md mb-md">When does useEffect cleanup run relative to the next render?</p>
                        <div className="space-y-sm">
                            <div className="h-10 border border-surface-dim rounded-lg flex items-center px-sm text-surface-variant">Before next render</div>
                            <div className="h-10 border-2 border-primary bg-surface text-primary rounded-lg flex items-center px-sm font-medium">After next render</div>
                        </div>
                    </div>
                    <div className="absolute bottom-[20%] left-[20%] bg-surface-container-lowest rounded-full py-sm px-md flex items-center gap-sm border-2 border-surface-container-high custom-shadow floating-card z-30">
                        <div className="w-8 h-8 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-container">
                            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>verified</span>
                        </div>
                        <span className="font-label-lg text-label-lg text-on-surface">Knowledge Solid</span>
                    </div>
                </div>
            </div>
        </section>
    )
}


function ProblemStrip() {
    return (
        <section className="w-full bg-[#FFEDE0] py-lg overflow-hidden border-y border-[#FADCC7]">
            <div className="max-w-[1200px] mx-auto px-margin-desktop flex flex-wrap justify-center gap-md">
                <div className="bg-surface-container-lowest rounded-full py-sm px-md flex items-center gap-sm border border-[#FADCC7] shadow-sm">
                    <span className="material-symbols-outlined text-on-surface-variant" style={{ fontSize: '20px' }}>help</span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">No notes from that YouTube video?</span>
                </div>
                <div className="bg-surface-container-lowest rounded-full py-sm px-md flex items-center gap-sm border border-[#FADCC7] shadow-sm">
                    <span className="material-symbols-outlined text-on-surface-variant" style={{ fontSize: '20px' }}>history</span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">Forgot what you learned last month?</span>
                </div>
                <div className="bg-surface-container-lowest rounded-full py-sm px-md flex items-center gap-sm border border-[#FADCC7] shadow-sm">
                    <span className="material-symbols-outlined text-on-surface-variant" style={{ fontSize: '20px' }}>psychology_alt</span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">Don't know what you actually know?</span>
                </div>
            </div>
        </section>
    )
}


function HowItWorks() {
    return (
        <section className="py-2xl px-margin-desktop max-w-[1200px] mx-auto relative" id="how-it-works">
            <div className="blob-bg w-[500px] h-[500px] bg-secondary-fixed opacity-30 top-0 left-[-10%]"></div>

            <div className="text-center mb-xl">
                <h2 className="font-headline-xl text-headline-xl text-on-background mb-sm">The Cognitive Loop</h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[600px] mx-auto">A frictionless workflow designed around how the brain actually retains information.</p>
            </div>

            <div className="relative max-w-[1000px] mx-auto">
                <div className="hidden md:block absolute top-[60px] left-[10%] right-[10%] border-t-2 border-dashed border-[#FF6B35]/30 z-0"></div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-xl relative z-10">
                    <div className="flex flex-col items-start group">
                        <div className="relative w-[120px] h-[120px] rounded-full bg-[#FF6B35] flex items-center justify-center text-white mb-lg shadow-lg mx-auto md:mx-0">
                            <span className="text-[48px] font-bold opacity-80">1</span>
                            <div className="absolute -top-4 -right-4 w-16 h-16 bg-surface-container-lowest rounded-full flex items-center justify-center custom-shadow border border-[#FFEDE0]">
                                <span className="material-symbols-outlined text-primary text-[32px]">edit_document</span>
                            </div>
                        </div>
                        <h3 className="font-headline-md text-headline-md mb-sm text-center md:text-left w-full">Log it in seconds</h3>
                        <p className="font-body-md text-body-md text-on-surface-variant text-center md:text-left">Drop in a topic, a URL, or a quick thought. RemLearn structures it automatically.</p>
                    </div>
                    <div className="flex flex-col items-start group">
                        <div className="relative w-[120px] h-[120px] rounded-full bg-[#FF6B35] flex items-center justify-center text-white mb-lg shadow-lg mx-auto md:mx-0">
                            <span className="text-[48px] font-bold opacity-80">2</span>
                            <div className="absolute -top-4 -right-4 w-16 h-16 bg-surface-container-lowest rounded-full flex items-center justify-center custom-shadow border border-[#FFEDE0]">
                                <span className="material-symbols-outlined text-primary text-[32px]">quiz</span>
                            </div>
                        </div>
                        <h3 className="font-headline-md text-headline-md mb-sm text-center md:text-left w-full">Get tested weekly</h3>
                        <p className="font-body-md text-body-md text-on-surface-variant text-center md:text-left">Our AI generates short, sharp questions based purely on what you logged.</p>
                    </div>
                    <div className="flex flex-col items-start group">
                        <div className="relative w-[120px] h-[120px] rounded-full bg-[#FF6B35] flex items-center justify-center text-white mb-lg shadow-lg mx-auto md:mx-0">
                            <span className="text-[48px] font-bold opacity-80">3</span>
                            <div className="absolute -top-4 -right-4 w-16 h-16 bg-surface-container-lowest rounded-full flex items-center justify-center custom-shadow border border-[#FFEDE0]">
                                <span className="material-symbols-outlined text-primary text-[32px]">scatter_plot</span>
                            </div>
                        </div>
                        <h3 className="font-headline-md text-headline-md mb-sm text-center md:text-left w-full">See your map</h3>
                        <p className="font-body-md text-body-md text-on-surface-variant text-center md:text-left">Watch your knowledge depth grow over time. We'll tell you what needs a refresh.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}


function Features() {
    return (
        <section className="py-2xl px-margin-desktop max-w-[1200px] mx-auto" id="features">
            <div className="text-center mb-xl">
                <h2 className="font-headline-xl text-headline-xl text-on-background mb-sm">Everything you need to remember</h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[600px] mx-auto">Built specifically for long-term retention and structured learning.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md auto-rows-min">
                <div className="lg:col-span-2 bg-[#FF6B35] text-white p-lg rounded-[20px] custom-shadow hover-lift relative overflow-hidden group">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-md text-white relative z-10">
                        <span className="material-symbols-outlined">assignment_turned_in</span>
                    </div>
                    <h3 className="font-headline-md text-headline-md mb-xs relative z-10">Weekly Knowledge Test</h3>
                    <p className="font-body-md text-body-md text-white/90 relative z-10">Automated, low-friction quizzes that force active recall of the week's inputs.</p>
                    <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-[140px] opacity-10">assignment_turned_in</span>
                </div>
                <div className="lg:row-span-2 bg-[#FFF8F3] border border-[#FADCC7] p-lg rounded-[20px] custom-shadow hover-lift flex flex-col justify-between relative overflow-hidden group">
                    <div>
                        <div className="w-12 h-12 bg-[#FFEDE0] rounded-full flex items-center justify-center mb-md text-primary relative z-10">
                            <span className="material-symbols-outlined">map</span>
                        </div>
                        <h3 className="font-headline-md text-headline-md mb-xs relative z-10">Depth Map</h3>
                        <p className="font-body-md text-body-md text-on-surface-variant relative z-10">A visual representation of your strong and weak knowledge areas over time.</p>
                    </div>
                    <span className="material-symbols-outlined absolute -bottom-8 -right-8 text-[160px] text-surface-container opacity-50">map</span>
                </div>
                <div className="bg-[#FFEDE0] p-lg rounded-[20px] custom-shadow hover-lift relative overflow-hidden group">
                    <div className="w-12 h-12 bg-surface-container-lowest rounded-full flex items-center justify-center mb-md text-primary relative z-10">
                        <span className="material-symbols-outlined">auto_awesome</span>
                    </div>
                    <h3 className="font-headline-md text-headline-md mb-xs relative z-10">AI Revision Section</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant relative z-10">Smart summaries and targeted review materials generated just for you.</p>
                    <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-[100px] text-primary opacity-5">auto_awesome</span>
                </div>
                <div className="bg-[#FFEDE0] p-lg rounded-[20px] custom-shadow hover-lift relative overflow-hidden group">
                    <div className="w-12 h-12 bg-surface-container-lowest rounded-full flex items-center justify-center mb-md text-primary relative z-10">
                        <span className="material-symbols-outlined">update</span>
                    </div>
                    <h3 className="font-headline-md text-headline-md mb-xs relative z-10">Spaced Re-testing</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant relative z-10">Scientifically proven intervals for reviewing older material before it fades.</p>
                    <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-[100px] text-primary opacity-5">update</span>
                </div>
                <div className="lg:col-span-2 bg-[#FFF8F3] border border-[#FADCC7] p-lg rounded-[20px] custom-shadow hover-lift relative overflow-hidden group flex flex-col justify-end min-h-[220px]">
                    <div className="absolute top-lg left-lg w-12 h-12 bg-[#FFEDE0] rounded-full flex items-center justify-center text-primary z-10">
                        <span className="material-symbols-outlined">find_in_page</span>
                    </div>
                    <div className="relative z-10 w-full md:w-2/3 mt-xl">
                        <h3 className="font-headline-md text-headline-md mb-xs">Source-Grounded Questions</h3>
                        <p className="font-body-md text-body-md text-on-surface-variant">Questions derived strictly from your notes, ensuring relevance to your learning context.</p>
                    </div>
                    <span className="material-symbols-outlined absolute top-0 right-0 text-[180px] text-surface-container opacity-50 translate-x-8 -translate-y-8">find_in_page</span>
                </div>
                <div className="bg-[#FFEDE0] p-lg rounded-[20px] custom-shadow hover-lift relative overflow-hidden group">
                    <div className="w-12 h-12 bg-surface-container-lowest rounded-full flex items-center justify-center mb-md text-primary relative z-10">
                        <span className="material-symbols-outlined">bolt</span>
                    </div>
                    <h3 className="font-headline-md text-headline-md mb-xs relative z-10">Quick Capture from Anywhere</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant relative z-10">Log topics instantly from your phone or browser, wherever you are.</p>
                    <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-[100px] text-primary opacity-5">bolt</span>
                </div>
            </div>
        </section>
    )
}

function Reviews() {
    return (
        <section className="py-2xl px-margin-desktop max-w-[1200px] mx-auto overflow-hidden" id="testimonials">
            <div className="text-center mb-xl relative z-40">
                <h2 className="font-headline-xl text-headline-xl text-on-background mb-sm">What learners say</h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[600px] mx-auto">Join thousands of learners who have transformed their note-taking into long-term knowledge.</p>
            </div>

            <div className="flex flex-wrap justify-center gap-lg md:gap-xl relative z-10 mt-xl">
                <div className="w-[340px] bg-[#FFF8F3] p-lg pt-xl rounded-md shadow-md relative -rotate-2 hover:rotate-0 transition-transform duration-300 flex flex-col h-[320px] border border-surface-container z-10 hover:z-30 paper-texture">
                    <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 w-12 h-6 bg-[#FF6B35]/80 rotate-[-3deg] shadow-sm"></div>
                    <div className="flex-grow flex items-center">
                        <p className="font-body-md text-body-md text-on-background italic mb-lg relative z-10">"It feels like having a study buddy that never forgets anything. The warm design makes me actually want to review my notes."</p>
                    </div>
                    <div className="flex items-center gap-md border-t border-surface-container pt-1.5 relative z-10">
                        <div className="w-12 h-12 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary">
                            <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>account_circle</span>
                        </div>
                        <div>
                            <div className="font-label-lg text-label-lg text-on-background">Sarah J.</div>
                            <div className="font-label-sm text-label-sm text-on-surface-variant">UX Researcher</div>
                        </div>
                    </div>
                </div>
                <div className="w-[340px] bg-[#FFEDE0] p-lg pt-xl rounded-md shadow-md relative rotate-3 hover:rotate-0 transition-transform duration-300 flex flex-col h-[320px] border border-[#FADCC7] z-20 hover:z-30 -ml-0 lg:-ml-xl mt-md lg:mt-6 paper-texture">
                    <div className="absolute top-[-12px] left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#FF6B35] shadow-sm flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-[#ab3500] opacity-50"></div>
                    </div>
                    <div className="flex-grow flex items-center">
                        <p className="font-body-md text-body-md text-on-background italic mb-lg relative z-10">"I used to save thousands of bookmarks and never look at them. Now I actually retain the key concepts from everything I read."</p>
                    </div>
                    <div className="flex items-center gap-md border-t border-[#FADCC7] pt-1.5 relative z-10">
                        <div className="w-12 h-12 rounded-full bg-tertiary-fixed flex items-center justify-center text-tertiary">
                            <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>account_circle</span>
                        </div>
                        <div>
                            <div className="font-label-lg text-label-lg text-on-background">David K.</div>
                            <div className="font-label-sm text-label-sm text-on-surface-variant">Software Engineer</div>
                        </div>
                    </div>
                </div>
                <div className="w-[340px] bg-[#ffdbd0] p-lg pt-xl rounded-md shadow-md relative -rotate-3 hover:rotate-0 transition-transform duration-300 flex flex-col h-[320px] border border-[#ffb59d] z-10 hover:z-30 -ml-0 lg:-ml-xl mt-lg lg:mt-12 paper-texture">
                    <div className="absolute top-[-12px] left-1/2 -translate-x-1/2 w-16 h-5 bg-[#FF6B35]/90 rotate-[2deg] shadow-sm"></div>
                    <div className="flex-grow flex items-center">
                        <p className="font-body-md text-body-md text-on-background italic mb-lg relative z-10">"The AI-generated questions are surprisingly sharp. It finds the nuances in my notes that I often overlook myself."</p>
                    </div>
                    <div className="flex items-center gap-md border-t border-[#ffb59d] pt-md relative z-10">
                        <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-on-primary">
                            <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>account_circle</span>
                        </div>
                        <div>
                            <div className="font-label-lg text-label-lg text-on-background">Elena R.</div>
                            <div className="font-label-sm text-label-sm text-on-surface-variant">History Enthusiast</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

function FAQ() {
    return (
        <section className="py-2xl px-margin-desktop max-w-[800px] mx-auto" id="faq">
            <div className="text-center mb-xl">
                <h2 className="font-headline-xl text-headline-xl text-on-background mb-sm">Frequently asked questions.</h2>
            </div>

            <div className="space-y-md">
                <div className="bg-surface-container-lowest border-2 border-surface-container p-lg rounded-[20px]">
                    <h3 className="font-headline-md text-headline-md mb-sm">How is this different from Anki?</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">RemLearn creates the questions for you. You don't have to spend hours writing flashcards. Just log what you learned, and we handle the testing.</p>
                </div>
                <div className="bg-surface-container-lowest border-2 border-surface-container p-lg rounded-[20px]">
                    <h3 className="font-headline-md text-headline-md mb-sm">Can I import my existing notes?</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">Yes! You can paste in plain text, Markdown, or link directly to Notion pages and Google Docs.</p>
                </div>
                <div className="bg-surface-container-lowest border-2 border-surface-container p-lg rounded-[20px]">
                    <h3 className="font-headline-md text-headline-md mb-sm">How often will I be tested?</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">By default, we run a short 5-minute quiz every week covering your recent logs and older materials that need a refresh.</p>
                </div>
            </div>
        </section>
    )
}

function FinalCTA() {
    return (
        <section className="bg-primary text-on-primary py-2xl px-margin-desktop text-center mt-2xl border-t border-primary-container relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 pointer-events-none flex justify-center items-center">
                <svg className="w-full h-full animate-[spin_60s_linear_infinite]" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
                    <path d="M46.5,-59.2C59.5,-48.6,69,-33.5,74.5,-16.5C80,0.5,81.5,19.5,73.5,34.5C65.5,49.5,48,60.5,30,66.5C12,72.5,-6.5,73.5,-23.5,68.5C-40.5,63.5,-56,52.5,-66,37.5C-76,22.5,-80.5,3.5,-76,-13.5C-71.5,-30.5,-58,-45.5,-43.5,-56.5C-29,-67.5,-14.5,-74.5,1.5,-76.5C17.5,-78.5,33.5,-69.8,46.5,-59.2Z" fill="currentColor" transform="translate(500 500) scale(6)"></path>
                </svg>
            </div>

            <div className="max-w-[800px] mx-auto relative z-10">
                <h2 className="font-headline-xl text-headline-xl mb-lg font-bold">Start remembering what you learn.</h2>
                <a href="/register">
                <button className="bg-surface-container-lowest text-primary px-xl py-md rounded-full font-label-lg text-label-lg transition-transform duration-500 ease-in-out hover:bg-surface transition-colors hover-lift shadow-lg">
                    Get RemLearn free
                </button>
                </a>
                <p className="mt-md font-label-sm text-label-sm text-primary-fixed-dim">No credit card required. Setup takes 30 seconds.</p>
            </div>
        </section>
    )
}


function Footer() {
    return (
        <footer className="bg-surface-container-lowest w-full py-xl px-margin-desktop border-t border-surface-container-high">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-lg max-w-[1200px] mx-auto">
                <div className="col-span-1 md:col-span-2">
                    <div className="font-headline-md text-headline-md font-bold text-on-surface mb-sm flex items-center gap-xs">
                        <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>book</span>
                        RemLearn
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant mb-lg">
                        The personal knowledge tracker that actually tests you. Built for lifelong learners.
                    </p>
                    <div className="font-body-md text-body-md text-on-surface-variant opacity-80">
                        © 2024 RemLearn. All rights reserved.
                    </div>
                </div>

                <div>
                    <h4 className="font-label-lg text-label-lg text-on-surface mb-md">Product</h4>
                    <ul className="space-y-sm">
                        <li><a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors" href="#">Features</a></li>
                        <li><a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors" href="#">Pricing</a></li>
                        <li><a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors" href="#">Changelog</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-label-lg text-label-lg text-on-surface mb-md">Legal</h4>
                    <ul className="space-y-sm">
                        <li><a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors" href="#">Privacy Policy</a></li>
                        <li><a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors" href="#">Terms of Service</a></li>
                        <li><a className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors" href="#">Contact Us</a></li>
                    </ul>
                </div>
            </div>
        </footer>
    )
}

export default function LandingPage() {
      return (
        <>
            <Navbar/>
            <Hero/>
            <ProblemStrip/>
            <HowItWorks/>
            <Features/>
            <Reviews/>
            <FAQ/>
            <FinalCTA/>
            <Footer/>
        </>
      )
}