export default function Navbar() {
    return (
        <section className="hidden md:flex h-[72px] shrink-0 sticky top-0 z-30 backdrop-blur-sm bg-surface/20 border-b border-outline-variant/30">
            <div className="w-full max-w-[1100px] mx-auto px-margin-desktop flex items-center justify-between">
                <div className="flex items-center gap-2 max-w-[60%] bg-surface-container/35 backdrop-blur-sm border border-outline-variant/40 rounded-full px-4 py-2 shadow-sm">
                    <span className="material-symbols-outlined text-primary text-[18px] shrink-0" style={{ fontVariationSettings: "'FILL' 1" }}>format_quote</span>
                    <p className="font-body-md text-sm italic text-on-surface-variant truncate">The beautiful thing about learning is that no one can take it away from you.</p>
                </div>
                <div className="flex shrink-0 items-center gap-6 text-on-surface-variant">
                    <button className="relative p-2 rounded-full hover:bg-surface-container-low transition-colors">
                        <span className="material-symbols-outlined text-primary">bolt</span>
                        <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full"></span>
                    </button>
                    <button className="p-2 rounded-full hover:bg-surface-container-low transition-colors">
                        <span className="material-symbols-outlined">notifications</span>
                    </button>
                    <div className="w-10 h-10 rounded-full bg-primary-fixed-dim text-on-primary-fixed flex items-center justify-center font-bold text-label-lg border border-outline-variant cursor-pointer">
                        MR
                    </div>
                </div>
            </div>
        </section>
    )
}
