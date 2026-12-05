import { useEffect, useState } from "react"

export const Security = () => {

    const [senhaAtual, setSenhaAtual] = useState("");
    const [novaSenha, setNovaSenha] = useState("");
    const [confirmaSenha, setConfirmaSenha] = useState("");
    const [ suceeso, setSucesso] = useState(false);
    const [doisFatores, setDoisFatores] = useState(false)

    const campoInput = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100";

    const camposPreenchidos = 
    senhaAtual.trim() !== "" && 
    novaSenha.trim() !== "" &&
    confirmaSenha.trim() !== "";

    const senhaDiferente = senhaAtual !== novaSenha;
    const senhasConfere = novaSenha === confirmaSenha;
    const senhaValida = camposPreenchidos && senhaDiferente && senhasConfere;

    useEffect(() => {
        if(!suceeso) return;

        const timer = setTimeout(() => {
            setSucesso(false);
        }, 5000)

        return () => clearTimeout(timer);
    }, [suceeso])

    return (

        <div className="min-w-0 flex-1 border rounded-xl border-slate-200 bg-white p-4 shadow-sm sm:p-6">

            <div className="mb-6">
                <h2 className="text-xl font-semibold text-slate-800">Segurança</h2>
                <p className="mt-1 text-sm text-slate-500">Gerencie a segurança e o acesso à sua conta</p>
            </div>

            <div className="mb-6">

                <label htmlFor="senhaAtual"
                className="mb-2 block text-sm font-medium text-slate-700">
                    Senha Atual
                </label>
                <input 
                    id="senhaAtual"
                    type="password"
                    value={senhaAtual}
                    onChange={(e) => setSenhaAtual(e.target.value)}
                    placeholder="Digite sua senha atual"
                    className={campoInput}
                
                />

            </div>

            <div className="mb-6">

                <label htmlFor="novaSenha"
                className="mb-2 block text-sm font-medium text-slate-700">
                    Nova Senha
                </label>
                <input 
                    id="novaSenha"
                    type="password"
                    value={novaSenha}
                    onChange={(e) => setNovaSenha(e.target.value)}
                    placeholder="Digite sua nova senha"
                    className={campoInput}
                
                />

                {novaSenha !== "" && !senhaDiferente && (
                    <p className="mt-2 text-sm text-red-500">A nova senha precisa ser diferente da senha Atual.</p>
                )}

            </div>

            <div className="mb-6">

                <label htmlFor="confirmaSenha"
                className="mb-2 block text-sm font-medium text-slate-700">
                    Confirme sua senha
                </label>
                <input 
                    id="confirmaSenha"
                    type="password"
                    value={confirmaSenha}
                    onChange={(e) => setConfirmaSenha(e.target.value)}
                    placeholder="Confirme sua nova senha"
                    className={campoInput}
                
                />

                {confirmaSenha !== "" && !senhasConfere && (
                    <p className="mt-2 text-sm text-red-500">As senhas não coincidem.</p>
                )}

            </div>

            <div className="mt-8">
                <button 
                disabled={!senhaValida}
                onClick={() => { 
                    if(!senhaValida) return 
                    setSucesso(true)
                    setSenhaAtual("")
                    setNovaSenha("")
                    setConfirmaSenha("")
                }}
                type="button"
                className="rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-violet-700 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50">
                    Alterar senha
                </button>

                {suceeso && (
                    <p className=" my-2 text-sm text-green-600">Senha alterada com sucesso!</p>
                )}
            </div>

            <div className="mt-8 border-t border-slate-200 pt-6">
                <h3 className="text-lg font-semibold text-slate-800">Autenticação em dois fatores</h3>
                <p className="mt-1 text-sm text-slate-500">Adicione uma camada extra de proteção à sua conta</p>

                <div className="mt-4 flex items-center justify-between gap-4">
                    <div>
                        <p className="text-sm font-medium text-slate-700">{doisFatores ? "Ativado" : "Desativado"}    
                        </p>

                        <p className="text-xs text-slate-500"> {doisFatores ? "Sua conta está com uma camada extra de proteção" : "Sua conta não possui essa proteção ativa"}</p>

                    </div>

                    <button 
                        type="button"
                        onClick={()=> setDoisFatores(!doisFatores)}
                        className={`relative h-6 w-11 rounded-full cursor-pointer transition-colors ${doisFatores ? "bg-violet-600" : "bg-slate-300"}`}
                        aria-pressed={doisFatores}
                    >
                            <span 
                                className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${doisFatores ? "translate-x-5" : "translate-x-0"}`}>
                            </span>
                    </button>
                </div>

            </div>
        </div>
    )
}