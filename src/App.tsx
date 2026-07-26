import { useState } from 'react'
import { Dashboard } from './components/Dashboard'
import { ConsultorDetalhe } from './components/ConsultorDetalhe'
import { SeletorPeriodo } from './components/SeletorPeriodo'
import type { Periodo } from './types'

type Tela = { tipo: 'dashboard' } | { tipo: 'detalhe'; idConsultor: string }

function App() {
  const [periodo, setPeriodo] = useState<Periodo>('2026-07')
  const [tela, setTela] = useState<Tela>({ tipo: 'dashboard' })

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
        <h1 className="text-lg font-semibold text-blue-950">InsightRx</h1>
        <SeletorPeriodo periodo={periodo} aoAlterar={setPeriodo} />
      </header>

      <main className="p-4">
        {tela.tipo === 'dashboard' ? (
          <Dashboard
            periodo={periodo}
            aoSelecionarConsultor={(idConsultor) => setTela({ tipo: 'detalhe', idConsultor })}
          />
        ) : (
          <ConsultorDetalhe
            idConsultor={tela.idConsultor}
            periodo={periodo}
            aoVoltar={() => setTela({ tipo: 'dashboard' })}
          />
        )}
      </main>
    </div>
  )
}

export default App
