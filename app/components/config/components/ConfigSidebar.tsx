import { Settings2, ShieldCheck, User } from "lucide-react";

type Props = {
    abaAtiva: string;
    setAbaAtiva: (aba:string) => void;
}


export const ConfigSidebar = ({abaAtiva, setAbaAtiva}: Props) => {
    return (
        <aside className="w-full md:w-56 shrink-0 rounded-xl border border-slate-200 bg-white p-3"> 


            <button type="button"
            className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors cursor-pointer ${abaAtiva === "account" ? "bg-violet-100 text-violet-700" : "text-slate-600 hover:bg-slate-100" }`}
            
            onClick={()=> setAbaAtiva("account")}>
                <User size={18} />
                Account
            </button>
            <button type="button"
            className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors cursor-pointer ${abaAtiva === "preferences" ? "bg-violet-100 text-violet-700" : "text-slate-600 hover:bg-slate-100" }`} 
            onClick={() => setAbaAtiva("preferences")}>
                <Settings2 size={18} />
                Preferences
            </button>
            <button type="button"
            className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors cursor-pointer ${abaAtiva === "security" ? "bg-violet-100 text-violet-700" : "text-slate-600 hover:bg-slate-100" }`}
            onClick={()=> setAbaAtiva("security")}>
                <ShieldCheck size={18} />
                Security
            </button>

        </aside>
    )
}