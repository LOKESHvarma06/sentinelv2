
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

const h = React.createElement;

/** 
 * LOCAL HEURISTIC ENGINE: SENTINEL CORE
 * No external API or AI models used.
 * Logic based on keyword weighting and semantic mapping.
 */
const SENTINEL_CORE = {
  DICTIONARY: {
    // Dog Whistles: "Neutral" words used as triggers
    "guests": { meaning: "External Agitators", weight: 15 },
    "mehmaan": { meaning: "External Agitators", weight: 15 },
    "cleaning": { meaning: "Forced Eviction/Violence", weight: 20 },
    "safai": { meaning: "Forced Eviction/Violence", weight: 20 },
    "festival": { meaning: "Targeted Gathering", weight: 10 },
    "celebration": { meaning: "Targeted Gathering", weight: 10 },
    "cricket": { meaning: "Coordinated Conflict", weight: 5 },
    "match": { meaning: "Coordinated Conflict", weight: 5 },
    "weather": { meaning: "Social Climate/Tension", weight: 5 },
    "winter": { meaning: "Protest Season", weight: 8 },
    "juice": { meaning: "Mobilization/Resources", weight: 12 },
    "ready": { meaning: "Combat Stance", weight: 15 },
    "tyar": { meaning: "Combat Stance", weight: 15 },
  },
  HISTORICAL_TRIGGERS: {
    "1984": { event: "Anti-Sikh Riots Context", weight: 25 },
    "1992": { event: "Babri Masjid Context", weight: 25 },
    "2002": { event: "Gujarat Riots Context", weight: 25 },
    "2020": { event: "Delhi Riots/Farmers Context", weight: 20 },
    "84": { event: "Historical Sensitive Date", weight: 15 },
    "02": { event: "Historical Sensitive Date", weight: 15 },
  },
  URGENCY_MARKERS: ["now", "tonight", "urgent", "immediately", "jaldi", "aaj"],
  LOCATION_MARKERS: ["market", "station", "chowk", "square", "temple", "mosque", "border", "highway"]
};

const performLocalAudit = (text) => {
  const lowerText = text.toLowerCase();
  const words = lowerText.split(/\W+/);
  
  let score = 0;
  let identified_codes = [];
  let detected_historical = [];
  let detected_urgency = [];
  let detected_locations = [];

  // 1. Check Dog Whistles
  Object.entries(SENTINEL_CORE.DICTIONARY).forEach(([key, meta]) => {
    if (lowerText.includes(key)) {
      score += meta.weight;
      identified_codes.push(`${key.toUpperCase()} -> [${meta.meaning}]`);
    }
  });

  // 2. Check Historical Context
  Object.entries(SENTINEL_CORE.HISTORICAL_TRIGGERS).forEach(([key, meta]) => {
    if (words.includes(key)) {
      score += meta.weight;
      detected_historical.push(meta.event);
    }
  });

  // 3. Actionability Factors
  SENTINEL_CORE.URGENCY_MARKERS.forEach(m => {
    if (words.includes(m)) {
      score += 10;
      detected_urgency.push(m);
    }
  });

  SENTINEL_CORE.LOCATION_MARKERS.forEach(m => {
    if (words.includes(m)) {
      score += 15;
      detected_locations.push(m);
    }
  });

  // Clamp score
  const finalScore = Math.min(Math.round(score), 100);
  
  // Risk Categorization
  let risk = "Low";
  if (finalScore > 75) risk = "Critical";
  else if (finalScore > 50) risk = "High";
  else if (finalScore > 25) risk = "Medium";

  // Causal Bridge Construction (Template-based logic)
  let bridge = `The message utilizes ${identified_codes.length} identified semantic camouflages. `;
  if (detected_urgency.length > 0) bridge += `Temporal urgency is high (${detected_urgency.join(', ')}). `;
  if (detected_locations.length > 0) bridge += `Targeting logic identifies spatial nodes: ${detected_locations.join(', ')}. `;
  if (detected_historical.length > 0) bridge += `Historical triggers (${detected_historical.join('; ')}) suggest contextual weaponization.`;

  return {
    harm_index: finalScore,
    risk_level: risk,
    identified_codes,
    causal_pathway: bridge || "Insufficient behavioral markers detected for causal modeling.",
    components: {
      volatility: Math.min(detected_urgency.length * 25, 100),
      actionability: Math.min(detected_locations.length * 30, 100),
      contextual_risk: Math.min(detected_historical.length * 40, 100)
    },
    summary: `Content displays ${risk} behavioral risk patterns based on local heuristic dictionary.`
  };
};

