import { useState } from 'react';
import { Activity, Map as MapIcon, Layers } from 'lucide-react';
import UploadZone from './components/UploadZone.jsx';
import ResultsDashboard from './components/ResultsDashboard.jsx';

function App() {
  const [analysisStatus, setAnalysisStatus] = useState('idle'); // idle, uploading, analyzing, complete, error
  const [results, setResults] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [uploadedImageUrl, setUploadedImageUrl] = useState(null);

  const handleUpload = async (file) => {
    setAnalysisStatus('uploading');
    setErrorMsg('');
    
    // Create a local blob url for immediate preview
    const objectUrl = URL.createObjectURL(file);
    setUploadedImageUrl(objectUrl);
    
    // Create FormData
    const formData = new FormData();
    formData.append('file', file);

    try {
      setAnalysisStatus('analyzing');
      const response = await fetch('http://localhost:8000/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Server returned status: ${response.status}`);
      }

      const data = await response.json();
      setResults(data);
      setAnalysisStatus('complete');

    } catch (err) {
      console.error("Upload error", err);
      setErrorMsg(err.message || "An error occurred during upload or analysis. Is the FastAPI backend running on port 8000?");
      setAnalysisStatus('error');
    }
  };

  const handleReset = () => {
    if (uploadedImageUrl) {
        URL.revokeObjectURL(uploadedImageUrl);
    }
    setUploadedImageUrl(null);
    setResults(null);
    setAnalysisStatus('idle');
  };

  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col items-center bg-dark-bg">
      {/* Header */}
      <header className="w-full max-w-6xl mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-brand-primary/20 rounded-xl ring-1 ring-brand-primary/30">
            <MapIcon className="w-8 h-8 text-brand-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-brand-primary to-emerald-400 bg-clip-text text-transparent">AI Satellite Analytics</h1>
            <p className="text-slate-400 text-sm">Deep learning land-use segmentation</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-6xl flex-grow flex flex-col">
        {analysisStatus === 'idle' || analysisStatus === 'error' ? (
          <div className="w-full animate-fade-in max-w-2xl mx-auto mt-8 md:mt-16">
            <div className="text-center mb-10">
              <h2 className="text-4xl font-extrabold mb-4 text-white tracking-tight">Unlock planetary insights</h2>
              <p className="text-slate-400 text-lg max-w-xl mx-auto leading-relaxed">
                Upload raw satellite imagery and let our PyTorch model perform instant semantic segmentation for precise land-use metrics.
              </p>
            </div>
            
            <UploadZone onUpload={handleUpload} />

            {analysisStatus === 'error' && (
              <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-center animate-shake">
                {errorMsg}
              </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12 text-center text-sm text-slate-500">
              <div className="glass-panel p-5 flex flex-col items-center gap-3 transition-transform hover:-translate-y-1 hover:shadow-brand-primary/10">
                <div className="p-3 bg-brand-primary/10 rounded-full">
                  <Layers className="w-6 h-6 text-brand-primary" />
                </div>
                <span className="font-medium text-slate-300">Pixel-Perfect<br/>Segmentation</span>
              </div>
              <div className="glass-panel p-5 flex flex-col items-center gap-3 transition-transform hover:-translate-y-1 hover:shadow-emerald-400/10">
                <div className="p-3 bg-emerald-400/10 rounded-full">
                  <Activity className="w-6 h-6 text-emerald-400" />
                </div>
                <span className="font-medium text-slate-300">Real-time<br/>Inference</span>
              </div>
              <div className="glass-panel p-5 flex flex-col items-center gap-3 transition-transform hover:-translate-y-1 hover:shadow-brand-accent/10">
                <div className="p-3 bg-brand-accent/10 rounded-full">
                  <MapIcon className="w-6 h-6 text-brand-accent" />
                </div>
                <span className="font-medium text-slate-300">Precise<br/>Metrics</span>
              </div>
            </div>
          </div>
        ) : analysisStatus === 'uploading' || analysisStatus === 'analyzing' ? (
           <div className="flex-grow flex flex-col items-center justify-center animate-fade-in">
              <div className="relative">
                 <div className="w-32 h-32 border-4 border-dark-border rounded-full flex items-center justify-center bg-dark-panel/50 backdrop-blur-sm z-10 relative">
                   <Activity className="w-12 h-12 text-brand-primary animate-pulse" />
                 </div>
                 <div className="absolute top-0 left-0 w-32 h-32 border-4 border-transparent border-t-brand-primary border-r-emerald-400 rounded-full animate-spin z-20"></div>
                 <div className="absolute top-0 left-0 w-32 h-32 bg-brand-primary/20 blur-xl rounded-full z-0 animate-pulse"></div>
              </div>
              <h3 className="text-3xl font-medium mt-8 text-white tracking-tight">
                {analysisStatus === 'uploading' ? 'Uploading imagery...' : 'Running Heavy Inference...'}
              </h3>
              <p className="text-slate-400 mt-3 text-lg">Our DeepLabV3 neural network is classifying pixels</p>
           </div>
        ) : (
          <ResultsDashboard 
             results={results} 
             originalImage={uploadedImageUrl}
             onReset={handleReset} 
          />
        )}
      </main>
    </div>
  )
}

export default App
