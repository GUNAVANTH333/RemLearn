
export default function Register() {
    return (
        <section className="flex flex-col md:flex-row min-h-screen md:h-screen md:overflow-hidden">
            <div className="relative w-full md:w-[40%] flex flex-col justify-center px-margin-mobile py-lg md:px-margin-desktop md:py-lg md:overflow-y-auto bg-[#FFF8F3] order-2 md:order-1">
                <div className="absolute top-lg left-margin-mobile md:left-margin-desktop">
                    <a className="flex items-center gap-xs font-headline-md text-headline-md font-semibold text-[#AB3500]" href="/">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>book</span>
                        RemLearn
                    </a>
                </div>

                <div className="max-w-[420px] w-full mx-auto mt-xl md:mt-0">
                    <h1 className="text-[44px] leading-[1.05] font-bold tracking-[-0.03em] text-on-background mt-md mb-xs">Start remembering.</h1>
                    <p className="font-body-lg text-body-lg text-on-surface-variant mb-md">Log what you learn. Let us handle the recall.</p>

                    <form className="space-y-md">
                        <div>
                            <label className="block font-label-sm text-label-sm text-on-surface mb-xs" htmlFor="username">Full Name</label>
                            <input
                                className="w-full bg-[#FFEDE0] border border-outline-variant rounded-xl px-md py-sm outline-none transition-all font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-[#FF6B35] focus:border-[#FF6B35]"
                                type="text"
                                id="username"
                                name="username"
                                placeholder="Rithwik Yun"
                            />
                        </div>


                        <div>
                            <label className="block font-label-sm text-label-sm text-on-surface mb-xs" htmlFor="email">Email</label>
                            <input
                                className="w-full bg-[#FFEDE0] border border-outline-variant rounded-xl px-md py-sm outline-none transition-all font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-[#FF6B35] focus:border-[#FF6B35]"
                                type="email"
                                id="email"
                                name="email"
                                placeholder="you@example.com"
                            />
                        </div>

                        <div>
                            <label className="block font-label-sm text-label-sm text-on-surface mb-xs" htmlFor="password">Password</label>
                            <input
                                className="w-full bg-[#FFEDE0] border border-outline-variant rounded-xl px-md py-sm outline-none transition-all font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-[#FF6B35] focus:border-[#FF6B35]"
                                type="password"
                                id="password"
                                name="password"
                                placeholder="••••••••"
                            />
                            <div className="flex gap-xs items-center mt-2">
                                <div className="h-1 flex-1 bg-tertiary rounded-full opacity-50"></div>
                                <div className="h-1 flex-1 bg-tertiary rounded-full opacity-50"></div>
                                <div className="h-1 flex-1 bg-surface-variant rounded-full"></div>
                                <div className="h-1 flex-1 bg-surface-variant rounded-full"></div>
                                <span className="font-label-sm text-label-sm text-tertiary">Fair</span>
                            </div>
                        </div>

                        <button className="w-full bg-[#e25925] text-white rounded-xl py-sm font-label-lg text-label-lg shadow-sm hover:bg-primary transition-colors" type="submit">
                            Create my account
                        </button>
                    </form>

                    <div className="my-md flex items-center gap-sm">
                        <div className="h-px bg-outline-variant flex-1"></div>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">or</span>
                        <div className="h-px bg-outline-variant flex-1"></div>
                    </div>

                    <div className="space-y-sm">
                        <button className="w-full flex items-center justify-center gap-sm border border-outline-variant rounded-xl py-sm font-label-lg text-label-lg text-on-surface hover:bg-surface-container transition-colors">
                            <svg className="w-5 h-5 fill-[#FF6B35]" viewBox="0 0 24 24">
                                <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"></path>
                            </svg>
                            Continue with Google
                        </button>
                    </div>
                    <p className="mt-md text-center font-body-md text-body-md text-on-surface-variant">
                       Already remembering? <a className="font-bold text-[#e25925] hover:text-primary" href="/register">Log in →</a>
                    </p>
                </div>
            </div>

            <div className="relative w-full md:w-[60%] flex flex-col justify-between overflow-hidden px-margin-mobile py-lg md:px-margin-desktop md:py-lg bg-[#e25925] text-white order-1 md:order-2 min-h-[50vh] md:min-h-screen rounded-b-3xl md:rounded-none md:rounded-l-3xl shadow-xl">

                <div className="relative z-10">
                    <span className="inline-block px-sm py-xs mb-md bg-white/20 backdrop-blur-sm rounded-full font-label-sm text-label-sm text-white uppercase tracking-wider font-bold">Master your knowledge</span>
                    <h2 className="font-headline-lg text-headline-lg text-white max-w-[28rem]">Your brain isn't broken. Your system is.</h2>
                </div>

                <div className="relative z-10 flex-1 flex flex-col items-center justify-center gap-xs my-xs">
                    <div className="relative h-[360px] w-full max-w-[520px] mx-auto">

                        <div className="absolute top-0 left-0 z-10 floating-card hover:z-50">
                            <div className="w-[280px] p-5 rounded-[24px] bg-[#FFF8F3] border border-primary/10 shadow-[6px_12px_30px_rgba(95,25,0,0.18)] transform -rotate-2 transition-transform duration-300 hover:scale-105">
                                <div className="flex flex-col gap-3">
                                    <div className="flex items-center gap-2">
                                        <span className="material-symbols-outlined text-[#FF6B35] text-sm">quiz</span>
                                        <span className="text-[10px] uppercase tracking-wider font-bold text-on-surface/50">Daily Recall</span>
                                    </div>
                                    <p className="font-bold text-on-surface text-sm">Which concept relates to 'Cognitive Load'?</p>
                                    <div className="flex flex-col gap-2">
                                        <div className="p-3 rounded-xl border border-outline-variant text-xs text-on-surface/70 bg-white/50">Working Memory</div>
                                        <div className="p-3 rounded-xl border-2 border-[#FF6B35] bg-[#FF6B35]/10 text-xs font-bold text-[#FF6B35] flex justify-between items-center">
                                            Spaced Repetition
                                            <span className="material-symbols-outlined text-sm">check_circle</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="absolute top-[100px] right-0 z-40 floating-card-delayed">
                            <div className="w-[260px] p-5 rounded-[20px] bg-[#FFF8F3] border border-[#FF6B35]/10 shadow-[8px_16px_36px_rgba(95,25,0,0.22)] transform rotate-2 transition-transform duration-300 hover:scale-105">
                                <div className="flex flex-col gap-3">
                                    <div className="inline-flex items-center gap-1.5 bg-[#FF6B35] text-white px-2 py-1 rounded-full w-max">
                                        <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                                        <span className="text-[9px] font-bold uppercase tracking-tighter">Smart Suggestion</span>
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-[11px] text-on-surface/40 line-through">I read that sleep helps memory but only if it's deep...</p>
                                        <p className="text-xs text-on-surface font-medium leading-relaxed">
                                            <span className="text-[#5B8C7A] font-bold">Refined:</span> Sleep consolidation occurs primarily during REM cycles.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Knowledge Node: Mastery */}
                        <div className="absolute bottom-8 left-12 z-20 hover:z-50 floating-card-slow">
                            <div className="w-[240px] p-5 rounded-[16px] bg-surface-container-lowest border border-[#FF6B35]/10 shadow-[4px_14px_30px_rgba(95,25,0,0.2)] transform rotate-6 transition-transform duration-300 hover:scale-105">
                                <div className="flex flex-col gap-sm">
                                    <div className="flex items-center gap-xs">
                                        <span className="material-symbols-outlined text-[#FF6B35] text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>school</span>
                                        <span className="text-[10px] uppercase tracking-wider font-bold text-on-surface/50">Mastery Node</span>
                                    </div>
                                    <h4 className="font-bold text-on-surface text-sm">Cognitive Load Theory</h4>
                                    <div className="space-y-1.5">
                                        <div className="flex justify-between items-center">
                                            <span className="text-[10px] font-bold text-[#5B8C7A] uppercase tracking-tight">Mastery: 85%</span>
                                        </div>
                                        <div className="w-full bg-on-surface/5 rounded-full h-2 overflow-hidden">
                                            <div className="bg-[#5B8C7A] h-full rounded-full" style={{ width: '85%' }}></div>
                                        </div>
                                    </div>
                                    <button className="mt-2 w-full bg-[#FF6B35] text-white rounded-lg py-2 text-xs font-bold hover:brightness-110 transition-all shadow-sm flex items-center justify-center gap-1">
                                        Practice More
                                        <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                    </div>
                    {/* Testimonials */}
                    <div className="flex justify-center items-start">
                        <div className="w-[200px] z-30 hover:z-30 bg-[#FFEDE0] text-on-surface p-sm rounded-sm shadow-[8px_8px_0_rgba(95,25,0,0.15)] transform rotate-2 transition-transform duration-300 hover:rotate-0 hover:scale-105">
                            <p className="font-body-md text-sm italic mb-xs leading-snug">"I actually remember what I read last month."</p>
                            <p className="font-label-sm text-label-sm font-bold text-primary-container">— Arjun, PhD Student</p>
                        </div>
                        <div className="w-[200px] -ml-4 z-20 hover:z-30 bg-[#FFEDE0] text-on-surface p-sm rounded-sm shadow-[8px_8px_0_rgba(95,25,0,0.15)] transform -rotate-2 transition-transform duration-300 hover:rotate-0 hover:scale-105">
                            <p className="font-body-md text-sm italic mb-xs leading-snug">"Finally an app that respects I'm not 14."</p>
                            <p className="font-label-sm text-label-sm font-bold text-primary-container">— Maya, UX Designer</p>                        
                        </div>
                        <div className="w-[200px] -ml-4 z-10 hover:z-30 bg-[#FFEDE0] text-on-surface p-sm rounded-sm shadow-[8px_8px_0_rgba(95,25,0,0.15)] transform rotate-3 transition-transform duration-300 hover:rotate-0 hover:scale-105">
                            <p className="font-body-md text-sm italic mb-xs leading-snug">"Five-minute quizzes that genuinely stick."</p>
                            <p className="font-label-sm text-label-sm font-bold text-primary-container">— Lena, PM</p>
                        </div>
                    </div>
                </div>
                <div className="relative z-10 mt-sm text-center md:text-left">
                    <p className="font-body-lg text-body-lg text-white/90 italic">✦ Remember what you learn. Actually.</p>
                </div>
            </div>
        </section>
    )
}