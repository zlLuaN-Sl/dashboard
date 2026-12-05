import { Pencil, Trash2 } from "lucide-react"; 

export type Client = {
    id: number
    name: string;
    email: string
}
 
type Props = {
    clientes: Client[]
    deletarCliente: (id:number) => void
    editarCliente: (cliente: Client) => void
}

export const ClientList = ({clientes, deletarCliente, editarCliente}: Props) => {
    return (
        <div className="mt-6 overflow-hidden rounded-xl bg-white shadow-sm">

            <div className="hidden md:grid grid-cols-3 bg-slate-50 px-6 py-3 text-sm font-semibold text-slate-500">
                <p>Nome</p>
                <p>E-mail</p>
                <p>Ações</p>
            </div>
            <ul >
                {clientes.map(item => (
                   <li
                            key={item.id}
                            className="grid grid-cols-1 gap-3 border-b border-slate-100 px-6 py-4 transition hover:bg-slate-50 md:grid-cols-3 md:items-center md:gap-0">
                        <div>
                            <p className="font-medium text-slate-700">{item.name}</p>
                            <p className="text-sm text-slate-500 md:hidden">{item.email}</p>
                        </div>

                        <p className="hidden text-slate-500 md:block">{item.email}</p>

                        <div className="flex gap-2 md:justify-start">
                            <button
                                className="cursor-pointer rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-blue-600" 
                                onClick={() => editarCliente(item)}>
                                    <Pencil size={18} />
                            </button>

                            <button
                                className="cursor-pointer rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-red-600" 
                                onClick={() => deletarCliente(item.id)}>
                                    
                                    <Trash2 size={18} />
                            </button>
                        </div>
                    </li>
                ))}
            </ul> 
        </div>
    )
}