import { LayoutDashboard, Users, Settings } from "lucide-react";


type Props = {
    setPagina: (pagina: string) => void;
}


export const SiderBar = ({setPagina}: Props) => {

    const buttonClass = "flex items-center gap-3 cursor-pointer rounded-lg px-4 py-3 text-left transition hover:bg-slate-800 max-md:flex-1 max-md:min-w-0 max-md:justify-center max-md:px-2"

    
    const handleDasd = () => {
        setPagina('dashboard')
    };

    const handleClientes = () => {
        setPagina('clientes')
    };

    const handleConfig = () => {
        setPagina('config')
    };

    return(
        <aside className="min-h-screen w-64 bg-slate-900 text-white p-6 max-md:min-h-0 max-md:w-full">
            <h2 className="mb-8 text-2xl font-bold">Dasboard</h2>

            <nav className="flex flex-col gap-3 max-md:grid max-md:grid-cols-3">
                <button onClick={handleDasd} 
                className={buttonClass}
                >
                    <LayoutDashboard size={20} />
                    Dashboard
                    </button>
                <button onClick={handleClientes} className={buttonClass}
                >
                    <Users size={20} />
                    Clientes
                    </button>
                <button onClick={handleConfig} className={buttonClass}
                >
                    <Settings size={20} />
                    Config.
                </button>
            </nav>
        </aside>
    )
};