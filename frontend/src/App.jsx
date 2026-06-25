import React, { useState } from 'react';

export default function App() {
  const [formData, setFormData] = useState({
    amount: '',
    is_foreign_ip: 0,
    failed_logins: '',
    time_of_day: ''
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("Error analyzing transaction telemetry:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6 relative overflow-hidden font-sans w-screen">
      {/* Decorative Matte Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-blue-600/15 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-purple-600/15 blur-[120px] pointer-events-none" />

      {/* Main Matte Glassmorphic Dashboard */}
      <div className="w-full max-w-4xl bg-slate-900/40 backdrop-blur-xl border border-slate-800/60 rounded-2xl p-8 shadow-2xl shadow-purple-950/20 z-10 text-left">
        <header className="mb-8 border-b border-slate-800/50 pb-4">
          <h1 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            Aegis AI // Fraud Detection
          </h1>
          <p className="text-slate-400 text-sm mt-1">Cybersecurity real-time telemetry analyzer.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Panel: Feature Telemetry Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Transaction Amount ($)</label>
              <input 
                type="number" 
                className="w-full bg-slate-950/60 border border-slate-800 focus:border-blue-500 rounded-lg px-4 py-2.5 text-slate-200 outline-none transition"
                placeholder="e.g. 250.50"
                value={formData.amount}
                onChange={(e) => setFormData({...formData, amount: e.target.value})}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Network Origin</label>
              <select 
                className="w-full bg-slate-950/60 border border-slate-800 focus:border-blue-500 rounded-lg px-4 py-2.5 text-slate-200 outline-none transition"
                value={formData.is_foreign_ip}
                onChange={(e) => setFormData({...formData, is_foreign_ip: parseInt(e.target.value)})}
              >
                <option value={0}>Domestic / Trusted IP</option>
                <option value={1}>Foreign / Suspicious Proxy</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Consecutive Failed Logins</label>
              <input 
                type="number" 
                className="w-full bg-slate-950/60 border border-slate-800 focus:border-blue-500 rounded-lg px-4 py-2.5 text-slate-200 outline-none transition"
                placeholder="e.g. 3"
                value={formData.failed_logins}
                onChange={(e) => setFormData({...formData, failed_logins: e.target.value})}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Time of Day (0-24 Hour format)</label>
              <input 
                type="number" step="any"
                className="w-full bg-slate-950/60 border border-slate-800 focus:border-blue-500 rounded-lg px-4 py-2.5 text-slate-200 outline-none transition"
                placeholder="e.g. 14.5 (02:30 PM)"
                value={formData.time_of_day}
                onChange={(e) => setFormData({...formData, time_of_day: e.target.value})}
                required
              />
            </div>

            <button 
              type="submit" 
              className="w-full mt-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-medium py-3 rounded-lg shadow-lg shadow-blue-500/10 transition duration-300 transform active:scale-[0.98]"
            >
              {loading ? "Analyzing Matrix..." : "Scan for Anomalies"}
            </button>
          </form>

          {/* Right Panel: AI Diagnostic Engine Output */}
          <div className="flex flex-col justify-between bg-slate-950/40 border border-slate-800/80 rounded-xl p-6 relative overflow-hidden min-h-[350px]">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 pointer-events-none" />
            
            {result ? (
              <div className="space-y-6 z-10 my-auto">
                <div className="text-center">
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Analysis Result</span>
                  <div className={`text-3xl font-black mt-2 tracking-wide ${result.is_fraud ? 'text-rose-500' : 'text-emerald-400'}`}>
                    {result.is_fraud ? 'CRITICAL: FRAUD DETECTED' : 'SECURE TRANSACTION'}
                  </div>
                </div>

                <div className="border-t border-slate-800/60 pt-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-400">Threat Severity</span>
                    <span className={`px-2.5 py-0.5 rounded text-xs font-bold ${
                      result.risk_level === 'High' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 
                      result.risk_level === 'Medium' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 
                      'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    }`}>
                      {result.risk_level}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-400">AI Confidence Core</span>
                    <span className="text-sm font-mono text-purple-300 font-bold">{result.fraud_probability}%</span>
                  </div>
                </div>

                <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${result.is_fraud ? 'bg-rose-500' : 'bg-emerald-400'}`} 
                    style={{ width: `${result.fraud_probability}%` }}
                  />
                </div>
              </div>
            ) : (
              <div className="m-auto text-center z-10 text-slate-500 max-w-xs">
                <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto mb-4 text-xl">
                  🛡️
                </div>
                <p className="text-sm text-slate-400">System idle. Feed payload data on the left to trigger the detection node.</p>
              </div>
            )}
            
            <div className="text-[10px] text-center text-slate-600 font-mono mt-4 z-10">
              SECURE TLS // COGNITIVE SHIELD ACTIVATED
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}