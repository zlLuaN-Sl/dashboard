import { LucideIcon, ShoppingCart, UserCog, UserPlus } from "lucide-react";

export const RecentActivity = () => {
    
    

    
    const atividades = [ 
        {
         text:'João adicionou um novo cliente', 
         icone: UserPlus
        },
        {
         text: 'Maria realizou uma compra',
         icone: ShoppingCart
        },
        {
         text:'Pedro atualizou seu cadastro',
         icone: UserCog 
        }
         
        
    ]

    return (
        <div className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="text-2xl my-2">Atividades recentes</h2>

            <div className=" flex flex-col gap-3">
                {atividades.map((item) => {

                    const Icon = item.icone;

                    return (
                        <p key={item.text} className="flex gap-2 border-b border-slate-200 py-3 last:border-b-0"> 
                            <Icon size={20} /> 
                            {item.text}
                        </p>
                    )
                })}
            </div>

        </div>
    )
};