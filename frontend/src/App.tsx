import { useState } from 'react';

type MitreTechnique = {
  id: string;
  name: string;
  tactic: string;
};

type AnalysisReport = {
  threat_type: string;
  severity: string;
  summary: string;
  mitre_techniques: MitreTechnique[];
  affected_assets: string[];
  timeline: string;
  recommended_actions: string[];
  confidence: string;
};

function App() {
  const [logs, setLogs] = useState('');
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<AnalysisReport | null>(null);
  const [error, setError] = useState<string | null>(null);

  const analyzeLogs = async () => {
    if (!logs.trim()) {
      setError('Please paste some logs to analyze.');
      return;
    }

    setLoading(true);
    setError(null);
    setReport(null);

    try {
      const response = await fetch('http://localhost:8000/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ logs: logs.trim() }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.detail || 'Failed to analyze logs.');
      }

      const data = await response.json();
      setReport(data);
    } catch (err: any) {
      setError(err.message || 'An error occurred while connecting to the server.');
    } finally {
      setLoading(false);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity?.toLowerCase()) {
      case 'critical': return 'bg-red-500/20 text-red-500 border-red-500/50';
      case 'high': return 'bg-orange-500/20 text-orange-500 border-orange-500/50';
      case 'medium': return 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50';
      case 'low': return 'bg-blue-500/20 text-blue-500 border-blue-500/50';
      case 'info': return 'bg-green-500/20 text-green-500 border-green-500/50';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-slate-200 font-sans selection:bg-blue-500/30">
      <div className="max-w-5xl mx-auto px-4 py-12">
        
        <header className="text-center mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="inline-flex items-center justify-center p-3 bg-blue-500/10 rounded-2xl mb-4 ring-1 ring-blue-500/20">
            <svg className="w-8 h-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500 mb-3">
            AI Log Analyst
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Powered by advanced AI models to instantly identify threats and anomalies in your system logs.
          </p>
        </header>

        {error && (
          <div className="mb-8 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-start gap-3 animate-in slide-in-from-top-2">
            <svg className="w-5 h-5 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p>{error}</p>
          </div>
        )}

        <div className="bg-[#111113] rounded-2xl border border-slate-800/60 shadow-2xl overflow-hidden backdrop-blur-xl mb-8 transition-all hover:border-slate-700/60">
          <div className="p-6">
            <label htmlFor="logs" className="block text-sm font-medium text-slate-300 mb-3 flex items-center gap-2">
              <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
              </svg>
              Paste your logs here
            </label>
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl blur opacity-0 group-focus-within:opacity-20 transition duration-500"></div>
              <textarea
                id="logs"
                value={logs}
                onChange={(e) => setLogs(e.target.value)}
                placeholder="Sep 15 14:22:01 server sshd[12345]: Failed password for root from 196.201.214.100 port 34562 ssh2..."
                className="relative w-full h-64 bg-[#0a0a0b] text-slate-300 border border-slate-800 rounded-xl p-4 font-mono text-sm resize-y focus:outline-none focus:ring-1 focus:ring-blue-500/50 transition-shadow placeholder:text-slate-600"
                spellCheck={false}
              />
            </div>
            
            <div className="mt-6 flex justify-end">
              <button
                onClick={analyzeLogs}
                disabled={loading || !logs.trim()}
                className="relative inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-semibold text-white transition-all bg-blue-600 rounded-xl hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#09090b] disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-0.5 active:translate-y-0"
              >
                {loading ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Analyze Logs
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {report && (
          <div className="bg-[#111113] rounded-2xl border border-slate-800/60 shadow-2xl overflow-hidden backdrop-blur-xl animate-in fade-in slide-in-from-bottom-8 duration-500">
            <div className="p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-800">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-2">{report.threat_type || 'Unknown Threat'}</h2>
                  <div className="text-sm text-slate-500 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Confidence: <span className="font-semibold text-slate-300">{report.confidence || 'UNKNOWN'}</span>
                  </div>
                </div>
                <div className={`px-4 py-1.5 rounded-full border text-sm font-bold uppercase tracking-wider ${getSeverityColor(report.severity)}`}>
                  {report.severity || 'INFO'}
                </div>
              </div>

              <div className="mb-10">
                <div className="bg-blue-500/5 border-l-4 border-blue-500 p-5 rounded-r-xl">
                  <p className="text-slate-300 leading-relaxed text-lg">{report.summary || 'No summary provided.'}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                    MITRE ATT&CK Techniques
                  </h3>
                  {report.mitre_techniques && report.mitre_techniques.length > 0 ? (
                    <div className="grid gap-3">
                      {report.mitre_techniques.map((t, idx) => (
                        <div key={idx} className="bg-[#0a0a0b] border border-slate-800 rounded-xl p-4 hover:border-indigo-500/30 transition-colors group">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <span className="font-semibold text-indigo-400 group-hover:text-indigo-300">{t.id}</span>
                            <span className="text-xs px-2 py-1 bg-slate-800 rounded-md text-slate-400">{t.tactic}</span>
                          </div>
                          <p className="text-slate-200 font-medium">{t.name}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-slate-500 italic">None identified.</p>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                    </svg>
                    Affected Assets
                  </h3>
                  {report.affected_assets && report.affected_assets.length > 0 ? (
                    <ul className="space-y-2">
                      {report.affected_assets.map((asset, idx) => (
                        <li key={idx} className="flex items-center gap-3 bg-[#0a0a0b] border border-slate-800 rounded-lg p-3">
                          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                          <span className="text-slate-300 font-mono text-sm">{asset}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-slate-500 italic">None identified.</p>
                  )}
                </div>
              </div>

              <div className="mb-10">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Timeline
                </h3>
                <div className="bg-[#0a0a0b] border border-slate-800 rounded-xl p-5 text-slate-300 font-mono text-sm leading-relaxed">
                  {report.timeline || 'No timeline provided.'}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                  Recommended Actions
                </h3>
                {report.recommended_actions && report.recommended_actions.length > 0 ? (
                  <div className="space-y-3">
                    {report.recommended_actions.map((action, idx) => (
                      <div key={idx} className="flex items-start gap-4 bg-[#0a0a0b] border border-slate-800 rounded-xl p-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold text-sm">
                          {idx + 1}
                        </div>
                        <p className="text-slate-300 pt-1">{action}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-500 italic">No actions recommended.</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
