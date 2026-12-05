import { useState } from "react"
import { Main } from "../Main/Main"
import { SiderBar } from "../Sidebar/Siderbar"

export const App = () => {

    const [pagina, setPagina] = useState('dashboard');

    return(
        <div className="flex max-md:flex-col">
            <SiderBar setPagina={setPagina}/>
            <Main pagina={pagina} />
        </div>
    )
} 