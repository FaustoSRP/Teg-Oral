import { useGameTimer } from './hooks/useGameTimer';
import { Dashboard } from './components/Dashboard';
import { ActionQueue } from './components/ActionQueue';

function App() {
  // Initialize game loop
  useGameTimer();

  return (
    <div className="min-h-screen bg-slate-950 p-4 md:p-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-8">
        <header>
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
            TEG ORAL COMMAND
          </h1>
          <p className="text-slate-400 mt-2">Strategic Operations Center</p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Dashboard />
          </div>
          <div className="lg:col-span-1">
            <ActionQueue />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
