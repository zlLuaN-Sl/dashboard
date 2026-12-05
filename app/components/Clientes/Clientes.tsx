import { Plus, Search } from "lucide-react";
import { Client, ClientList } from "./ClienteList";
import { ClientForm } from "./ClienteForm";
import { useState } from "react";

export const Clientes = () => {

  const [pesquisar, setPesquisar] = useState("");
  const [ mostrarForm, setMostrarForm] = useState(false);
  const [clienteEditado, setClienteEditado] = useState<Client | null>(null)
  const [ clientes, setClientes ] = useState<Client[]>(
    [
    {id:0, name:'joão Silva', email:'joaosilva@gmail.com'},
    {id:1, name:'Maria Souza', email:'mariasouza@gmail.com'},
    {id:2, name:'Pedro Santos', email:'pedrosantos@gmail.com'},
    {id:3, name:'Ana Oliveira', email:'anaoliveira@gmail.com'}
]
  )

  
  const addClientes = (cliente: Client) => {

    if(!cliente.name || !cliente.email) return;
    setClientes( prevClientes => [...prevClientes, cliente ] )

  }

  const fecharForm = () => {
    setMostrarForm(false)
    setClienteEditado(null)
  };

  const deletarCliente = (id:number) => {
      setClientes((item) => 
        item.filter((keyId) => keyId.id !== id)
      )
  }

  const editarCliente = (cliente: Client) => {
    setClienteEditado(cliente);
    setMostrarForm(true);
  }

  const atualizarCliente = (clienteAtualizado: Client) => {
    setClientes(prevClientes => 
      prevClientes.map(cliente => 
        cliente.id === clienteAtualizado.id ? clienteAtualizado : cliente
      )
    );
  };


  const clientesFiltrados = clientes.filter((cliente) => {
      return cliente.name.toLowerCase().includes(pesquisar.toLowerCase()) || cliente.email.toLowerCase().includes(pesquisar.toLowerCase());
  })

  return (
    <div>

      <header>
        <div>
            <div className="flex justify-between items-center">
                <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Clientes</h1>

                <button 
                  className="cursor-pointer border text-sm rounded-md px-2 md:p-3 py-2 bg-[#0f172b] hover:bg-blue-900 text-white transition flex items-center gap-1" 
                  onClick={() => {
                    setMostrarForm(true); 
                    setClienteEditado(null)
                    }}> 
                  <Plus size={17}/>  
                Novo Cliente 
                </button>
               
            </div>

             {mostrarForm && (
                   <ClientForm 
                   adcCliente={addClientes} 
                   atualizarCliente={atualizarCliente}
                   fecharForm={fecharForm}
                   clienteEditado={clienteEditado}
                   
                   />
                )}

            <p className="text-lg md:text-xl my-4">Gerencie os clientes cadastrados</p>
        </div>
      </header>

        <div className="mt-6 flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <Search size={20} className="text-slate-400" />

            <input
            type="text"
            placeholder="Pesquisar cliente..."
            className="flex-1 bg-transparent outline-none placeholder:text-slate-400"
            value={pesquisar}
            onChange={e => setPesquisar(e.target.value)}
            />
        </div>
        <div>   
            <ClientList clientes={clientesFiltrados} deletarCliente={deletarCliente} editarCliente={editarCliente} />
    
        </div>
    </div>

  );
};
