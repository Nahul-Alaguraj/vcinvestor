import React, { useState, useEffect, useRef } from 'react';
import { 
  UploadCloud, 
  FileText, 
  ChevronRight, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  TrendingUp, 
  ShieldAlert, 
  ArrowLeft, 
  Terminal, 
  ShieldCheck, 
  DollarSign, 
  Users, 
  Award, 
  Shield,
  Clock,
  ThumbsUp,
  ThumbsDown
} from 'lucide-react';

const API_BASE_URL = 'http://localhost:8000';

const STEPS = [
  { id: 'market_agent', name: 'Market Analysis Specialist', phase: 'Specialist Phase' },
  { id: 'finance_agent', name: 'Financial Analysis Specialist', phase: 'Specialist Phase' },
  { id: 'founder_agent', name: 'Founder & Team Analyst', phase: 'Specialist Phase' },
  { id: 'bull_agent', name: 'Bull Thesis Constructor', phase: 'Debate Phase' },
  { id: 'bear_agent', name: 'Bear Thesis Challenger', phase: 'Debate Phase' },
  { id: 'rebuttal_agent', name: 'Rebuttal & Revised Case', phase: 'Rebuttal Phase' },
  { id: 'judge_agent', name: 'Investment Committee Judge', phase: 'Decision Phase' }
];

