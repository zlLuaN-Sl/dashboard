import React, { useState } from "react"
import { FormList } from "../typeConfig";


export const Account = () => {

    const [perfil, setPerfil] = useState<FormList>(
        {id:0, nome:'', email: '', telefone: '', cargo:'' },
    )

    const [salvo, setSalvo] = useState(false);

    const camposPrrenchidos = perfil.nome.trim() !== "" &&
                              perfil.email.trim() !== "" &&
                              perfil.telefone.trim() !== "" &&
                              perfil.cargo.trim() !== "";

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSalvo(true);

    }


    const inputStyle = "w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100";
    
    const labelStyle = "mb-2 block text-sm font-medium text-slate-700";
    const buttonStyle = "mt-6 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-violet-700 cursor-pointer";

    return ( 
        <form onSubmit={handleSubmit} 
              className="flex-1 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            > 
            <div className="mb-6">
                <h2 className="text-xl font-semibold text-slate-800">
                    Conta
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Gerencie suas informações pessoais.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                <div>
                    <label htmlFor="nome" 
                    className={labelStyle}>Nome:</label>
                    <input id="nome" value={perfil.nome} onChange={e => setPerfil({...perfil, nome:e.target.value})} 
                    className={inputStyle}/>
                </div>

                <div>
                    <label htmlFor="email"
                    className={labelStyle}>E-mail:</label>
                    <input id="email" value={perfil.email} onChange={e => setPerfil({...perfil, email:e.target.value})}
                    className={inputStyle} />
                </div>

                <div> 
                    <label htmlFor="telefone"
                    className={labelStyle}>Telefone:</label>
                    <input id="telefone" value={perfil.telefone} onChange={e => setPerfil({...perfil, telefone:e.target.value})} 
                    className={inputStyle}/>
                </div>

                <div>
                    <label htmlFor="cargo"
                    className={labelStyle}
                    >Cargo:</label>
                    <input id="cargo" value={perfil.cargo} onChange={e => setPerfil({...perfil, cargo:e.target.value})} 
                    className={inputStyle}/>
                </div>

            </div>
            <button type="submit"
                    className={buttonStyle} 
                    disabled={!camposPrrenchidos} > Salvar alterações </button>
            {!camposPrrenchidos && (
                <p className="mt-3 text-sm text-red-500">por favor, preencha todos os campos.</p>
            )}
            {salvo &&
            (<p className="mt-4 text-sm font-medium text-green-600">Alterações salvas com sucesso!</p>

            )}
        </form>
    )
}