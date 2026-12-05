import { useState } from "react"

export const Preferences = () => {

    const [emailNotification, setEmailNotification] = useState(true);
    const [language, setLanguage] = useState("pt-BR");
    const [dateFormat, setDateFormat] = useState("DD/MM/YYYY");
    const [timeZone, setTimeZone] = useState("America/Sao_Paulo");
    const [timeFormat, setTimeFormat] = useState("24h");



    return(

        <div className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-slate-800">
          preferências
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          personalize suas preferências.
        </p>
      </div>

      <div className="mt-8">
        <h3 className="text-base font-semibold text-slate-800">
            Notificações
        </h3>
        <p className="mt-1 text-sm text-slate-500">Gerencie como você recebe notificações.</p>
      </div>


     <div className="mt-6 flex items-center justify-between gap-4 border-b border-slate-200 py-4">
        <div>
            <h4 className="text-sm font-medium text-slate-800">Receba notificações por e-mail.</h4>

            <p className="mt-1 text-sm text-slate-500">  Receba atualizações e novidades por e-mail.</p>
        </div>

        <button 
            type="button"
            onClick={()=> setEmailNotification(!emailNotification)}
            className={`relative h-6 w-11 rounded-full cursor-pointer transition-colors ${emailNotification ? "bg-violet-600" : "bg-slate-300"}`}
            aria-label="Ativar ou desativar notificações por e-mail"
            aria-pressed={emailNotification}
            >
            <span className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${emailNotification ? "translate-x-5" : "translate-x-0"}`}>

            </span>
        </button>

     </div>

     <div className="mt-8">
        <h3 className="text-base font-semibold text-slate-800">Linguagem e Região</h3>

        <p className="mt-1 text-sm text-slate-500">Configure suas preferências de idioma e região.</p>
      

      <div className="mt-6">
        <label
          htmlFor="language"
          className="mb-2 block text-sm font-medium text-slate-700"
        > Linguagem </label>

        <select
          id="language"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100">
          <option value="pt-BR">Português (Brasil)</option>
          <option value="en-US">English (United States)</option>
          <option value="es-ES">Español</option>
        </select>
      </div>

      <div className="mt-6">
        <label
          htmlFor="dateFormat"
          className="mb-2 block text-sm font-medium text-slate-700"
          > Data </label>

        <select
          id="dateFormat"
          value={dateFormat}
          onChange={(e) => setDateFormat(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
        >
          <option value="DD/MM/YYYY"> DD/MM/YYYY (28/11/2026)</option>
          <option value="MM/DD/YYYY"> MM/DD/YYYY (11/28/2026)</option>
        </select>
      </div>

      </div>

      <div className="mt-8">
        <h3 className="text-base font-semibold text-slate-800">
          Data & Hora
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          Configure suas preferências de data e hora.
        </p>

        
        <div className="mt-6">
            <label
              htmlFor="timeZone"
              className="mb-2 block text-sm font-medium text-slate-700"
              > Fuso horário </label>

            <select
              id="timeZone"
              value={timeZone}
              onChange={(e) => setTimeZone(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            >
            <option value="America/Sao_Paulo">Brasília (GMT-3)</option>
            <option value="America/New_York">New York (GMT-5/-4)</option>
            <option value="Europe/London">London (GMT+0/+1)</option>
            </select>
          </div>

          <div className="mt-6">
              <label
                  htmlFor="timeFormat"
                  className="mb-2 block text-sm font-medium text-slate-700"
                  > Formato de hora </label>

              <select
                  id="timeFormat"
                  value={timeFormat}
                  onChange={(e) => setTimeFormat(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
              >
                <option value="24h">24 horas (14:30)</option>
                <option value="12h">12 horas (2:30 PM)</option>
              </select>
        </div>
        </div>
      </div>
      
    )
}