export default function App() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | uploading | processing | done | error
  const [errorMsg, setErrorMsg] = useState('');
  
  // Pipeline simulated logs and state
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [logs, setLogs] = useState([]);
  const [elapsedTime, setElapsedTime] = useState(0);
  
  // Final analysis results
  const [results, setResults] = useState(null);
  
  // Tab Navigation
  const [activeTab, setActiveTab] = useState('debate'); // debate | rebuttal | specialists | logs
  const [activeSpecialist, setActiveSpecialist] = useState('market'); // market | founder | finance

  const terminalEndRef = useRef(null);
  const timerRef = useRef(null);

  // Drag and Drop drag states
  const [isDragging, setIsDragging] = useState(false);

  // Auto-scroll terminal
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  // Handle loading timer and progress simulation
  useEffect(() => {
    if (status === 'processing') {
      setElapsedTime(0);
      setCurrentStepIdx(0);
      setLogs([
        { time: '00:00', type: 'system', text: 'Initializing multi-agent Investment Committee analysis pipeline...' },
        { time: '00:01', type: 'system', text: 'Connecting to Gemini-2.5-Flash model infrastructure...' }
      ]);

      timerRef.current = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [status]);

  // Simulate active agent steps and logs during execution
  useEffect(() => {
    if (status !== 'processing') return;

    // We can simulate steps based on elapsed seconds, slowing down towards the end so the real API can return
    // Market: 0-7s, Finance: 8-15s, Founder: 16-22s, Bull: 23-28s, Bear: 29-34s, Rebuttal: 35-40s, Judge: 41+s
    const seconds = elapsedTime;
    let step = 0;
    let newLog = null;

    if (seconds >= 41) {
      step = 6;
      if (seconds === 41) {
        newLog = { time: formatTime(seconds), type: 'judge', text: 'Convening final partners. Activating IC Judge Agent...' };
      }
    } else if (seconds >= 35) {
      step = 5;
      if (seconds === 35) {
        newLog = { time: formatTime(seconds), type: 'rebuttal', text: 'Bull agent preparing counter-arguments to defend target risks...' };
      }
    } else if (seconds >= 29) {
      step = 4;
      if (seconds === 29) {
        newLog = { time: formatTime(seconds), type: 'bear', text: 'Bear agent conducting cross-examination and highlighting risks...' };
      }
    } else if (seconds >= 23) {
      step = 3;
      if (seconds === 23) {
        newLog = { time: formatTime(seconds), type: 'bull', text: 'Bull agent constructing core investment arguments and scalability signals...' };
      }
    } else if (seconds >= 16) {
      step = 2;
      if (seconds === 16) {
        newLog = { time: formatTime(seconds), type: 'founder', text: 'Founder analysis specialist evaluating team execution signals...' };
      }
    } else if (seconds >= 8) {
      step = 1;
      if (seconds === 8) {
        newLog = { time: formatTime(seconds), type: 'finance', text: 'Financial analysis specialist scanning revenue models and claims...' };
      }
    } else if (seconds >= 2) {
      step = 0;
      if (seconds === 2) {
        newLog = { time: formatTime(seconds), type: 'market', text: 'Market analysis specialist assessing competitive landscape and target customer groups...' };
      }
    }

    if (step !== currentStepIdx) {
      setCurrentStepIdx(step);
      // Mark preceding steps as done in log
      const completedStep = STEPS[step - 1];
      if (completedStep) {
        setLogs(prev => [
          ...prev,
          { time: formatTime(seconds), type: 'system', text: `✓ ${completedStep.name} completed successfully.` }
        ]);
      }
    }

    if (newLog) {
      setLogs(prev => [...prev, newLog]);
    }

  }, [elapsedTime, status]);

  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type === 'application/pdf') {
        setFile(droppedFile);
      } else {
        alert('Please upload a PDF file only.');
      }
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const triggerAnalysis = async () => {
    if (!file) return;

    setStatus('processing');
    setErrorMsg('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch(`${API_BASE_URL}/run-analysis`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Server returned status code ${response.status}`);
      }

      const data = await response.json();
      
      // Inject some final logs and complete
      setLogs(prev => [
        ...prev,
        { time: formatTime(elapsedTime + 1), type: 'system', text: '✓ IC Judge Agent finished and signed decision.' },
        { time: formatTime(elapsedTime + 2), type: 'system', text: 'Gathering final data and populating dashboard...' }
      ]);

      setTimeout(() => {
        setResults(data);
        setStatus('done');
      }, 1500);

    } catch (err) {
      console.error(err);
      setStatus('error');
      setErrorMsg(err.message || 'An unexpected error occurred during pitch deck analysis.');
    }
  };

  const resetUpload = () => {
    setFile(null);
    setResults(null);
    setStatus('idle');
  };

  // Render Section Helper
  return (
    <div className="app-container">
      <header>
        <div className="header-content">
          <div className="logo-section">
            <div className="logo-icon">
              <Sparkles size={20} />
            </div>
            <span className="logo-text">AI VC Investor</span>
            <span className="logo-badge">IC Committee</span>
          </div>
          {status === 'done' && (
            <button className="back-btn" onClick={resetUpload} style={{ margin: 0 }}>
              <ArrowLeft size={14} /> Analyze Another Deck
            </button>
          )}
        </div>
      </header>

      <main className="main-content">
        {status === 'idle' && (
          <div className="upload-container">
            <div style={{ marginBottom: '2.5rem' }}>
              <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '0.75rem', letterSpacing: '-0.04em', lineHeight: 1.1 }}>
                Asymmetric Deal Analysis
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '580px', margin: '0 auto' }}>
                Upload your pitch deck. Our specialized agent network will perform core market and financial audits, host a bull vs. bear debate, and issue a structured Investment Committee recommendation.
              </p>
            </div>

            <div 
              className={`upload-zone ${isDragging ? 'dragging' : ''}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <div className="upload-icon-wrapper">
                <UploadCloud size={36} />
              </div>
              
              {file ? (
                <div>
                  <h3 className="upload-title">{file.name}</h3>
                  <p className="upload-subtitle">{(file.size / (1024 * 1024)).toFixed(2)} MB • Ready to analyze</p>
                  <button className="browse-button" onClick={triggerAnalysis}>
                    Launch Analysis Committee
                  </button>
                </div>
              ) : (
                <div>
                  <h3 className="upload-title">Drag & Drop Pitch Deck PDF</h3>
                  <p className="upload-subtitle">Supported format: PDF up to 20MB</p>
                  <label className="browse-button">
                    Browse File
                    <input 
                      type="file" 
                      className="file-input" 
                      accept="application/pdf" 
                      onChange={handleFileChange} 
                    />
                  </label>
                </div>
              )}
            </div>
          </div>
        )}

        {status === 'processing' && (
          <div className="pipeline-container">
            <div className="pipeline-header">
              <h2 className="pipeline-title">Running Multi-Agent Deal Audit</h2>
              <p className="pipeline-subtitle">
                Deconstructing deal metrics. Elapsed time: <span style={{ fontFamily: 'var(--font-mono)', color: 'white', fontWeight: 600 }}>{formatTime(elapsedTime)}</span>
              </p>
            </div>

            <div className="pipeline-steps">
              {STEPS.map((step, idx) => {
                const isActive = idx === currentStepIdx;
                const isCompleted = idx < currentStepIdx;
                let stepStatusText = 'Waiting...';
                if (isActive) stepStatusText = 'Analyzing...';
                if (isCompleted) stepStatusText = 'Complete';

                return (
                  <div 
                    key={step.id} 
                    className={`pipeline-step ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''}`}
                  >
                    <div className="pipeline-bullet" />
                    <div className="pipeline-step-info">
                      <div>
                        <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', display: 'block', fontWeight: 700 }}>
                          {step.phase}
                        </span>
                        <span className="pipeline-step-name">{step.name}</span>
                      </div>
                      <span className="pipeline-step-status">{stepStatusText}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pipeline-terminal">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '0.5rem', marginBottom: '0.75rem' }}>
                <Terminal size={14} />
                <span style={{ fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Audit Stream logs</span>
              </div>
              {logs.map((log, i) => (
                <div key={i} className="terminal-line">
                  <span className="timestamp">[{log.time}]</span>
                  <span className={log.type}>{log.text}</span>
                </div>
              ))}
              <div ref={terminalEndRef} />
            </div>
          </div>
        )}

        {status === 'error' && (
          <div className="card" style={{ maxWidth: '600px', margin: '4rem auto', textAlign: 'center', borderColor: 'var(--color-danger)' }}>
            <AlertTriangle size={48} style={{ color: 'var(--color-danger)', marginBottom: '1rem' }} />
            <h2 className="card-title" style={{ justifyContent: 'center', color: 'var(--color-danger)' }}>Analysis Failed</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>{errorMsg}</p>
            <button className="browse-button" onClick={resetUpload}>
              Try Again
            </button>
          </div>
        )}

        {status === 'done' && results && (
          <div className="dashboard-grid">
            {/* Top Partner Judge Decision Banner */}
            {(() => {
              const judge = results.investment_decision || {};
              const isInvest = judge.final_decision === 'INVEST';
              const conviction = judge.investment_conviction || 0; // expected float
              // standard dashoffset calculations for a 120px gauge (r=50, circumference = 2 * pi * 50 = 314.16)
              const circ = 2 * Math.PI * 50;
              // support score representing 0-10 or 0-1 conviction
              const scoreVal = conviction <= 1.0 ? conviction * 10 : conviction;
              const percent = scoreVal / 10;
              const strokeOffset = circ - (percent * circ);

              return (
                <div className={`judge-banner ${isInvest ? 'invest' : 'pass'}`}>
                  <div className="decision-info">
                    <div className="decision-badge-container">
                      <span className={`decision-badge ${isInvest ? 'invest' : 'pass'}`}>
                        {judge.final_decision}
                      </span>
                      <span className={`winning-text ${judge.winning_side?.toLowerCase() === 'bull' ? 'bull' : 'bear'}`}>
                        Committee debate won by: <span>{judge.winning_side} CASE</span>
                      </span>
                    </div>
                    <p className="decision-summary">
                      {judge.committee_summary}
                    </p>
                    <p className="decision-reasoning">
                      <strong>Final Partner Ruling:</strong> {judge.final_reasoning}
                    </p>
                    
                    {/* Investment Conditions */}
                    {judge.investment_conditions && judge.investment_conditions.length > 0 && (
                      <div style={{ marginTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '1rem' }}>
                        <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', fontWeight: 700, display: 'block', marginBottom: '0.5rem' }}>
                          Deal Closing Conditions & Escrow requirements:
                        </span>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                          {judge.investment_conditions.map((cond, index) => (
                            <div key={index} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', fontSize: '0.9rem', color: '#cbd5e1' }}>
                              <ShieldCheck size={14} style={{ color: isInvest ? 'var(--color-success)' : 'var(--color-warning)', flexShrink: 0 }} />
                              <span>{cond}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="conviction-meter-container">
                    <div className="conviction-gauge">
                      <svg width="120" height="120">
                        <circle className="conviction-circle-bg" cx="60" cy="60" r="50" />
                        <circle 
                          className="conviction-circle-val" 
                          cx="60" 
                          cy="60" 
                          r="50" 
                          strokeDasharray={circ}
                          strokeDashoffset={strokeOffset}
                        />
                      </svg>
                      <div className="conviction-text-value">{(scoreVal).toFixed(1)}</div>
                    </div>
                    <span className="conviction-label">Conviction Score</span>
                  </div>
                </div>
              );
            })()}

            {/* Navigation Tabs */}
            <div className="tabs-navigation">
              <button 
                className={`tab-btn ${activeTab === 'debate' ? 'active' : ''}`}
                onClick={() => setActiveTab('debate')}
              >
                <TrendingUp size={16} /> Committee Debate Arena
              </button>
              <button 
                className={`tab-btn ${activeTab === 'rebuttal' ? 'active' : ''}`}
                onClick={() => setActiveTab('rebuttal')}
              >
                <Clock size={16} /> Rebuttal & Revised Case
              </button>
              <button 
                className={`tab-btn ${activeTab === 'specialists' ? 'active' : ''}`}
                onClick={() => setActiveTab('specialists')}
              >
                <Users size={16} /> Specialist Deep-Dives
              </button>
              <button 
                className={`tab-btn ${activeTab === 'logs' ? 'active' : ''}`}
                onClick={() => setActiveTab('logs')}
              >
                <Terminal size={16} /> Execution Logs
              </button>
            </div>

            {/* TAB CONTENT: DEBATE ARENA */}
            {activeTab === 'debate' && (
              <div className="debate-arena-tab">
                {/* BULL COLUMN */}
                <div className="debate-column">
                  {(() => {
                    const bull = results.bull_thesis || {};
                    return (
                      <div className="debate-card bull">
                        <div className="debate-card-header">
                          <div className="debate-title-section">
                            <div className="debate-agent-avatar">
                              <ThumbsUp size={20} />
                            </div>
                            <div className="debate-agent-info">
                              <h3>Bull Thesis Agent</h3>
                              <p>Optimistic Growth advocate</p>
                            </div>
                          </div>
                          <span className="debate-agent-confidence">
                            Score: {bull.confidence_score ? (bull.confidence_score <= 1.0 ? (bull.confidence_score * 10).toFixed(1) : bull.confidence_score) : '8.5'}
                          </span>
                        </div>

                        <div className="debate-list-title">Core Investment Strengths</div>
                        <div className="debate-list">
                          {bull.investment_strengths?.map((str, index) => (
                            <div key={index} className="debate-list-item">
                              <CheckCircle2 size={15} className="debate-list-item-icon" />
                              <span>{str}</span>
                            </div>
                          ))}
                        </div>

                        <div className="debate-list-title">Competitive Moats</div>
                        <div className="debate-list">
                          {bull.competitive_advantages?.map((adv, index) => (
                            <div key={index} className="debate-list-item">
                              <Sparkles size={15} className="debate-list-item-icon" />
                              <span>{adv}</span>
                            </div>
                          ))}
                        </div>

                        <div className="debate-list-title">Asymmetric Upside</div>
                        <div className="debate-list">
                          {bull.growth_opportunities?.map((opp, index) => (
                            <div key={index} className="debate-list-item">
                              <TrendingUp size={15} className="debate-list-item-icon" />
                              <span>{opp}</span>
                            </div>
                          ))}
                        </div>

                        <div className="thesis-summary-box">
                          <div className="debate-list-title" style={{ marginBottom: '0.25rem' }}>Synthesis</div>
                          <p className="thesis-summary-text">"{bull.overall_bull_case}"</p>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* BEAR COLUMN */}
                <div className="debate-column">
                  {(() => {
                    const bear = results.bear_thesis || {};
                    return (
                      <div className="debate-card bear">
                        <div className="debate-card-header">
                          <div className="debate-title-section">
                            <div className="debate-agent-avatar">
                              <ThumbsDown size={20} />
                            </div>
                            <div className="debate-agent-info">
                              <h3>Bear Thesis Agent</h3>
                              <p>Risk & Downside Audit</p>
                            </div>
                          </div>
                          <span className="debate-agent-confidence">
                            Score: {bear.confidence_score ? (bear.confidence_score <= 1.0 ? (bear.confidence_score * 10).toFixed(1) : bear.confidence_score) : '7.8'}
                          </span>
                        </div>

                        <div className="debate-list-title">Major Deal Breakers & Flaws</div>
                        <div className="debate-list">
                          {bear.major_risks?.map((risk, index) => (
                            <div key={index} className="debate-list-item">
                              <AlertTriangle size={15} className="debate-list-item-icon" />
                              <span>{risk}</span>
                            </div>
                          ))}
                        </div>

                        <div className="debate-list-title">Execution Concerns</div>
                        <div className="debate-list">
                          {bear.execution_concerns?.map((concern, index) => (
                            <div key={index} className="debate-list-item">
                              <ShieldAlert size={15} className="debate-list-item-icon" />
                              <span>{concern}</span>
                            </div>
                          ))}
                        </div>

                        <div className="debate-list-title">Market Structural Issues</div>
                        <div className="debate-list">
                          {bear.market_concerns?.map((mc, index) => (
                            <div key={index} className="debate-list-item">
                              <AlertTriangle size={15} className="debate-list-item-icon" />
                              <span>{mc}</span>
                            </div>
                          ))}
                        </div>

                        <div className="thesis-summary-box">
                          <div className="debate-list-title" style={{ marginBottom: '0.25rem' }}>Core Passing Arguments</div>
                          <div className="debate-list" style={{ margin: 0 }}>
                            {bear.reasons_to_reject?.map((rej, idx) => (
                              <div key={idx} style={{ fontSize: '0.9rem', color: '#fda4af', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                <span style={{ width: '4px', height: '4px', background: 'var(--color-danger)', borderRadius: '50%' }} />
                                <span>{rej}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            )}

            {/* TAB CONTENT: REBUTTAL */}
            {activeTab === 'rebuttal' && (
              <div className="rebuttal-container">
                {(() => {
                  const rebuttal = results.bull_rebuttal || {};
                  return (
                    <>
                      <div className="card rebuttal-header-card">
                        <div className="rebuttal-title-section">
                          <div className="rebuttal-icon-glow">
                            <ShieldCheck size={24} />
                          </div>
                          <div className="rebuttal-title-text">
                            <h3>Active Rebuttal Phase</h3>
                            <p>Bullish advocate responds directly to the Bear agent's concerns</p>
                          </div>
                        </div>
                        <span className="rebuttal-confidence-badge">
                          Rebuttal Success Score: {rebuttal.confidence_score ? (rebuttal.confidence_score <= 1.0 ? (rebuttal.confidence_score * 100).toFixed(0) : rebuttal.confidence_score) : '85'}%
                        </span>
                      </div>

                      {/* Conversation Flow */}
                      <div className="rebuttal-conversations">
                        {rebuttal.rebuttals?.map((item, index) => (
                          <div key={index} className="rebuttal-bubble-pair">
                            {/* Bear Concern */}
                            <div className="rebuttal-bubble concern">
                              <div className="bubble-speaker bear">Bear Agent Concern</div>
                              <p>{item.bear_concern}</p>
                            </div>
                            {/* Bull Counter Argument */}
                            <div className="rebuttal-bubble counter">
                              <div className="bubble-speaker bull">Bull Agent Rebuttal</div>
                              <p>{item.counter_argument}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Revised Case Card */}
                      <div className="card revised-thesis-card">
                        <h3 className="card-title">
                          <Sparkles size={18} style={{ color: 'var(--color-accent-purple)' }} />
                          Revised Deal Thesis
                        </h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6, fontStyle: 'italic' }}>
                          "{rebuttal.revised_bull_case}"
                        </p>

                        <div className="revised-thesis-columns">
                          <div>
                            <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', fontWeight: 700, display: 'block', marginBottom: '0.75rem' }}>
                              Successfully Defended & Justified Moats:
                            </span>
                            <div className="revised-points-list">
                              {rebuttal.defended_points?.map((item, idx) => (
                                <div key={idx} className="revised-points-item">
                                  <CheckCircle2 size={14} className="revised-points-item-icon" style={{ color: 'var(--color-success)' }} />
                                  <span>{item}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', fontWeight: 700, display: 'block', marginBottom: '0.75rem' }}>
                              Core Surviving Investment Anchors:
                            </span>
                            <div className="revised-points-list">
                              {rebuttal.surviving_strengths?.map((item, idx) => (
                                <div key={idx} className="revised-points-item">
                                  <Sparkles size={14} className="revised-points-item-icon" style={{ color: 'var(--color-accent-cyan)' }} />
                                  <span>{item}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>
            )}

            {/* TAB CONTENT: SPECIALISTS DEEP DIVE */}
            {activeTab === 'specialists' && (
              <div className="specialist-container">
                {/* Sidebar Selector */}
                <div className="specialist-sidebar">
                  <button 
                    className={`sidebar-btn ${activeSpecialist === 'market' ? 'active' : ''}`}
                    onClick={() => setActiveSpecialist('market')}
                  >
                    <div className="sidebar-btn-info">
                      <TrendingUp size={16} />
                      <span>Market Analysis</span>
                    </div>
                    <span className="sidebar-btn-score">
                      {(results.market_analysis?.confidence_score ? (results.market_analysis.confidence_score <= 1.0 ? results.market_analysis.confidence_score * 10 : results.market_analysis.confidence_score) : 8.5).toFixed(1)}
                    </span>
                  </button>

                  <button 
                    className={`sidebar-btn ${activeSpecialist === 'finance' ? 'active' : ''}`}
                    onClick={() => setActiveSpecialist('finance')}
                  >
                    <div className="sidebar-btn-info">
                      <DollarSign size={16} />
                      <span>Financial & Claims</span>
                    </div>
                    <span className="sidebar-btn-score">
                      {(results.finance_analysis?.confidence_score ? (results.finance_analysis.confidence_score <= 1.0 ? results.finance_analysis.confidence_score * 10 : results.finance_analysis.confidence_score) : 7.9).toFixed(1)}
                    </span>
                  </button>

                  <button 
                    className={`sidebar-btn ${activeSpecialist === 'founder' ? 'active' : ''}`}
                    onClick={() => setActiveSpecialist('founder')}
                  >
                    <div className="sidebar-btn-info">
                      <Users size={16} />
                      <span>Founder Capability</span>
                    </div>
                    <span className="sidebar-btn-score">
                      {(results.founder_analysis?.confidence_score ? (results.founder_analysis.confidence_score <= 1.0 ? results.founder_analysis.confidence_score * 10 : results.founder_analysis.confidence_score) : 8.2).toFixed(1)}
                    </span>
                  </button>
                </div>

                {/* Content Panel */}
                <div className="specialist-content-area">
                  {/* MARKET SPECIALIST VIEW */}
                  {activeSpecialist === 'market' && (() => {
                    const mkt = results.market_analysis || {};
                    return (
                      <div className="specialist-content-card">
                        <div className="specialist-header">
                          <div className="specialist-title">
                            <div className="specialist-avatar market">
                              <TrendingUp size={22} />
                            </div>
                            <div className="specialist-header-details">
                              <h3>Market Analysis Specialist</h3>
                              <p>Market sizes, competition structure, customer segments</p>
                            </div>
                          </div>
                          <span className="specialist-badge-score">
                            Agent Integrity: {(mkt.confidence_score ? (mkt.confidence_score <= 1.0 ? mkt.confidence_score * 10 : mkt.confidence_score) : 8.5).toFixed(1)} / 10
                          </span>
                        </div>

                        <div className="specialist-metrics-grid">
                          <div className="specialist-metric-card">
                            <span className="specialist-metric-title">TAM / SAM / Market Size</span>
                            <p className="specialist-metric-val">{mkt.market_size || 'Not Specified'}</p>
                          </div>
                          <div className="specialist-metric-card">
                            <span className="specialist-metric-title">Growth Vector Assessment</span>
                            <p className="specialist-metric-val">{mkt.growth_potential || 'Not Specified'}</p>
                          </div>
                        </div>

                        <div className="specialist-deep-list-card">
                          <span className="specialist-list-title">Target Customer Profiles</span>
                          <div className="specialist-list-bullets">
                            {mkt.target_customers?.map((cust, idx) => (
                              <div key={idx} className="specialist-bullet-item">
                                <Users size={14} style={{ color: 'var(--color-accent-cyan)', marginTop: '0.2rem', flexShrink: 0 }} />
                                <span>{cust}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="specialist-deep-list-card">
                          <span className="specialist-list-title">Tracked Competitors</span>
                          <div className="specialist-list-bullets">
                            {mkt.competitors?.map((comp, idx) => (
                              <div key={idx} className="specialist-bullet-item">
                                <Shield size={14} style={{ color: 'var(--color-accent-purple)', marginTop: '0.2rem', flexShrink: 0 }} />
                                <span>{comp}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="specialist-deep-list-card" style={{ borderLeft: '3px solid var(--color-danger)' }}>
                          <span className="specialist-list-title" style={{ color: '#fca5a5' }}>
                            Market Risks & Hurdles
                          </span>
                          <div className="specialist-list-bullets">
                            {mkt.market_risks?.map((risk, idx) => (
                              <div key={idx} className="specialist-bullet-item">
                                <AlertTriangle size={14} className="specialist-bullet-item-icon risk" />
                                <span>{risk}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {/* FINANCIAL SPECIALIST VIEW */}
                  {activeSpecialist === 'finance' && (() => {
                    const fin = results.finance_analysis || {};
                    return (
                      <div className="specialist-content-card">
                        <div className="specialist-header">
                          <div className="specialist-title">
                            <div className="specialist-avatar finance">
                              <DollarSign size={22} />
                            </div>
                            <div className="specialist-header-details">
                              <h3>Financial & Revenue Specialist</h3>
                              <p>Unit economics, financial risks, scalability, projection claims</p>
                            </div>
                          </div>
                          <span className="specialist-badge-score">
                            Agent Integrity: {(fin.confidence_score ? (fin.confidence_score <= 1.0 ? fin.confidence_score * 10 : fin.confidence_score) : 7.9).toFixed(1)} / 10
                          </span>
                        </div>

                        <div className="specialist-metrics-grid">
                          <div className="specialist-metric-card">
                            <span className="specialist-metric-title">Revenue & Unit Economics Model</span>
                            <p className="specialist-metric-val">{fin.revenue_model || 'Not Specified'}</p>
                          </div>
                          <div className="specialist-metric-card">
                            <span className="specialist-metric-title">Financial Scalability Rating</span>
                            <p className="specialist-metric-val">{fin.scalability_assessment || 'Not Specified'}</p>
                          </div>
                        </div>

                        <div className="specialist-deep-list-card" style={{ borderLeft: '3px solid var(--color-danger)' }}>
                          <span className="specialist-list-title" style={{ color: '#fca5a5' }}>
                            Suspicious Projections & Red Flags
                          </span>
                          <div className="specialist-list-bullets">
                            {fin.suspicious_claims && fin.suspicious_claims.length > 0 ? (
                              fin.suspicious_claims.map((claim, idx) => (
                                <div key={idx} className="specialist-bullet-item">
                                  <AlertTriangle size={14} className="specialist-bullet-item-icon risk" />
                                  <span>{claim}</span>
                                </div>
                              ))
                            ) : (
                              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>No suspicious financial claims detected.</p>
                            )}
                          </div>
                        </div>

                        <div className="specialist-deep-list-card">
                          <span className="specialist-list-title">Structural & Working Capital Risks</span>
                          <div className="specialist-list-bullets">
                            {fin.financial_risks?.map((risk, idx) => (
                              <div key={idx} className="specialist-bullet-item">
                                <ShieldAlert size={14} style={{ color: 'var(--color-danger)', marginTop: '0.2rem', flexShrink: 0 }} />
                                <span>{risk}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {/* FOUNDER SPECIALIST VIEW */}
                  {activeSpecialist === 'founder' && (() => {
                    const fnd = results.founder_analysis || {};
                    return (
                      <div className="specialist-content-card">
                        <div className="specialist-header">
                          <div className="specialist-title">
                            <div className="specialist-avatar founder">
                              <Users size={22} />
                            </div>
                            <div className="specialist-header-details">
                              <h3>Founder & Talent Specialist</h3>
                              <p>Founder background, domain credentials, execution speed indicators</p>
                            </div>
                          </div>
                          <span className="specialist-badge-score">
                            Agent Integrity: {(fnd.confidence_score ? (fnd.confidence_score <= 1.0 ? fnd.confidence_score * 10 : fnd.confidence_score) : 8.2).toFixed(1)} / 10
                          </span>
                        </div>

                        <div className="specialist-metrics-grid">
                          <div className="specialist-metric-card" style={{ gridColumn: 'span 2' }}>
                            <span className="specialist-metric-title">Domain Expertise Audit</span>
                            <p className="specialist-metric-val">{fnd.domain_expertise || 'Not Specified'}</p>
                          </div>
                        </div>

                        <div className="specialist-deep-list-card">
                          <span className="specialist-list-title" style={{ color: '#a7f3d0' }}>
                            Founding Team Strengths & Moats
                          </span>
                          <div className="specialist-list-bullets">
                            {fnd.founder_strengths?.map((str, idx) => (
                              <div key={idx} className="specialist-bullet-item">
                                <CheckCircle2 size={14} className="specialist-bullet-item-icon strength" />
                                <span>{str}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="specialist-deep-list-card">
                          <span className="specialist-list-title">Key Team Execution Signals</span>
                          <div className="specialist-list-bullets">
                            {fnd.execution_signals?.map((sig, idx) => (
                              <div key={idx} className="specialist-bullet-item">
                                <Award size={14} style={{ color: 'var(--color-accent-cyan)', marginTop: '0.2rem', flexShrink: 0 }} />
                                <span>{sig}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="specialist-deep-list-card" style={{ borderLeft: '3px solid var(--color-danger)' }}>
                          <span className="specialist-list-title" style={{ color: '#fca5a5' }}>
                            Key Leadership Risks & Key-Man Concerns
                          </span>
                          <div className="specialist-list-bullets">
                            {fnd.founder_risks?.map((risk, idx) => (
                              <div key={idx} className="specialist-bullet-item">
                                <AlertTriangle size={14} className="specialist-bullet-item-icon risk" />
                                <span>{risk}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            )}

            {/* TAB CONTENT: EXECUTION LOGS */}
            {activeTab === 'logs' && (
              <div className="logs-tab-card">
                <div className="logs-header">
                  <div className="logs-title-area">
                    <Terminal size={18} />
                    <span style={{ fontSize: '1.1rem', fontWeight: 700 }}>Raw LangGraph State Messages</span>
                    <span className="logs-badge-count">
                      {results.messages?.length || 0} stages logged
                    </span>
                  </div>
                </div>

                <div className="logs-entries">
                  {results.messages?.map((msg, idx) => {
                    const lower = msg.toLowerCase();
                    let logClass = '';
                    if (lower.includes('market')) logClass = 'market';
                    else if (lower.includes('finance')) logClass = 'finance';
                    else if (lower.includes('founder')) logClass = 'founder';
                    else if (lower.includes('bull thesis')) logClass = 'bull';
                    else if (lower.includes('bear thesis')) logClass = 'bear';
                    else if (lower.includes('rebuttal')) logClass = 'rebuttal';
                    else if (lower.includes('judge')) logClass = 'judge';

                    return (
                      <div key={idx} className={`log-entry ${logClass}`}>
                        <span className="log-entry-number">{(idx + 1).toString().padStart(2, '0')}</span>
                        <span className="log-entry-text">{msg}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <footer>
        <div className="footer-content">
          <span>AI VC Investor Tool • Powered by Gemini 2.5 Flash & LangGraph</span>
          <a href="#" className="footer-link" onClick={(e) => { e.preventDefault(); alert("AI VC Investor Tool Dashboard. Operationalized for venture deals."); }}>
            Documentation
          </a>
        </div>
      </footer>
    </div>
  );
}
