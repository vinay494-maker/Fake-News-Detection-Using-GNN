import React, { useState } from 'react';
import { NewsItem } from '../types';
import { analyzeNewsWithGemini } from '../services/geminiService';
import { Play, Loader2, AlertTriangle, Check, Network, FileText, Image as ImageIcon } from 'lucide-react';

interface AnalysisViewProps {
  apiKey: string;
  selectedModel: string;
  onAddData: (item: NewsItem) => void;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ apiKey, selectedModel, onAddData }) => {
  const [inputContent, setInputContent] = useState('');
  const [inputType, setInputType] = useState<'text' | 'image'>('text');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<NewsItem | null>(null);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!inputContent) return;
    if (!apiKey) {
      setError("Please configure your Gemini API Key in Settings first.");
      return;
    }

    setIsAnalyzing(true);
    setError('');
    setResult(null);

    try {
      // Simulate network delay for "Graph Construction"
      await new Promise(r => setTimeout(r, 1500));

      const analysis = await analyzeNewsWithGemini(apiKey, selectedModel, inputContent);
      
      const newItem: NewsItem = {
        id: Date.now().toString(),
        content: inputContent,
        source: inputType === 'image' ? 'Image Analysis' : 'Manual Entry',
        timestamp: new Date().toISOString(),
        propagationNodes: analysis.nodes,
        credibilityScore: analysis.isFake ? (1 - analysis.confidence) : analysis.confidence,
        isFake: analysis.isFake,
        confidence: analysis.confidence,
        type: 'test',
        processed: true,
        reasoning: analysis.reasoning
      };

      setResult(newItem);
      onAddData(newItem);

    } catch (e) {
      setError("Analysis failed. Please check your API usage or try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Left Column: Input */}
      <div className="space-y-6">
        <div className="bg-white dark:bg-dark-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-dark-900 flex items-center justify-between">
            <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-brand-500" />
              Input Data
            </h3>
            <div className="flex bg-gray-200 dark:bg-dark-800 rounded-lg p-1 text-xs font-medium">
              <button
                onClick={() => setInputType('text')}
                className={`px-3 py-1 rounded-md transition-all ${inputType === 'text' ? 'bg-white dark:bg-dark-700 shadow text-brand-600' : 'text-gray-500'}`}
              >
                Text
              </button>
              <button
                onClick={() => setInputType('image')}
                className={`px-3 py-1 rounded-md transition-all ${inputType === 'image' ? 'bg-white dark:bg-dark-700 shadow text-brand-600' : 'text-gray-500'}`}
              >
                Image URL
              </button>
            </div>
          </div>
          
          <div className="p-6">
            <textarea
              className="w-full h-48 p-4 bg-gray-50 dark:bg-dark-900 border border-gray-200 dark:border-gray-700 rounded-xl resize-none focus:ring-2 focus:ring-brand-500 outline-none transition-all text-sm"
              placeholder={inputType === 'text' ? "Paste news article text here..." : "Paste image URL here..."}
              value={inputContent}
              onChange={(e) => setInputContent(e.target.value)}
            />
            
            {error && (
              <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/20 text-red-600 text-sm rounded-lg flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                {error}
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing || !inputContent}
                className="flex items-center gap-2 px-6 py-3 bg-brand-600 hover:bg-brand-700 disabled:bg-gray-400 text-white rounded-lg shadow-lg shadow-brand-500/30 transition-all transform active:scale-95"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Processing GNN...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 fill-current" />
                    <span>Run Analysis</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Technical Specs Card */}
        <div className="bg-white dark:bg-dark-800 rounded-xl shadow border border-gray-200 dark:border-gray-700 p-6">
            <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Pipeline Status</h4>
            <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-300">Text Encoder</span>
                    <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 rounded text-xs">BERT-Base Ready</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-300">Graph Layer</span>
                    <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded text-xs">GraphSAGE Active</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-300">LLM Inference</span>
                    <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded text-xs">{selectedModel || 'Pending'}</span>
                </div>
            </div>
        </div>
      </div>

      {/* Right Column: Visualization & Results */}
      <div className="space-y-6">
        <div className="relative h-[400px] bg-dark-950 rounded-xl shadow-inner border border-gray-800 overflow-hidden flex flex-col items-center justify-center">
            {/* Background Grid */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#4b5563 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            
            {!result && !isAnalyzing && (
                <div className="text-center z-10">
                    <Network className="w-16 h-16 text-gray-700 mx-auto mb-4" />
                    <p className="text-gray-500">Waiting for data input...</p>
                </div>
            )}

            {isAnalyzing && (
                <div className="flex flex-col items-center z-10">
                    <div className="relative">
                        <div className="w-24 h-24 border-4 border-brand-500/30 border-t-brand-500 rounded-full animate-spin"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                             <Network className="w-8 h-8 text-brand-500 animate-pulse" />
                        </div>
                    </div>
                    <p className="text-brand-400 mt-6 font-mono text-sm animate-pulse">Constructing Propagation Graph...</p>
                </div>
            )}

            {result && !isAnalyzing && (
                <div className="w-full h-full p-6 flex flex-col z-10 relative">
                    <div className="absolute top-4 right-4">
                        <span className={`px-4 py-1.5 rounded-full text-sm font-bold shadow-lg ${result.isFake ? 'bg-red-500 text-white' : 'bg-green-500 text-white'}`}>
                            {result.isFake ? 'FAKE DETECTED' : 'VERIFIED REAL'}
                        </span>
                    </div>

                    <div className="mt-auto bg-dark-900/80 backdrop-blur-md rounded-lg p-4 border border-gray-700">
                        <h4 className="text-white font-bold mb-2">Analysis Results</h4>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <p className="text-gray-400">Confidence</p>
                                <p className="text-brand-400 font-mono text-lg">{(result.confidence * 100).toFixed(1)}%</p>
                            </div>
                            <div>
                                <p className="text-gray-400">Prop. Nodes</p>
                                <p className="text-purple-400 font-mono text-lg">{result.propagationNodes}</p>
                            </div>
                            <div className="col-span-2">
                                <p className="text-gray-400">GNN Reasoning</p>
                                <p className="text-gray-200 mt-1 text-xs leading-relaxed">{result.reasoning}</p>
                            </div>
                        </div>
                    </div>
                    
                    {/* Simulated Nodes Visualization */}
                    <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-40">
                         {/* Central Node */}
                         <div className={`w-8 h-8 rounded-full shadow-[0_0_20px_rgba(0,0,0,0.5)] ${result.isFake ? 'bg-red-500' : 'bg-green-500'}`}></div>
                         {/* Satellites */}
                         {Array.from({ length: 6 }).map((_, i) => (
                             <div 
                                key={i}
                                className="absolute w-3 h-3 bg-gray-400 rounded-full"
                                style={{
                                    transform: `rotate(${i * 60}deg) translate(80px) rotate(-${i * 60}deg)`
                                }}
                             />
                         ))}
                         <svg className="absolute inset-0 w-full h-full">
                            {Array.from({ length: 6 }).map((_, i) => (
                                <line 
                                    key={i}
                                    x1="50%" y1="50%" 
                                    x2={`${50 + 20 * Math.cos(i * 60 * Math.PI / 180)}%`} 
                                    y2={`${50 + 20 * Math.sin(i * 60 * Math.PI / 180)}%`} 
                                    stroke="gray" 
                                    strokeWidth="1"
                                    strokeDasharray="4"
                                />
                            ))}
                         </svg>
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default AnalysisView;