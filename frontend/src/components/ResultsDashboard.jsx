import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Download, Maximize2 } from 'lucide-react';
import MetricsChart from './MetricsChart';

const ResultsDashboard = ({ results, originalImage, onReset }) => {
  const [showOriginal, setShowOriginal] = useState(false);

  if (!results) return null;

  const { metrics, visualizedUrl } = results;
  const backendUrl = "http://localhost:8000"; // Same port assumption as used in App.jsx fetch

  // Calculate some aggregate confidence
  const avgConfidence = metrics.reduce((acc, curr) => acc + curr.confidence, 0) / (metrics.length || 1);

  return (
    <div className="w-full flex-grow animate-fade-in flex flex-col pt-4">
      {/* Utility Bar */}
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={onReset}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>New Analysis</span>
        </button>

        <div className="flex items-center gap-3">
           <button className="flex items-center gap-2 bg-dark-panel border border-dark-border py-2 px-4 rounded-lg hover:bg-dark-border transition-colors text-slate-300">
             <Download className="w-4 h-4" />
             <span>Export PDF</span>
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Image Display */}
        <div className="lg:col-span-2 flex flex-col">
          <div className="glass-panel p-2 flex flex-col h-full overflow-hidden group">
             <div className="relative flex-grow flex items-center justify-center bg-dark-bg/50 rounded-lg overflow-hidden min-h-[400px]">
                {/* Images */}
                <img 
                  src={showOriginal ? originalImage : `${backendUrl}${visualizedUrl}`} 
                  alt="Satellite Analysis"
                  className="max-h-[600px] w-auto object-contain transition-opacity duration-500"
                />
                
                {/* Controls overlay */}
                <div className="absolute top-4 right-4 flex gap-2">
                   <button 
                     className="bg-dark-panel/80 hover:bg-brand-primary backdrop-blur-md p-2 rounded-lg text-white transition-colors shadow-lg shadow-black/20"
                     onClick={() => setShowOriginal(!showOriginal)}
                     title="Toggle Original/Segmented"
                   >
                     <Maximize2 className="w-5 h-5" />
                   </button>
                </div>

                {/* Badge */}
                <div className="absolute top-4 left-4 bg-brand-primary/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-white shadow-lg flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                  {showOriginal ? 'Raw Input' : 'AI Segmented'}
                </div>
             </div>

             {/* Image Slider Toggle */}
             <div className="mt-4 px-4 pb-2 flex items-center justify-center">
                <div className="flex items-center gap-3 bg-dark-bg p-1 rounded-xl">
                   <button 
                     onClick={() => setShowOriginal(true)}
                     className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${showOriginal ? 'bg-dark-panel text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
                   >
                     Original
                   </button>
                   <button 
                     onClick={() => setShowOriginal(false)}
                     className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${!showOriginal ? 'bg-brand-primary text-white shadow-md' : 'text-slate-400 hover:text-slate-200'}`}
                   >
                     Segmentation
                   </button>
                </div>
             </div>
          </div>
        </div>

        {/* Metrics Sidebar */}
        <div className="flex flex-col gap-6">
          <div className="glass-panel p-6">
            <div className="flex items-center gap-2 mb-6">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <h3 className="text-xl font-bold text-white">Analysis Results</h3>
            </div>
            
            <div className="mb-6">
               <div className="text-sm text-slate-400 mb-1">Model Confidence</div>
               <div className="flex items-end gap-2">
                  <span className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                    {avgConfidence.toFixed(1)}%
                  </span>
               </div>
            </div>

            <MetricsChart data={metrics} />
          </div>

          <div className="glass-panel p-6 flex-grow">
            <h4 className="text-slate-300 font-medium mb-4">Land Use Breakdown</h4>
            <div className="space-y-4">
              {metrics.sort((a,b) => b.percentage - a.percentage).map((metric, idx) => (
                <div key={idx} className="flex flex-col gap-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-300 font-medium">{metric.type}</span>
                    <span className="text-white font-bold">{metric.percentage}%</span>
                  </div>
                  {/* Progress bar visual */}
                  <div className="w-full h-2 bg-dark-bg rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full bg-gradient-to-r from-brand-primary to-emerald-400" 
                      style={{ width: `${metric.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsDashboard;
