import ScopeGuardHero from './components/ScopeGuardHero'
import ScopeGuardKillers from './components/ScopeGuardKillers'
import ScopeGuardSimulator from './components/ScopeGuardSimulator'
import ScopeGuardDependency from './components/ScopeGuardDependency'
import ScopeGuardDecisions from './components/ScopeGuardDecisions'
import ScopeGuardVision from './components/ScopeGuardVision'

function App() {
  return (
    <div className="w-full bg-slate-900">
      <ScopeGuardHero />
      <ScopeGuardKillers />
      <ScopeGuardSimulator />
      <ScopeGuardDependency />
      <ScopeGuardDecisions/>
      <ScopeGuardVision />
    </div>
  )
}

export default App