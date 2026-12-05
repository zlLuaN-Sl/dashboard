import { LucideIcon } from "lucide-react";

type Props = {
    titulo: string;
    valor: string;
    info: string;
    icone: LucideIcon
}

export const Card = ({titulo, valor, info, icone}: Props) => {
    
        const Icon = icone; 

    return (
        <div className="flex flex-col rounded-xl bg-white p-6 shadow-sm">
            <Icon />
            <h1 className="text-sm font-medium text-slate-500">{titulo}</h1>
            <h2 className="mt-2 text-2xl font-bold text-slate-800">{valor}</h2>
            <p className="mt-2 text-sm text-slate-500">{info}</p>
        </div>
    )
}; 