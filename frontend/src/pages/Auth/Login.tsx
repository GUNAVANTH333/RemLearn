
export default function Login() {
    return (
        <section className="min-h-screen flex flex-col md:flex-row">
            <div className="relative w-full md:w-[40%] flex flex-col justify-center px-margin-mobile py-lg md:px-margin-desktop md:py-xl bg-[#FFF8F3] order-2 md:order-1">
                <div className="absolute top-lg left-margin-mobile md:left-margin-desktop">
                    <a className="flex items-center gap-xs font-headline-md text-headline-md font-semibold text-[#AB3500]" href="/">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>book</span>
                        RemLearn
                    </a>
                </div>

                <div className="max-w-[420px] w-full mx-auto mt-xl md:mt-0">
                    <h1 className="text-[48px] leading-[1.05] font-bold tracking-[-0.03em] text-on-background mb-xs">Welcome back.</h1>
                    <p className="font-body-lg text-body-lg text-on-surface-variant mb-lg">Pick up where your brain left off.</p>

                    <form className="space-y-md">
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
                            <div className="flex justify-between items-center mb-xs">
                                <label className="block font-label-sm text-label-sm text-on-surface" htmlFor="password">Password</label>
                                <a className="font-label-sm text-label-sm text-[#e25925] hover:text-primary" href="#">Forgot password?</a>
                            </div>
                            <input
                                className="w-full bg-[#FFEDE0] border border-outline-variant rounded-xl px-md py-sm outline-none transition-all font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-[#FF6B35] focus:border-[#FF6B35]"
                                type="password"
                                id="password"
                                name="password"
                                placeholder="••••••••"
                            />
                        </div>

                        <button className="w-full bg-[#e25925] text-white rounded-xl py-sm font-label-lg text-label-lg shadow-sm hover:bg-primary transition-colors" type="submit">
                            Log in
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
                        New here? <a className="font-bold text-[#e25925] hover:text-primary" href="/register">Create an account →</a>
                    </p>
                </div>
            </div>

            <div className="relative w-full md:w-[60%] flex flex-col justify-between overflow-hidden px-margin-mobile py-lg md:px-margin-desktop md:py-xl bg-[#e25925] text-white order-1 md:order-2 min-h-[50vh] md:min-h-screen rounded-b-3xl md:rounded-none md:rounded-l-3xl shadow-xl">

                <div className="relative z-10">
                    <span className="inline-block px-sm py-xs mb-md bg-white/20 backdrop-blur-sm rounded-full font-label-sm text-label-sm text-white uppercase tracking-wider font-bold">Your Weekly Loop</span>
                    <h2 className="font-headline-lg text-headline-lg text-white max-w-[28rem]">Last week, you logged 12 things. Let's see what stuck.</h2>
                </div>

                <div className="relative z-10 flex-1 flex flex-col justify-center gap-md my-lg md:my-0">
                    <div className="bg-[#FFEDE0] text-on-surface p-md rounded-2xl shadow-lg border border-white/20 transform -rotate-2 max-w-[24rem] ml-auto md:mr-xl">
                        <div className="flex items-center gap-sm mb-sm">
                            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>code</span>
                            <h3 className="font-headline-md text-headline-md text-on-surface">React Server Components</h3>
                        </div>
                        <div className="flex items-center justify-between mb-xs">
                            <span className="font-label-sm text-label-sm text-on-surface-variant">Recall Rate</span>
                            <span className="font-label-sm text-label-sm text-tertiary font-bold">78%</span>
                        </div>
                        <div className="w-full h-2 bg-surface-container-highest rounded-full">
                            <div className="h-2 bg-tertiary-container rounded-full" style={{ width: '78%' }}></div>
                        </div>
                    </div>

                    <div className="bg-surface-container-lowest text-on-surface p-md rounded-2xl shadow-xl border border-white/40 transform rotate-3 max-w-[280px] self-start">
                        <div className="flex items-center gap-sm">
                            <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>quiz</span>
                            <div>
                                <h4 className="font-label-lg text-label-lg font-bold text-on-surface">Today's Quiz</h4>
                                <p className="font-label-sm text-label-sm text-on-surface-variant">4 questions ready</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="relative z-10 mt-auto pt-md text-center md:text-left">
                    <p className="font-body-lg text-body-lg text-white/90 italic">✦ Remember what you learn. Actually.</p>
                </div>
            </div>
        </section>
    )
}
