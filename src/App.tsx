import { AntiCheat } from './components/AntiCheat';
import { GameScreen } from './components/GameScreen';

function App() {
  return (
    <AntiCheat>
      <div className="min-h-screen bg-enterprise-gray flex flex-col">
        <header className="bg-white border-b border-gray-200 py-4 px-6 shadow-sm">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {/* Placeholder Logo */}
              <div className="w-8 h-8 bg-blue-600 rounded-md"></div>
              <h1 className="text-lg font-semibold text-gray-800 tracking-tight">Cognitive Assessment Platform</h1>
            </div>
            <div className="text-sm text-gray-500">
              Session ID: {Math.random().toString(36).substr(2, 8).toUpperCase()}
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-7xl mx-auto w-full p-6">
          <GameScreen />
        </main>

        <footer className="py-6 text-center text-xs text-gray-400">
          © 2024 Cognitive Systems Inc. All rights reserved. Assessment environment.
        </footer>
      </div>
    </AntiCheat>
  );
}

export default App;
