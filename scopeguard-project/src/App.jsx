import ScopeguardHero from './components/ScopeguardHero'
import ScopeguardKillers from './components/ScopeguardKillers'
import ScopeguardSimulator from './components/ScopeguardSimulator'
import ScopeguardDependency from './components/ScopeguardDependency'
import ScopeguardDecisions from './components/ScopeguardDecisions'
import ScopeguardVision from './components/ScopeguardVision'

function App() {
  return (
    <div className="w-full bg-slate-900">
      <ScopeguardHero />
      <ScopeguardKillers />
      <ScopeguardSimulator />
      <ScopeguardDependency />
      <ScopeguardDecisions/>
      <ScopeguardVision />
    </div>
  )
}

export default App