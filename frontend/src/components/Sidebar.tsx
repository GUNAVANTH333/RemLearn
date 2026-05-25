export default function SideBar() {
    const features = [
        {id:"today",logo:"today",title:"Today",path:"#",active:true},
        {id:"topics",logo:"category",title:"All Topics",path:"#",active:false},
        {id:"quiz",logo:"quiz",title:"Weekly Quiz",path:"#",active:false},
        {id:"insights",logo:"insights",title:"Insights",path:"#",active:false},
    ]
    return (
        <section className="hidden md:flex bg-surface-container-low flex-col py-8 px-4 gap-4 fixed top-0 left-0 w-[240px] h-screen z-40 shadow-sm">
            <div>
                <a className="flex items-center gap-xs font-headline-md text-headline-md font-semibold text-[#AB3500]" href="#">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>book</span>
                    RemLearn
                </a>
                <p className="text-xs tracking-wider ml-1.5 text-[#594139]">Track Your Knowledge</p>
            </div>
            <div className="flex flex-col h-full justify-between">
                <div className="flex flex-col flex-grow gap-2 mt-4">
                    {features.map((item) =>
                        <a key={item.id} href={item.path} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${item.active ? "bg-primary-fixed text-primary font-bold" : "text-on-surface-variant font-semibold hover:bg-surface-container-high"}`}>
                            <span className="material-symbols-outlined" style={{ fontVariationSettings: item.active ? "'FILL' 1" : "'FILL' 0" }}>{item.logo}</span>
                            <h3 className="font-label-lg text-label-lg">{item.title}</h3>
                        </a>
                    )}
                </div>
                <div>
                    <a href="#" className="flex items-center gap-3 px-4 py-3 text-on-surface-variant font-semibold rounded-xl hover:bg-surface-container-high transition-all">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>settings</span>
                        <h3 className="font-label-lg text-label-lg">Settings</h3>
                    </a>
                </div>
            </div>
        </section>
    )
}
