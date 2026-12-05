import { DollarSign, ShoppingCart, User } from "lucide-react";
import { Card } from "./Card";
import { RecentActivity } from "./RecentActivity";
import { Sumary } from "./Sumary";
import { SalesChart } from "./SalesChart";

export const Dashboard = () => {

    

    return (
        <div>
            <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
            <p className="mt-2 text-slate-500">Visão geral do sistema</p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <Card titulo="Clientes" valor="1.248" info="+12% este mês" icone={User}  />
            <Card titulo="Vendas" valor="R$ 32.450" info="+8% este mês" icone={DollarSign} />
            <Card titulo="Pedidos" valor="328" info="+5% este mês" icone={ShoppingCart} />
        </div>

        <SalesChart />

        <div className="mt-6 grid md:grid-cols-2 gap-4 grid-cols-1">
            <RecentActivity  />
            <Sumary />
        </div>

        
            
        </div>
    )
}; 