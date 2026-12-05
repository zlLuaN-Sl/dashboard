
export const Sumary = () => {

    const divClass = "flex justify-between border-b border-slate-200 py-3"

    return (
        <div className="flex flex-col rounded-xl bg-white p-6 shadow-sm">
            <h2 className="mb-3 text-xl">Resumo</h2>
            <div className={divClass} >
                <p className="text-slate-500">Vendas Hoje</p>
                <p className="font-semibold">R$ 4.250</p>
            </div>
            <div className={divClass}>
                <p  className="text-slate-500">Novos clientes</p>
                <p  className="font-semibold">24</p>
            </div>
            <div className="flex justify-between">
                <p  className="text-slate-500">Pedidos pendentes</p>
                <p  className="font-semibold">12</p>
            </div>

        </div>
    )
};