import Navbar from "../../components/Navbar";
import SideBar from "../../components/Sidebar";

export default function Dashboard() {
    return (
        <div className="bg-surface text-on-surface min-h-screen">
            <SideBar />
            <div className="md:ml-[240px] flex flex-col min-h-screen">
                <Navbar />
                <main className="flex-1 w-full max-w-[1100px] mx-auto p-margin-mobile md:p-margin-desktop pb-24 flex flex-col gap-12">
                    <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pt-4">
                        <div className="flex flex-col gap-2 flex-1 min-w-0">
                            <h2 className="font-headline-xl-mobile md:font-headline-xl text-headline-xl-mobile md:text-headline-xl text-on-surface">Good evening, Maya.</h2>
                            <p className="font-body-lg text-body-lg text-on-surface-variant">You have 4 topics ready to test and 2 new logs from yesterday.</p>
                        </div>
                        <div className="shrink-0 bg-surface-container border border-outline-variant rounded-2xl p-6 flex gap-8 shadow-[0_4px_24px_rgba(171,53,0,0.04)]">
                            <div className="flex flex-col gap-1">
                                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Topics</span>
                                <span className="font-headline-lg text-headline-lg text-on-surface">12</span>
                            </div>
                            <div className="w-px bg-outline-variant/50"></div>
                            <div className="flex flex-col gap-1">
                                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Recall</span>
                                <span className="font-headline-lg text-headline-lg text-tertiary">78%</span>
                            </div>
                            <div className="w-px bg-outline-variant/50"></div>
                            <div className="flex flex-col gap-1">
                                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Mastered</span>
                                <span className="font-headline-lg text-headline-lg text-primary">3</span>
                            </div>
                        </div>
                    </section>
                    <section className="w-full bg-gradient-to-br from-[#ff7a45] to-[#e2541f] rounded-[24px] p-8 md:p-12 text-on-primary shadow-[0_8px_32px_rgba(171,53,0,0.12)] relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
                        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4"></div>
                        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                            <div className="flex flex-col gap-4 max-w-[32rem] flex-1 min-w-0">
                                <div className="flex items-center gap-2 bg-white/20 w-fit px-3 py-1 rounded-full border border-white/30 backdrop-blur-md">
                                    <span className="material-symbols-outlined text-[16px]">cycle</span>
                                    <span className="font-label-sm text-label-sm uppercase tracking-wider">Cognitive Loop</span>
                                </div>
                                <h3 className="font-headline-lg text-headline-lg">5 topics are ready to test.</h3>
                                <p className="font-body-md text-body-md text-white/90">Takes about 6 minutes. We picked the ones most likely to slip.</p>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    <span className="bg-white/10 border border-white/20 px-3 py-1.5 rounded-full font-label-sm text-label-sm">React Hooks</span>
                                    <span className="bg-white/10 border border-white/20 px-3 py-1.5 rounded-full font-label-sm text-label-sm">Stoicism</span>
                                    <span className="bg-white/10 border border-white/20 px-3 py-1.5 rounded-full font-label-sm text-label-sm">JWT Auth</span>
                                    <span className="bg-white/10 border border-white/20 px-3 py-1.5 rounded-full font-label-sm text-label-sm">+2 more</span>
                                </div>
                            </div>
                            <button className="group shrink-0 bg-surface-bright text-primary font-label-lg text-label-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center gap-2 whitespace-nowrap hover:bg-white">
                                Start weekly quiz
                                <span className="material-symbols-outlined transition-transform duration-300 ease-in-out group-hover:translate-x-1">arrow_forward</span>
                            </button>
                        </div>
                    </section>
                    <section className="flex flex-col gap-6">
                        <div className="flex justify-between items-end">
                            <h3 className="font-headline-md text-headline-md text-on-surface">Recent Topics</h3>
                            <button className="group flex items-center text-primary font-label-lg text-label-lg">
                                View all <span className="material-symbols-outlined text-[18px] transition-transform duration-300 ease-in-out group-hover:translate-x-1">chevron_right</span>
                            </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[160px]">
                            <div className="bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col justify-between shadow-[0_2px_12px_rgba(171,53,0,0.03)] hover:shadow-[0_4px_20px_rgba(171,53,0,0.06)] hover:-translate-y-0.5 transition-all">
                                <div className="flex justify-between items-start">
                                    <span className="bg-tertiary-fixed text-on-tertiary-fixed-variant px-2.5 py-1 rounded-full font-label-sm text-label-sm uppercase tracking-wider">Tech</span>
                                    <span className="text-tertiary font-label-lg text-label-lg">82%</span>
                                </div>
                                <h4 className="font-body-lg text-body-lg font-semibold text-on-surface leading-tight">React Server Components</h4>
                            </div>
                            <div className="bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col shadow-[0_2px_12px_rgba(171,53,0,0.03)] md:row-span-2 hover:shadow-[0_4px_20px_rgba(171,53,0,0.06)] hover:-translate-y-0.5 transition-all relative overflow-hidden group">
                                <div className="absolute inset-0 bg-primary-fixed-dim/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div className="flex justify-between items-start mb-auto z-10">
                                    <span className="bg-primary-fixed-dim text-on-primary-fixed-variant px-2.5 py-1 rounded-full font-label-sm text-label-sm uppercase tracking-wider">Philosophy</span>
                                    <span className="text-on-surface-variant font-label-lg text-label-lg">65%</span>
                                </div>
                                <div className="z-10 mt-4 mb-6">
                                    <h4 className="font-headline-md text-headline-md text-on-surface mb-4">Stoic Dichotomy of Control</h4>
                                    <div className="bg-surface border-l-4 border-primary-container p-4 rounded-r-lg italic text-on-surface-variant text-sm shadow-sm">
                                        "What you can't control isn't your problem."
                                    </div>
                                </div>
                                <div className="w-full bg-surface-variant h-1.5 rounded-full overflow-hidden z-10 mt-auto">
                                    <div className="bg-primary-container h-full rounded-full w-[65%]"></div>
                                </div>
                            </div>
                            <div className="bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col justify-between shadow-[0_2px_12px_rgba(171,53,0,0.03)] hover:shadow-[0_4px_20px_rgba(171,53,0,0.06)] hover:-translate-y-0.5 transition-all">
                                <div className="flex justify-between items-start">
                                    <span className="bg-tertiary-fixed text-on-tertiary-fixed-variant px-2.5 py-1 rounded-full font-label-sm text-label-sm uppercase tracking-wider">Science</span>
                                    <span className="text-tertiary font-label-lg text-label-lg">91%</span>
                                </div>
                                <h4 className="font-body-lg text-body-lg font-semibold text-on-surface leading-tight">Spaced Repetition Curve</h4>
                            </div>
                            <div className="bg-primary-fixed border border-outline-variant rounded-2xl p-6 flex flex-col justify-between shadow-[0_2px_12px_rgba(171,53,0,0.03)] hover:shadow-[0_4px_20px_rgba(171,53,0,0.06)] hover:-translate-y-0.5 transition-all">
                                <div className="flex justify-between items-start">
                                    <span className="bg-surface/50 text-on-surface px-2.5 py-1 rounded-full font-label-sm text-label-sm uppercase tracking-wider border border-outline-variant/30">Design</span>
                                    <span className="text-primary font-label-lg text-label-lg flex items-center gap-1">
                                        <span className="material-symbols-outlined text-[16px]">warning</span>
                                        54%
                                    </span>
                                </div>
                                <h4 className="font-body-lg text-body-lg font-semibold text-on-surface leading-tight">Cognitive Load Theory</h4>
                            </div>
                            <div className="bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col justify-between shadow-[0_2px_12px_rgba(171,53,0,0.03)] hover:shadow-[0_4px_20px_rgba(171,53,0,0.06)] hover:-translate-y-0.5 transition-all">
                                <div className="flex justify-between items-start">
                                    <span className="bg-surface-variant text-on-surface-variant px-2.5 py-1 rounded-full font-label-sm text-label-sm uppercase tracking-wider">History</span>
                                    <span className="text-on-surface-variant font-label-lg text-label-lg">73%</span>
                                </div>
                                <h4 className="font-body-lg text-body-lg font-semibold text-on-surface leading-tight">Fall of the Roman Republic</h4>
                            </div>
                        </div>
                    </section>
                    <section className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                        <div className="lg:col-span-3 bg-surface-container border border-outline-variant rounded-[24px] p-6 flex flex-col gap-4 shadow-[0_2px_12px_rgba(171,53,0,0.03)] min-h-[300px] relative overflow-hidden group">
                            <div className="flex justify-between items-center z-10">
                                <h3 className="font-headline-md text-headline-md text-on-surface">Your landscape</h3>
                                <button className="w-8 h-8 rounded-full hover:bg-surface-variant flex items-center justify-center transition-colors">
                                    <span className="material-symbols-outlined text-on-surface-variant text-[20px]">fullscreen</span>
                                </button>
                            </div>
                            <div className="absolute inset-0 top-16 flex items-center justify-center opacity-80 group-hover:scale-105 transition-transform duration-700 ease-out">
                                <div className="relative w-full h-full max-w-[400px] max-h-[250px]">
                                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 250">
                                        <path d="M100,120 Q150,50 200,100 T300,80" fill="none" stroke="#e1bfb5" strokeDasharray="4,4" strokeWidth="2"></path>
                                        <path d="M200,100 Q250,180 320,150" fill="none" stroke="#e1bfb5" strokeWidth="2"></path>
                                        <path d="M100,120 Q120,200 180,180 T250,220" fill="none" stroke="#e1bfb5" strokeWidth="1.5"></path>
                                    </svg>
                                    <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                                        <div className="w-16 h-16 rounded-full bg-primary-container/20 border-2 border-primary flex items-center justify-center shadow-lg cursor-pointer hover:bg-primary-container/30 transition-colors">
                                            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                                                <span className="material-symbols-outlined text-white text-[20px]">code</span>
                                            </div>
                                        </div>
                                        <span className="mt-2 font-label-sm text-label-sm bg-surface/80 backdrop-blur px-2 py-0.5 rounded border border-outline-variant/50">Tech</span>
                                    </div>
                                    <div className="absolute top-[20%] left-[25%] flex flex-col items-center">
                                        <div className="w-10 h-10 rounded-full bg-tertiary-fixed border border-tertiary flex items-center justify-center shadow-sm cursor-pointer hover:scale-110 transition-transform">
                                            <span className="material-symbols-outlined text-on-tertiary-container text-[16px]">biotech</span>
                                        </div>
                                        <span className="mt-1 text-[10px] bg-surface/80 px-1 rounded">Science</span>
                                    </div>
                                    <div className="absolute top-[30%] left-[75%] flex flex-col items-center">
                                        <div className="w-12 h-12 rounded-full bg-primary-fixed border border-primary flex items-center justify-center shadow-sm cursor-pointer hover:scale-110 transition-transform">
                                            <span className="material-symbols-outlined text-on-primary-container text-[18px]">menu_book</span>
                                        </div>
                                        <span className="mt-1 text-[10px] bg-surface/80 px-1 rounded">Philosophy</span>
                                    </div>
                                    <div className="absolute top-[70%] left-[45%] flex flex-col items-center">
                                        <div className="w-8 h-8 rounded-full bg-surface-variant border border-outline flex items-center justify-center shadow-sm opacity-60"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="lg:col-span-2 bg-surface-container border border-outline-variant rounded-[24px] p-6 flex flex-col justify-between shadow-[0_2px_12px_rgba(171,53,0,0.03)]">
                            <div className="flex flex-col gap-1">
                                <h3 className="font-headline-md text-headline-md text-on-surface">Your rhythm</h3>
                                <p className="font-body-md text-body-md text-on-surface-variant text-sm">Consistency builds retention.</p>
                            </div>
                            <div className="flex items-center justify-center py-6">
                                <span className="text-5xl mr-3 drop-shadow-md">🔥</span>
                                <div className="flex flex-col">
                                    <span className="text-[40px] leading-none text-on-surface font-bold">7<span className="text-[24px] text-on-surface-variant font-medium">-day</span></span>
                                    <span className="font-label-lg text-label-lg text-primary tracking-wide uppercase">Streak</span>
                                </div>
                            </div>
                            <div className="flex justify-between items-center gap-2 mt-auto">
                                {["M", "T", "W", "T", "F"].map((d, i) => (
                                    <div key={i} className="flex flex-col items-center gap-2 flex-1">
                                        <span className="text-[10px] text-on-surface-variant/70">{d}</span>
                                        <div className="w-full h-8 rounded-md bg-primary-container shadow-sm border border-primary/20"></div>
                                    </div>
                                ))}
                                <div className="flex flex-col items-center gap-2 flex-1 relative">
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-primary rounded-full"></div>
                                    <span className="text-[10px] text-on-surface-variant font-bold">S</span>
                                    <div className="w-full h-8 rounded-md bg-primary-container shadow-sm border border-primary/20 ring-2 ring-primary ring-offset-2 ring-offset-surface-container"></div>
                                </div>
                                <div className="flex flex-col items-center gap-2 flex-1">
                                    <span className="text-[10px] text-on-surface-variant/70">S</span>
                                    <div className="w-full h-8 rounded-md bg-transparent border-2 border-dashed border-outline-variant/60"></div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <div className="sticky bottom-6 left-0 right-0 flex justify-center px-4 z-30 pointer-events-none">
                        <div className="rounded-full px-6 py-3 shadow-lg flex items-center gap-6 pointer-events-auto border bg-[#FFF8F3] border-[#FF6B35] text-[#2B2419]">
                            <button className="flex flex-col items-center gap-1 transition-colors group hover:opacity-80">
                                <span className="material-symbols-outlined text-[20px] group-hover:scale-110 transition-transform text-[#FF6B35]">add_notes</span>
                                <span className="font-label-sm text-[10px]">Note</span>
                            </button>
                            <div className="w-px h-6 bg-[#FF6B35]/30"></div>
                            <button className="flex flex-col items-center gap-1 transition-colors group hover:opacity-80">
                                <span className="material-symbols-outlined text-[20px] group-hover:scale-110 transition-transform text-[#FF6B35]">mic</span>
                                <span className="font-label-sm text-[10px]">Voice</span>
                            </button>
                            <div className="w-px h-6 bg-[#FF6B35]/30"></div>
                            <button className="flex flex-col items-center gap-1 transition-colors group hover:opacity-80">
                                <span className="material-symbols-outlined text-[20px] group-hover:scale-110 transition-transform text-[#FF6B35]">link</span>
                                <span className="font-label-sm text-[10px]">Link</span>
                            </button>
                        </div>
                    </div>

                </main>
            </div>
        </div>
    )
}
