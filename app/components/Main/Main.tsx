import { Clientes } from "../Clientes/Clientes";
import { Configuracoes } from "../config/configuracoes";
import { Dashboard } from "../Dashboard/Dashboard";

 type Props = {
    pagina: string;
 }
 
 export const Main = ({pagina}: Props) => {


    return (
        <main  className="flex-1 bg-slate-100 p-8 text-black">

            {pagina === "dashboard" && <Dashboard /> }
            {pagina === "clientes" && <Clientes /> }
            {pagina === "config" && <Configuracoes/>}
        </main>
    )
 };