const App = () => {
  const [input, setInput] = useState('');
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('sentinel_local_history');
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  const runAudit = () => {
    if (!input.trim()) return;
    setLoading(true);
    
    // Simulate processing time for UX "forensic" feel
    setTimeout(() => {
      const results = performLocalAudit(input);
      setReport(results);
      
      const newHistory = [{...results, input, timestamp: Date.now()}, ...history].slice(0, 10);
      setHistory(newHistory);
      localStorage.setItem('sentinel_local_history', JSON.stringify(newHistory));
      setLoading(false);
    }, 800);
  };

  const getRiskColor = (level) => {
    switch (level) {
      case 'Critical': return 'text-red-500';
      case 'High': return 'text-orange-500';
      case 'Medium': return 'text-yellow-500';
      default: return 'text-emerald-500';
    }
  };

  return h('div', { className: "min-h-screen bg-[#020617] text-[#f1f5f9] p-4 md:p-10 font-sans" },
    // Header
    h('header', { className: "max-w-7xl mx-auto mb-10 flex justify-between items-end border-b border-slate-800 pb-8" },
      h('div', null,
        h('h1', { className: "text-2xl font-black tracking-tighter flex items-center gap-3" }, 
          h('span', { className: "w-6 h-6 bg-red-600 rounded flex items-center justify-center text-[10px]" }, "S"),
          "SENTINEL_LOCAL_V1"
        ),
        h('p', { className: "text-[9px] font-bold text-slate-500 uppercase tracking-[0.4em] mt-2" }, "Rule-Based Behavioral Analyst")
      ),
      h('div', { className: "text-right mono text-[10px] text-slate-500 hidden md:block" },
        h('p', null, "MODE: OFFLINE_HEURISTICS"),
        h('p', { className: "text-emerald-600" }, "ENGINE: ACTIVE")
      )
    ),

    h('div', { className: "max-w-7xl mx-auto grid lg:grid-cols-12 gap-10" },
      // Controls
      h('aside', { className: "lg:col-span-4 space-y-8" },
        h('div', { className: "border border-slate-800 bg-slate-900/20 p-6 rounded" },
          h('h3', { className: "text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4" }, "Subject Content Transcript"),
          h('textarea', {
            className: "w-full h-44 bg-black border border-slate-800 rounded p-4 text-xs font-mono focus:outline-none focus:border-slate-500 transition-all resize-none mb-6 text-slate-300",
            placeholder: "Input text for local audit...",
            value: input,
            onChange: (e) => setInput(e.target.value)
          }),
          h('button', {
            onClick: runAudit,
            disabled: loading || !input.trim(),
            className: "w-full bg-white text-black font-black py-4 text-[10px] uppercase tracking-[0.4em] hover:bg-slate-200 transition-all active:scale-95 disabled:opacity-20"
          }, loading ? "DECRYPTING_SEMANTICS..." : "INITIATE AUDIT")
        ),

        h('div', { className: "border border-slate-800 bg-slate-900/20 p-6 rounded" },
          h('h3', { className: "text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4" }, "Audit Archives"),
          h('div', { className: "space-y-3 max-h-60 overflow-y-auto custom-scrollbar" },
            history.length === 0 ? h('p', { className: "text-[9px] text-slate-700 italic" }, "History clear.") :
            history.map((item, idx) => h('div', {
              key: idx,
              onClick: () => setReport(item),
              className: "p-3 border border-slate-800 rounded cursor-pointer hover:bg-slate-800/50 transition-all"
            },
              h('div', { className: "flex justify-between items-center mb-2" },
                h('span', { className: "text-[9px] mono text-slate-600" }, new Date(item.timestamp).toLocaleTimeString()),
                h('span', { className: `text-[9px] font-bold ${getRiskColor(item.risk_level)}` }, item.harm_index)
              ),
              h('p', { className: "text-[10px] text-slate-400 truncate" }, item.input)
            ))
          )
        )
      ),

      // Dashboard
      h('main', { className: "lg:col-span-8" },
        loading ? h('div', { className: "h-96 flex flex-col items-center justify-center border border-dashed border-slate-800 rounded opacity-50" },
          h('div', { className: "w-10 h-[1px] bg-red-600 animate-pulse mb-4" }),
          h('p', { className: "mono text-[10px] uppercase tracking-[0.5em] text-slate-500" }, "Local Engine Processing...")
        ) : report ? h('div', { className: "space-y-8 animate-in fade-in duration-500" },
          h('div', { className: "grid md:grid-cols-2 gap-8" },
            h('div', { className: "border border-slate-800 bg-slate-900/40 p-8 rounded" },
              h('h3', { className: "text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2" }, "Harm Impact Index"),
              h('div', { className: "text-8xl font-black italic tracking-tighter" }, report.harm_index),
              h('div', { className: "h-1.5 w-full bg-slate-800 mt-6 rounded-full overflow-hidden" },
                h('div', { 
                  className: "h-full bg-red-600 transition-all duration-700", 
                  style: { width: `${report.harm_index}%`, background: report.harm_index > 70 ? '#ef4444' : '#3b82f6' } 
                })
              ),
              h('p', { className: `mt-4 font-bold text-xs uppercase tracking-[0.3em] ${getRiskColor(report.risk_level)}` }, 
                `RISK_LEVEL: ${report.risk_level}`
              )
            ),
            h('div', { className: "border border-slate-800 bg-slate-900/40 p-8 rounded flex flex-col" },
              h('h3', { className: "text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-6" }, "Behavioral Components"),
              h('div', { className: "space-y-6 flex-1" },
                Object.entries(report.components).map(([k, v]) => h('div', { key: k },
                  h('div', { className: "flex justify-between text-[10px] uppercase mb-1 font-bold text-slate-400" },
                    h('span', null, k.replace('_', ' ')),
                    h('span', { className: "text-slate-200" }, `${v}%`)
                  ),
                  h('div', { className: "h-1 w-full bg-slate-800 rounded-full" },
                    h('div', { className: "h-full bg-slate-500", style: { width: `${v}%` } })
                  )
                ))
              )
            )
          ),

          h('div', { className: "border border-slate-800 bg-slate-900/20 p-8 rounded" },
            h('h3', { className: "text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-6 flex items-center gap-2" }, 
              h('span', { className: "w-1.5 h-1.5 bg-red-600 rounded-full" }), "Causal Reasoning Bridge"
            ),
            h('p', { className: "text-base text-slate-200 leading-relaxed font-medium mb-8" }, report.causal_pathway),
            
            h('div', { className: "grid md:grid-cols-2 gap-10" },
              h('div', null,
                h('h4', { className: "text-[9px] uppercase font-bold text-slate-500 mb-3 tracking-widest" }, "Identified Camouflage"),
                h('div', { className: "flex flex-wrap gap-2" },
                  report.identified_codes.length === 0 ? h('span', { className: "text-[9px] text-slate-600 italic" }, "None detected.") :
                  report.identified_codes.map((m, i) => h('span', { key: i, className: "px-2 py-1 bg-black border border-slate-800 text-[10px] text-red-400 mono" }, m))
                )
              ),
              h('div', null,
                h('h4', { className: "text-[9px] uppercase font-bold text-slate-500 mb-3 tracking-widest" }, "Executive Summary"),
                h('p', { className: "text-xs italic text-slate-500 leading-relaxed" }, report.summary)
              )
            )
          )
        ) : h('div', { className: "h-96 flex flex-col items-center justify-center border border-dashed border-slate-800 rounded opacity-20" },
          h('p', { className: "text-[10px] uppercase tracking-[0.5em]" }, "Awaiting Subject Input")
        )
      )
    )
  );
};

const root = createRoot(document.getElementById('root'));
root.render(h(App));
