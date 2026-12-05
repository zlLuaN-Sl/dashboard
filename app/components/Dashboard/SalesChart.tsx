import {LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer} from "recharts";

const dados = [
    { dia: "Seg", vendas: 3200 },
    { dia: "Ter", vendas: 4100 },
    { dia: "Qua", vendas: 2800 },
    { dia: "Qui", vendas: 5200 },
    { dia: "Sex", vendas: 4600 },
    { dia: "Sáb", vendas: 6100 },
    { dia: "Dom", vendas: 5400 }
]

export const SalesChart = () => {
    return (
        <div className="bg-white rounded-xl shadow-sm p-6 mt-4">
             <h2 className="text-center my-4 text-1xl md:text-2xl">Vendas nos últimos 7 dias</h2>
             <div className="h-[220px] md:h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={dados}>
                            <CartesianGrid />
                            <XAxis dataKey="dia" />
                            <YAxis 
                            width={70}
                            tick={{fontSize: 13}}
                            tickFormatter={(valor) => {
                                return `R$ ${valor.toLocaleString("pt-BR")}`
                            }} />
                            <Tooltip 
                            formatter={(valor) => {
                                return `R$ ${valor?.toLocaleString("pt-BR")}`
                            }}
                            />
                            <Line 
                            type="monotone" stroke="#8884d8" strokeWidth={2} dot
                            dataKey="vendas" />
                    </LineChart>
                </ResponsiveContainer> 
             </div>
        </div>
    )
};