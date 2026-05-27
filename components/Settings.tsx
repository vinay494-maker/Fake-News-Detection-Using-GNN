import React, { useState } from 'react';
import { Settings as SettingsIcon, Save, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react';
import { fetchAvailableModels } from '../services/geminiService';

interface SettingsProps {
  apiKey: string;
  setApiKey: (key: string) => void;
  selectedModel: string;
  setSelectedModel: (model: string) => void;
}

const Settings: React.FC<SettingsProps> = ({ apiKey, setApiKey, selectedModel, setSelectedModel }) => {
  const [loading, setLoading] = useState(false);
  const [models, setModels] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleFetchModels = async () => {
    if (!apiKey) {
      setError("Please enter an API Key first.");
      return;
    }
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      const fetchedModels = await fetchAvailableModels(apiKey);
      setModels(fetchedModels);
      if (fetchedModels.length > 0 && !fetchedModels.includes(selectedModel)) {
        setSelectedModel(fetchedModels[0]);
      }
      setSuccess("Models fetched successfully!");
    } catch (e) {
      setError("Failed to fetch models. Check your API key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-8">
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-3 bg-brand-500/10 rounded-lg">
            <SettingsIcon className="w-8 h-8 text-brand-600 dark:text-brand-500" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">System Configuration</h2>
            <p className="text-gray-500 dark:text-gray-400">Manage API connections and Model parameters</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* API Key Section */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Google Gemini API Key
            </label>
            <div className="relative">
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="AIzaSy..."
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-dark-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none transition-all"
              />
            </div>
            <p className="mt-2 text-xs text-gray-500">
              Your key is stored in memory only. Get one at <a href="https://aistudio.google.com/" target="_blank" className="text-brand-500 hover:underline">Google AI Studio</a>.
            </p>
          </div>

          {/* Model Selection Section */}
          <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
             <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Select AI Model
                </label>
                <button
                  onClick={handleFetchModels}
                  disabled={loading || !apiKey}
                  className="flex items-center space-x-2 text-sm text-brand-600 hover:text-brand-700 disabled:opacity-50"
                >
                  <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                  <span>{loading ? 'Fetching...' : 'Refresh Models'}</span>
                </button>
             </div>
             
             {models.length > 0 ? (
               <select
                 value={selectedModel}
                 onChange={(e) => setSelectedModel(e.target.value)}
                 className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-dark-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
               >
                 {models.map((m) => (
                   <option key={m} value={m}>{m}</option>
                 ))}
               </select>
             ) : (
               <div className="p-4 bg-gray-100 dark:bg-dark-900 rounded-lg text-gray-500 text-sm text-center border border-dashed border-gray-300 dark:border-gray-700">
                 Enter API Key and click Refresh to load available Gemini models.
               </div>
             )}
          </div>

          {/* Messages */}
          {error && (
            <div className="flex items-center space-x-2 text-red-500 bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border border-red-200 dark:border-red-800">
              <AlertCircle className="w-5 h-5" />
              <span>{error}</span>
            </div>
          )}
          
          {success && (
            <div className="flex items-center space-x-2 text-green-500 bg-green-50 dark:bg-green-900/20 p-3 rounded-lg border border-green-200 dark:border-green-800">
              <CheckCircle className="w-5 h-5" />
              <span>{success}</span>
            </div>
          )}

          <div className="pt-6 flex justify-end">
            <button className="flex items-center space-x-2 px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white rounded-lg shadow-md transition-all">
              <Save className="w-5 h-5" />
              <span>Settings Saved (Auto)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;