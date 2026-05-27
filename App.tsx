import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Network, 
  Database, 
  Settings as SettingsIcon, 
  Menu, 
  X, 
  Moon, 
  Sun 
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import AnalysisView from './components/AnalysisView';
import Settings from './components/Settings';
import { NewsItem, AppView } from './types';

// Mock Data Generator
const generateMockData = (): NewsItem[] => {
  return Array.from({ length: 20 }).map((_, i) => ({
    id: `mock-${i}`,
    content: `Sample news content ${i} regarding global events...`,
    source: i % 2 === 0 ? 'Verified News' : 'Unknown Blog',
    timestamp: new Date().toISOString(),
    propagationNodes: Math.floor(Math.random() * 500) + 50,
    credibilityScore: Math.random(),
    isFake: Math.random() > 0.6, // 40% chance fake
    confidence: 0.85 + (Math.random() * 0.14),
    type: 'training',
    processed: true
  }));
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // App State
  const [apiKey, setApiKey] = useState('');
  const [selectedModel, setSelectedModel] = useState('gemini-2.0-flash');
  const [data, setData] = useState<NewsItem[]>([]);

  // Initialize
  useEffect(() => {
    setData(generateMockData());
    // Check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
    }
  }, []);

  // Theme Toggle Effect
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleAddData = (item: NewsItem) => {
    setData(prev => [item, ...prev]);
  };

  const NavItem = ({ view, icon: Icon, label }: any) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
        currentView === view 
          ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30' 
          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-dark-800'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-950 flex transition-colors duration-200">
      
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-dark-900 border-r border-gray-200 dark:border-gray-800 transform transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0`}>
        <div className="h-full flex flex-col">
          <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
                <Network className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-600 to-purple-600">
                NeuroGraph
              </span>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-2 text-gray-500">
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 p-4 space-y-2">
            <NavItem view={AppView.DASHBOARD} icon={LayoutDashboard} label="Dashboard" />
            <NavItem view={AppView.ANALYZE} icon={Network} label="GNN Analysis" />
            <NavItem view={AppView.DATASET} icon={Database} label="Datasets" />
            <NavItem view={AppView.SETTINGS} icon={SettingsIcon} label="Settings" />
          </nav>

          <div className="p-4 border-t border-gray-200 dark:border-gray-800">
            <div className="bg-brand-50 dark:bg-dark-800 p-4 rounded-xl">
              <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Active Model</h4>
              <p className="text-sm font-mono text-brand-600 dark:text-brand-400 truncate">
                {selectedModel}
              </p>
              <div className="mt-2 flex items-center text-xs text-green-600">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                Online
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white dark:bg-dark-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-6">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-gray-600">
            <Menu className="w-6 h-6" />
          </button>
          
          <h1 className="text-xl font-semibold text-gray-800 dark:text-white">
            {currentView === AppView.DASHBOARD && 'Overview'}
            {currentView === AppView.ANALYZE && 'Graph Neural Network Detector'}
            {currentView === AppView.DATASET && 'Data Management'}
            {currentView === AppView.SETTINGS && 'System Configuration'}
          </h1>

          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-lg bg-gray-100 dark:bg-dark-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-700 transition-colors"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-auto p-4 lg:p-8">
          {currentView === AppView.DASHBOARD && <Dashboard data={data} />}
          
          {currentView === AppView.ANALYZE && (
            <AnalysisView 
              apiKey={apiKey} 
              selectedModel={selectedModel} 
              onAddData={handleAddData} 
            />
          )}

          {currentView === AppView.DATASET && (
            <div className="bg-white dark:bg-dark-800 rounded-xl shadow border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-gray-600 dark:text-gray-300">
                  <thead className="bg-gray-50 dark:bg-dark-900 text-xs uppercase font-semibold text-gray-500 border-b border-gray-200 dark:border-gray-700">
                    <tr>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Source</th>
                      <th className="px-6 py-4">Confidence</th>
                      <th className="px-6 py-4">Prop. Nodes</th>
                      <th className="px-6 py-4">Type</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {data.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-dark-700/50">
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${item.isFake ? 'bg-red-100 text-red-600 dark:bg-red-900/30' : 'bg-green-100 text-green-600 dark:bg-green-900/30'}`}>
                            {item.isFake ? 'FAKE' : 'REAL'}
                          </span>
                        </td>
                        <td className="px-6 py-4">{item.source}</td>
                        <td className="px-6 py-4 font-mono">{(item.confidence * 100).toFixed(1)}%</td>
                        <td className="px-6 py-4">{item.propagationNodes}</td>
                        <td className="px-6 py-4 uppercase text-xs">{item.type}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {currentView === AppView.SETTINGS && (
            <Settings 
              apiKey={apiKey} 
              setApiKey={setApiKey} 
              selectedModel={selectedModel} 
              setSelectedModel={setSelectedModel} 
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;