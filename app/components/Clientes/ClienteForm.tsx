import { FormEvent, useEffect, useState } from "react";
import { Client } from "./ClienteList";

  type Props = {
    adcCliente: (cliente: Client) => void
    atualizarCliente: (cliente: Client) => void
    fecharForm: () => void
    clienteEditado: Client | null;
  }


export const ClientForm = ({adcCliente, fecharForm, clienteEditado, atualizarCliente}: Props) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if(clienteEditado) {
      setName(clienteEditado.name);
      setEmail(clienteEditado.email);
    }
  }, [clienteEditado]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if(!name || !email) {
      alert('Preencha todos os campos!!')
      return;
    } 

    if(clienteEditado) {
      const clienteAtualizado: Client = {
        id: clienteEditado.id,
        name,
        email

    }
    atualizarCliente(clienteAtualizado);
    } else {
      const newCliente: Client = {
        id: Date.now(),
        name,
        email

    }
      adcCliente(newCliente);
    }

    
    fecharForm();
    

    setName("");
    setEmail("");
  };

  const handleCancel = () => {
    setName("");
    setEmail("");
    fecharForm();
  };



  return (
    <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-slate-800">Novo cliente</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Nome</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Digite o nome"
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">E-mail</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seuemail@exemplo.com"
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={handleCancel}
            className="cursor-pointer rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="cursor-pointer rounded-md bg-[#0f172b] px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-900"
          >
            Salvar
          </button>
        </div>
      </form>
    </div>
  );
};