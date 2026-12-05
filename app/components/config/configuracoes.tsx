import { useState } from "react"
import { Account } from "./components/Account"
import { ConfigSidebar } from "./components/ConfigSidebar";
import { Preferences } from "./components/Preferences";
import { Security } from "./components/Security";

export const Configuracoes = () => {

    const [abaAtiva, setAbaAtiva] = useState("account")

    return(

        <div>
            <div className="flex flex-col gap-6 md:flex-row">

                <ConfigSidebar
                    abaAtiva={abaAtiva}
                    setAbaAtiva={setAbaAtiva}
                />

                <div className="flex-1">
                    {abaAtiva === "account" && <Account />}
                    {abaAtiva === "preferences" && <Preferences/>}
                    {abaAtiva === "security" && <Security />}
                </div>

            </div>
        </div>
    )
}

