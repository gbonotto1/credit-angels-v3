import React, { useState, useEffect } from 'react';

// --- ICONE (SVG Inline) ---
const Icons = {
  Logo: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>,
  Menu: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>,
  X: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>,
  ArrowRight: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>,
  User: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  Lock: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
  Building: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M8 10h.01"/><path d="M16 10h.01"/><path d="M8 14h.01"/><path d="M16 14h.01"/></svg>,
  Mail: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>,
  ArrowLeft: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>,
  Plus: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>,
  Trash: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>,
  FileText: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></svg>,
  Save: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>,
  Send: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" x2="11" y1="2" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  CheckCircle: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
  AlertCircle: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>,
  PieChart: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>
};

// --- COMPONENTE PRINCIPALE ---
const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Stati per la landing page
  const [activeTab, setActiveTab] = useState('debtor');
  const [demoAmount, setDemoAmount] = useState(50000); 
  const [demoBudget, setDemoBudget] = useState(2500);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('home');
  };

  const onNavigate = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
    setIsMenuOpen(false);
  };

  const scrollToSection = (id) => {
    if (currentPage !== 'home') {
      setCurrentPage('home');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const renderPage = () => {
    switch(currentPage) {
      case 'signup': return <SignupPage onNavigate={onNavigate} onLoginSuccess={setUser} />;
      case 'login': return <LoginPage onNavigate={onNavigate} onLoginSuccess={setUser} />;
      case 'dashboard': return <DashboardPage user={user} onLogout={handleLogout} onNavigate={onNavigate} />;
      case 'debt_entry': return <DebtEntryPage onNavigate={onNavigate} user={user} />;
      case 'home':
      default: return <LandingPage activeTab={activeTab} setActiveTab={setActiveTab} demoAmount={demoAmount} setDemoAmount={setDemoAmount} demoBudget={demoBudget} setDemoBudget={setDemoBudget} scrollToSection={scrollToSection} onNavigate={onNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/90 backdrop-blur-md z-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentPage('home')}>
              <div className="bg-blue-600 p-2 rounded-lg text-white"><Icons.Logo /></div>
              <span className="font-bold text-2xl tracking-tight text-slate-900">Credit<span className="text-blue-600">Angels</span></span>
            </div>
            
            <div className="hidden md:flex space-x-8 items-center">
              {currentPage === 'home' && (
                <>
                  <button onClick={() => scrollToSection('how-it-works')} className="text-slate-600 hover:text-blue-600 transition">Come funziona</button>
                  <button onClick={() => scrollToSection('why-us')} className="text-slate-600 hover:text-blue-600 transition">Perché noi</button>
                  <button onClick={() => scrollToSection('pricing')} className="text-slate-600 hover:text-blue-600 transition">Quanto mi costa?</button>
                </>
              )}
              {user ? (
                <div className="flex items-center gap-4">
                  <span className="font-medium text-slate-900">Ciao, {user.nome}</span>
                  <button onClick={handleLogout} className="text-red-500 hover:text-red-700 font-medium">Esci</button>
                  <button onClick={() => onNavigate('dashboard')} className="px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition">Dashboard</button>
                </div>
              ) : (
                <>
                  {currentPage !== 'login' && <button onClick={() => onNavigate('login')} className="px-5 py-2.5 text-blue-600 font-semibold border border-blue-600 rounded-full hover:bg-blue-50 transition">Accedi</button>}
                  {currentPage !== 'signup' && <button onClick={() => onNavigate('signup')} className="px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition">Inizia Ora</button>}
                </>
              )}
            </div>
            <div className="md:hidden">
              <button onClick={toggleMenu} className="text-slate-600 p-2">{isMenuOpen ? <Icons.X /> : <Icons.Menu />}</button>
            </div>
          </div>
        </div>
        {isMenuOpen && (
           <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-xl">
             <div className="px-4 pt-2 pb-6 space-y-2">
                <button onClick={() => {onNavigate('dashboard'); setIsMenuOpen(false)}} className="block w-full text-left px-3 py-3 text-slate-600 font-medium border-b border-slate-50">Dashboard</button>
                <button onClick={() => {scrollToSection('how-it-works'); setIsMenuOpen(false)}} className="block w-full text-left px-3 py-3 text-slate-600 font-medium border-b border-slate-50">Come funziona</button>
                <button onClick={() => {scrollToSection('pricing'); setIsMenuOpen(false)}} className="block w-full text-left px-3 py-3 text-slate-600 font-medium border-b border-slate-50">Prezzi</button>
                <button onClick={handleLogout} className="block w-full text-left px-3 py-3 text-red-600 font-medium">Esci</button>
             </div>
           </div>
        )}
      </nav>

      <main className="pt-20">{renderPage()}</main>

      <footer className="bg-slate-50 py-12 border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="bg-slate-800 p-1.5 rounded-lg text-white"><Icons.Logo /></div>
            <span className="font-bold text-xl text-slate-800">CreditAngels</span>
          </div>
          <div className="text-slate-500 text-sm">&copy; {new Date().getFullYear()} CreditAngels. Tutti i diritti riservati.</div>
        </div>
      </footer>
    </div>
  );
};

// --- PAGINA DASHBOARD INTELLIGENTE ---
const DashboardPage = ({ user, onLogout, onNavigate }) => {
  const [debtData, setDebtData] = useState(null);
  const [totalDebt, setTotalDebt] = useState(0);
  const [monthlyBudget, setMonthlyBudget] = useState(0);
  const [planStatus, setPlanStatus] = useState('draft'); 
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    const storageKey = `creditAngels_debts_${user?.email || 'guest'}`;
    const savedData = localStorage.getItem(storageKey);
    const savedStatus = localStorage.getItem(`${storageKey}_status`);
    if (savedStatus) setPlanStatus(savedStatus);
    if (savedData) {
      const creditors = JSON.parse(savedData);
      setDebtData(creditors);
      const total = creditors.reduce((acc, curr) => acc + curr.invoices.reduce((sum, inv) => sum + (parseFloat(inv.importo) || 0), 0), 0);
      setTotalDebt(total);
      if (total > 0) setMonthlyBudget(Math.max(500, Math.ceil(total * 0.05 / 100) * 100));
    }
  }, [user]);

  const calculateSuccessProbability = () => {
    if (!totalDebt || !monthlyBudget) return 0;
    const months = totalDebt / monthlyBudget;
    if (months <= 12) return { score: 95, label: "Eccellente", color: "text-emerald-600", bg: "bg-emerald-500" };
    if (months <= 24) return { score: 75, label: "Buona", color: "text-blue-600", bg: "bg-blue-500" };
    if (months <= 48) return { score: 45, label: "Rischiosa", color: "text-orange-500", bg: "bg-orange-500" };
    return { score: 20, label: "Bassa", color: "text-red-500", bg: "bg-red-500" };
  };

  const probability = calculateSuccessProbability();
  const estimatedMonths = monthlyBudget > 0 ? Math.ceil(totalDebt / monthlyBudget) : 0;

  const handleSendProposals = () => {
    if (monthlyBudget <= 0) return alert("Inserisci un budget valido");
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setPlanStatus('sent');
      const storageKey = `creditAngels_debts_${user?.email || 'guest'}`;
      localStorage.setItem(`${storageKey}_status`, 'sent');
      let msg = "Email inviate con successo a:\n";
      debtData.forEach(c => { if(c.email) msg += `- ${c.email}\n`; });
      alert(msg);
    }, 2000);
  };

  const handleReset = () => {
    if(confirm("Vuoi annullare l'invio e rinegoziare?")) {
        setPlanStatus('draft');
        const storageKey = `creditAngels_debts_${user?.email || 'guest'}`;
        localStorage.removeItem(`${storageKey}_status`);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Dashboard di {user?.nome}</h1>
            <p className="text-slate-500">Azienda: <span className="font-semibold text-blue-600">{user?.ragioneSociale}</span></p>
          </div>
          {totalDebt > 0 && planStatus === 'sent' && (
              <div className="bg-emerald-50 border border-emerald-100 px-6 py-3 rounded-xl flex items-center gap-3">
                  <div className="bg-emerald-500 p-2 rounded-full text-white animate-pulse"><Icons.CheckCircle /></div>
                  <div>
                      <div className="text-emerald-800 font-bold">Proposte Inviate</div>
                      <div className="text-emerald-600 text-xs">In attesa di risposta</div>
                  </div>
              </div>
          )}
        </div>

        {totalDebt === 0 ? (
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <div className="text-slate-500 text-sm font-bold uppercase mb-2">Stato Pratiche</div>
              <div className="text-3xl font-bold text-slate-900">0</div>
              <p className="text-sm text-slate-400 mt-2">Nessuna pratica attiva</p>
            </div>
            <div 
              onClick={() => onNavigate('debt_entry')}
              className="md:col-span-2 bg-blue-600 p-8 rounded-2xl border border-blue-500 shadow-xl text-white flex flex-col items-center justify-center text-center cursor-pointer hover:bg-blue-700 transition group"
            >
              <div className="bg-white/20 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform"><Icons.Plus /></div>
              <div className="font-bold text-2xl mb-2">Inizia una Nuova Pratica</div>
              <p className="text-blue-100 max-w-md">Carica i tuoi debiti e fornitori per generare automaticamente un piano di rientro sostenibile.</p>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col md:flex-row justify-between gap-6 items-center">
                    <div>
                        <div className="text-sm text-slate-500 font-medium uppercase">Debito Totale Caricato</div>
                        <div className="text-4xl font-extrabold text-slate-900">€ {totalDebt.toLocaleString()}</div>
                        <div className="text-xs text-slate-400 mt-1">{debtData?.length} Fornitori coinvoti</div>
                    </div>
                    <div>
                         <button onClick={() => onNavigate('debt_entry')} className={`text-sm font-medium px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition ${planStatus === 'sent' ? 'opacity-50 cursor-not-allowed' : ''}`} disabled={planStatus === 'sent'}>Modifica Fatture</button>
                    </div>
                </div>
                <div className={`bg-white rounded-3xl shadow-lg border p-8 transition-all ${planStatus === 'sent' ? 'border-emerald-200 bg-emerald-50/10' : 'border-blue-100'}`}>
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2"><Icons.PieChart /> Definizione del Piano</h2>
                        {planStatus === 'sent' && <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold uppercase">Bloccato</span>}
                    </div>
                    <div className="mb-8">
                        <div className="flex justify-between mb-2">
                            <label className="text-slate-600 font-medium">Budget Mensile Suggerito</label>
                            <span className="text-2xl font-bold text-blue-600">€ {monthlyBudget.toLocaleString()}</span>
                        </div>
                        <input type="range" min={Math.ceil(totalDebt/60/100)*100} max={totalDebt} step={50} disabled={planStatus === 'sent'} value={monthlyBudget} onChange={(e) => setMonthlyBudget(parseInt(e.target.value))} className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600 disabled:opacity-50"/>
                        <div className="flex justify-between text-xs text-slate-400 mt-2">
                            <span>Min: € {Math.ceil(totalDebt/60).toLocaleString()} (60 rate)</span>
                            <span>Max: Saldo stralcio</span>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center">
                            <div className="text-xs text-slate-500 uppercase mb-1">Durata Stimata</div>
                            <div className="text-2xl font-bold text-slate-800">{estimatedMonths} Mesi</div>
                            <div className="text-xs text-slate-400">{(estimatedMonths/12).toFixed(1)} Anni</div>
                        </div>
                        <div className={`p-4 rounded-2xl border text-center ${planStatus === 'sent' ? 'bg-white' : 'bg-slate-50 border-slate-100'}`}>
                            <div className="text-xs text-slate-500 uppercase mb-1">Probabilità Accettazione</div>
                            <div className={`text-2xl font-bold ${probability.color}`}>{probability.label}</div>
                            <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2 overflow-hidden">
                                <div className={`h-full ${probability.bg}`} style={{width: `${probability.score}%`}}></div>
                            </div>
                        </div>
                    </div>
                    {planStatus !== 'sent' ? (
                        <button onClick={handleSendProposals} disabled={isSending} className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-xl shadow-blue-600/20 transition flex items-center justify-center gap-2 disabled:opacity-70">
                            {isSending ? <span className="animate-pulse">Invio in corso...</span> : <><Icons.Send /> Invia Proposte ai Creditori</>}
                        </button>
                    ) : (
                        <div className="text-center">
                            <p className="text-emerald-700 font-medium mb-4">Le proposte sono state inviate. Ti notificheremo appena i creditori risponderanno.</p>
                            <button onClick={handleReset} className="text-sm text-slate-400 hover:text-red-500 underline">Annulla e rinegozia</button>
                        </div>
                    )}
                </div>
            </div>
            <div className="space-y-6">
                <h3 className="font-bold text-slate-800 text-lg">Anteprima Ripartizione</h3>
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="max-h-[600px] overflow-y-auto">
                        {debtData && debtData.map((creditor) => {
                             const cTotal = creditor.invoices.reduce((sum, i) => sum + (parseFloat(i.importo) || 0), 0);
                             const share = (cTotal / totalDebt);
                             const monthlyPayment = monthlyBudget * share;
                             return (
                                <div key={creditor.id} className="p-5 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition">
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="font-bold text-slate-800 truncate pr-4">{creditor.ragioneSociale || 'Fornitore Senza Nome'}</div>
                                        <div className="text-xs font-bold bg-slate-100 px-2 py-1 rounded text-slate-500">{(share * 100).toFixed(1)}%</div>
                                    </div>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-slate-500">Debito Totale:</span>
                                        <span className="font-medium">€ {cTotal.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between items-center mt-3 pt-3 border-t border-slate-100">
                                        <span className="text-xs uppercase font-bold text-blue-600">Rata proposta</span>
                                        <span className="font-bold text-lg text-blue-700">€ {monthlyPayment.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                                    </div>
                                    <div className="text-xs text-slate-400 mt-1 text-right">per {estimatedMonths} mesi</div>
                                </div>
                             )
                        })}
                    </div>
                    <div className="bg-slate-50 p-4 text-center text-xs text-slate-500 border-t border-slate-200">
                        La ripartizione è calcolata proporzionalmente al debito ("Par Condicio Creditorum").
                    </div>
                </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// --- PAGINA CARICAMENTO DEBITI ---
const DebtEntryPage = ({ onNavigate, user }) => {
  const defaultState = [{ id: 1, ragioneSociale: '', piva: '', email: '', pec: '', invoices: [{ id: 101, data: '', numero: '', importo: '', descrizione: '' }] }];
  const [creditors, setCreditors] = useState(defaultState);
  const [lastSaved, setLastSaved] = useState(null);
  const storageKey = `creditAngels_debts_${user?.email || 'guest'}`;

  useEffect(() => {
    const savedData = localStorage.getItem(storageKey);
    if (savedData) setCreditors(JSON.parse(savedData));
  }, [user]);

  useEffect(() => {
    if (creditors.length > 0) {
      localStorage.setItem(storageKey, JSON.stringify(creditors));
      setLastSaved(new Date());
    }
  }, [creditors, user]);

  const handleCreditorChange = (id, field, value) => setCreditors(creditors.map(c => c.id === id ? { ...c, [field]: value } : c));
  const handleInvoiceChange = (cId, iId, field, value) => setCreditors(creditors.map(c => c.id !== cId ? c : { ...c, invoices: c.invoices.map(i => i.id === iId ? { ...i, [field]: value } : i) }));
  const addCreditor = () => setCreditors([...creditors, { id: Date.now(), ragioneSociale: '', piva: '', email: '', pec: '', invoices: [{ id: Date.now(), data: '', numero: '', importo: '', descrizione: '' }] }]);
  const removeCreditor = (id) => confirm("Eliminare fornitore?") && setCreditors(creditors.filter(c => c.id !== id));
  const addInvoice = (cId) => setCreditors(creditors.map(c => c.id !== cId ? c : { ...c, invoices: [...c.invoices, { id: Date.now(), data: '', numero: '', importo: '', descrizione: '' }] }));
  const removeInvoice = (cId, iId) => setCreditors(creditors.map(c => c.id !== cId ? c : { ...c, invoices: c.invoices.filter(i => i.id !== iId) }));
  const calculateTotal = () => creditors.reduce((sum, c) => sum + c.invoices.reduce((s, i) => s + (parseFloat(i.importo)||0), 0), 0);
  const clearData = () => { if(confirm("Cancellare tutto?")) { setCreditors(defaultState); localStorage.removeItem(storageKey); } };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8">
            <div>
                <button onClick={() => onNavigate('dashboard')} className="flex items-center gap-1 text-sm text-slate-500 hover:text-blue-600 mb-2"><Icons.ArrowLeft/> Dashboard</button>
                <h1 className="text-3xl font-bold text-slate-900">Caricamento Debiti</h1>
            </div>
            <div className="text-right"><div className="text-xs font-bold text-slate-500 uppercase">Totale</div><div className="text-2xl font-bold text-blue-600">€ {calculateTotal().toLocaleString()}</div></div>
        </div>
        <div className="space-y-8">
            {creditors.map((c, idx) => (
                <div key={c.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-blue-500"></div>
                    <div className="flex justify-between mb-6 border-b border-slate-100 pb-4">
                        <div className="flex items-center gap-2"><div className="bg-blue-100 p-2 rounded text-blue-600"><Icons.Building/></div><h2 className="font-bold text-xl">Fornitore {idx+1}</h2></div>
                        <button onClick={() => removeCreditor(c.id)} className="text-slate-300 hover:text-red-500"><Icons.Trash/></button>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                        <input type="text" placeholder="Ragione Sociale" className="p-3 bg-slate-50 border rounded-lg w-full" value={c.ragioneSociale} onChange={e=>handleCreditorChange(c.id, 'ragioneSociale', e.target.value)} />
                        <input type="text" placeholder="P.IVA" className="p-3 bg-slate-50 border rounded-lg w-full" value={c.piva} onChange={e=>handleCreditorChange(c.id, 'piva', e.target.value)} />
                        <input type="email" placeholder="Email Amministrazione" className="p-3 bg-slate-50 border rounded-lg w-full" value={c.email} onChange={e=>handleCreditorChange(c.id, 'email', e.target.value)} />
                        <input type="email" placeholder="PEC" className="p-3 bg-slate-50 border rounded-lg w-full" value={c.pec} onChange={e=>handleCreditorChange(c.id, 'pec', e.target.value)} />
                    </div>
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                        <h3 className="text-xs font-bold text-slate-500 uppercase mb-3 flex gap-2"><Icons.FileText/> Fatture</h3>
                        {c.invoices.map(i => (
                            <div key={i.id} className="grid grid-cols-1 md:grid-cols-12 gap-2 mb-2 bg-white p-2 rounded border border-slate-200 items-center">
                                <input type="date" className="md:col-span-2 p-2 border rounded text-sm" value={i.data} onChange={e=>handleInvoiceChange(c.id, i.id, 'data', e.target.value)}/>
                                <input type="text" placeholder="N." className="md:col-span-2 p-2 border rounded text-sm" value={i.numero} onChange={e=>handleInvoiceChange(c.id, i.id, 'numero', e.target.value)}/>
                                <input type="text" placeholder="Descrizione" className="md:col-span-5 p-2 border rounded text-sm" value={i.descrizione} onChange={e=>handleInvoiceChange(c.id, i.id, 'descrizione', e.target.value)}/>
                                <input type="number" placeholder="€" className="md:col-span-2 p-2 border rounded text-sm text-right" value={i.importo} onChange={e=>handleInvoiceChange(c.id, i.id, 'importo', e.target.value)}/>
                                <div className="md:col-span-1 text-center"><button onClick={() => removeInvoice(c.id, i.id)} className="text-slate-300 hover:text-red-500"><Icons.Trash/></button></div>
                            </div>
                        ))}
                        <button onClick={() => addInvoice(c.id)} className="text-sm font-bold text-blue-600 flex items-center gap-1 mt-2"><Icons.Plus/> Aggiungi Fattura</button>
                    </div>
                </div>
            ))}
        </div>
        <div className="mt-8 flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-6 rounded-2xl border border-slate-200 shadow-lg sticky bottom-6">
          <div className="flex gap-2 w-full md:w-auto">
             <button onClick={addCreditor} className="flex items-center gap-2 px-6 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition justify-center flex-1 md:flex-none"><Icons.Plus /> Aggiungi Fornitore</button>
             <button onClick={clearData} className="flex items-center gap-2 px-4 py-3 bg-red-50 text-red-600 font-bold rounded-xl hover:bg-red-100 transition justify-center" title="Svuota"><Icons.Trash /></button>
          </div>
          <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto items-center">
            <div className="text-right hidden md:block">
              <span className="block text-xs text-slate-500 uppercase">Totale Complessivo</span>
              <span className="block text-xl font-bold text-slate-900">€ {calculateTotal().toLocaleString('it-IT', {minimumFractionDigits: 2})}</span>
            </div>
            <button onClick={() => onNavigate('dashboard')} className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition w-full md:w-auto">Conferma Piano</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- AUTH PAGES ---
const SignupPage = ({ onNavigate, onLoginSuccess }) => {
  const [formData, setFormData] = useState({
    nome: '',
    cognome: '',
    titolo: 'titolare',
    ragioneSociale: '',
    piva: '',
    indirizzo: '',
    email: '',
    password: '',
    confermaPassword: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confermaPassword) {
      alert("Le password non coincidono!");
      return;
    }
    if (formData.password.length < 6) {
      alert("La password deve essere di almeno 6 caratteri.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const userData = { ...formData, id: Date.now() };
      delete userData.confermaPassword;
      localStorage.setItem('creditAngelsUsers', JSON.stringify([userData])); 
      setLoading(false);
      alert("Registrazione avvenuta con successo!");
      onLoginSuccess(userData);
      onNavigate('dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-slate-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full space-y-8 bg-white p-10 rounded-3xl shadow-xl border border-slate-100">
        <div>
          <button onClick={() => onNavigate('home')} className="text-slate-500 hover:text-blue-600 flex items-center gap-1 mb-6 text-sm font-medium">
            <Icons.ArrowLeft /> Torna alla Home
          </button>
          <h2 className="text-center text-3xl font-extrabold text-slate-900">Crea il tuo account</h2>
          <p className="mt-2 text-center text-sm text-slate-600">Inizia a gestire i tuoi crediti o debiti in modo intelligente.</p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Nome</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400"><Icons.User /></div>
                <input name="nome" required type="text" className="pl-10 w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Mario" onChange={handleChange} />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Cognome</label>
              <input name="cognome" required type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Rossi" onChange={handleChange} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Ruolo in azienda</label>
              <select name="titolo" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" onChange={handleChange}>
                <option value="titolare">Titolare / Amministratore</option>
                <option value="impiegato">Impiegato Amministrativo</option>
                <option value="cfo">CFO / Direttore Finanziario</option>
                <option value="altro">Altro</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Ragione Sociale</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400"><Icons.Building /></div>
                <input name="ragioneSociale" required type="text" className="pl-10 w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Azienda SRL" onChange={handleChange} />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Partita IVA</label>
              <input name="piva" required type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="IT000000000" onChange={handleChange} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Indirizzo Sede</label>
              <input name="indirizzo" required type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Via Roma 1, Milano" onChange={handleChange} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Email Aziendale</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400"><Icons.Mail /></div>
                <input name="email" required type="email" className="pl-10 w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="nome@azienda.it" onChange={handleChange} />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400"><Icons.Lock /></div>
                <input name="password" required type="password" className="pl-10 w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="••••••••" onChange={handleChange} />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Conferma Password</label>
              <input name="confermaPassword" required type="password" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="••••••••" onChange={handleChange} />
            </div>
          </div>
          <div className="pt-4">
            <button type="submit" disabled={loading} className={`w-full flex justify-center py-4 px-4 border border-transparent text-lg font-bold rounded-xl text-white ${loading ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'} shadow-lg`}>
              {loading ? 'Creazione account...' : 'Registrati Gratuitamente'}
            </button>
          </div>
          <div className="text-center mt-4">
            <span className="text-slate-600">Hai già un account? </span>
            <button type="button" onClick={() => onNavigate('login')} className="font-bold text-blue-600 hover:text-blue-500">Accedi qui</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const LoginPage = ({onNavigate, onLoginSuccess}) => {
    const [d, setD] = useState({});
    const sub = (e) => { e.preventDefault(); setTimeout(() => { 
        const users = JSON.parse(localStorage.getItem('creditAngelsUsers') || '[]');
        const u = users.find(x => x.email === d.email && x.password === d.password);
        if(u) { onLoginSuccess(u); onNavigate('dashboard'); }
        else { // Demo fallback
            if(d.password.length > 3) { onLoginSuccess({nome:'Utente Demo', ragioneSociale: 'Azienda Demo', email: d.email}); onNavigate('dashboard'); }
            else alert("Credenziali errate");
        }
    }, 500)};
    return (
        <div className="min-h-[80vh] flex items-center justify-center bg-slate-50 py-12 px-4">
            <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl">
                <button onClick={() => onNavigate('home')} className="text-slate-500 hover:text-blue-600 flex items-center gap-1 mb-6 text-sm font-medium"><Icons.ArrowLeft /> Home</button>
                <h2 className="text-2xl font-bold text-center mb-6">Accedi</h2>
                <form onSubmit={sub} className="space-y-4">
                    <input required type="email" placeholder="Email" className="w-full p-3 border rounded-xl" onChange={e=>setD({...d, email: e.target.value})}/>
                    <input required type="password" placeholder="Password" className="w-full p-3 border rounded-xl" onChange={e=>setD({...d, password: e.target.value})}/>
                    <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold">Entra</button>
                </form>
                <div className="text-center mt-4 text-sm text-slate-500 cursor-pointer hover:text-blue-600" onClick={()=>onNavigate('signup')}>Non hai un account? Registrati</div>
            </div>
        </div>
    )
}

// --- LANDING PAGE RESTAURATA ---
const LandingPage = ({ activeTab, setActiveTab, demoAmount, setDemoAmount, demoBudget, setDemoBudget, scrollToSection, onNavigate }) => {
  const stepsContent = {
    debtor: [
      { emoji: "📝", title: "1. Elenca i tuoi debiti", desc: "Inserisci l'elenco delle fatture scadute. Aggiungi semplicemente l'importo e l'email." },
      { emoji: "💰", title: "2. Decidi il tuo budget", desc: "Sei tu a decidere quanto puoi permetterti di allocare ogni mese per rientrare." },
      { emoji: "🤖", title: "3. L'algoritmo negozia", desc: "Il sistema calcola la distribuzione equa e invia una richiesta automatica." },
      { emoji: "✅", title: "4. Un solo pagamento", desc: "Quando i creditori accettano, versi il forfait a noi. Noi distribuiamo le quote." }
    ],
    creditor: [
      { emoji: "📂", title: "1. Carica le fatture", desc: "Elenca i crediti scaduti inserendo importo ed email del debitore." },
      { emoji: "⏳", title: "2. Attendi negoziazione", desc: "Il nostro algoritmo invita il debitore a definire un budget sostenibile." },
      { emoji: "📊", title: "3. Ricevi proposta", desc: "Ti invieremo una richiesta di piano di rientro calcolata sulla reale disponibilità." },
      { emoji: "💎", title: "4. Incassa regolarmente", desc: "Riceverai notifiche mensili e i pagamenti distribuiti automaticamente." }
    ]
  };

  const comparisonContent = {
    debtor: {
      title: "Perché usare CreditAngels invece di accordarti direttamente?",
      items: [
        { emoji: "🧮", title: "Calcolo Equo", desc: "La piattaforma calcola come distribuire il budget abbordabile a tutti i creditori." },
        { emoji: "⚖️", title: "Protezione Legale", desc: "Viene firmato un accordo automatico dove si impegnano a non perseguire azioni legali." },
        { emoji: "🤝", title: "Unico Pagamento", desc: "Fai un solo pagamento a CreditAngels e noi distribuiamo il budget ai tuoi creditori." },
        { emoji: "🧘", title: "Zero Stress", desc: "Riduci lo stress sapendo che nessun creditore ti farà un decreto ingiuntivo." },
        { emoji: "❤️", title: "Salva Relazioni", desc: "Mantieni un buon rapporto con il tuo fornitore, dimostrando la volontà di pagare." }
      ]
    },
    creditor: {
      title: "Perché usare CreditAngels invece di gestire il recupero da solo?",
      items: [
        { emoji: "🎯", title: "Piani Sostenibili", desc: "Aiutiamo il debitore a scegliere un budget reale, calcolando il piano più sicuro per te." },
        { emoji: "🔔", title: "Gestione Attiva", desc: "Ci preoccupiamo che il tuo cliente paghi ogni mese inviandogli notifiche e reminder." },
        { emoji: "📈", title: "Monitoraggio", desc: "Avrai una dashboard sempre attiva per monitorare lo stato del piano di rientro." },
        { emoji: "🚀", title: "Più Incassi", desc: "Finché i pagamenti passano dalla piattaforma, la regolarità degli incassi aumenta." },
        { emoji: "⚖️", title: "Tutela Legale", desc: "Se il debitore interrompe i pagamenti, ti inviamo il documento firmato per procedere." },
        { emoji: "🤝", title: "Clienti Fidelizzati", desc: "Conservi un buon rapporto con i clienti che erano in buona fede." }
      ]
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="pt-12 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-medium text-sm mb-6 border border-blue-100">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            La nuova era della mediazione B2B
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
            Trasformiamo il conflitto <br />
            in <span className="text-blue-600">soluzione condivisa</span>.
          </h1>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            CreditAngels media tra creditori e debitori nelle PMI. 
            Automatizziamo i piani di rientro per garantire liquidità ai fornitori e sostenibilità alle aziende.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto relative z-10">
          <div 
            onClick={() => { setActiveTab('debtor'); scrollToSection('how-it-works'); }}
            className={`group cursor-pointer relative p-8 rounded-3xl border-2 transition-all duration-300 hover:shadow-xl ${activeTab === 'debtor' ? 'border-blue-500 bg-white shadow-lg ring-4 ring-blue-500/10' : 'border-slate-200 bg-white/50 hover:border-blue-300'}`}
          >
            <div className="bg-blue-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-2xl">📈</div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Per le Aziende Debitrici</h3>
            <p className="text-lg font-medium text-blue-800 mb-4">"Stai cercando di pagare debiti scaduti?"</p>
            <div className="flex items-center text-blue-600 font-bold group-hover:translate-x-2 transition-transform gap-2">Scopri la soluzione <Icons.ArrowRight /></div>
          </div>

          <div 
             onClick={() => { setActiveTab('creditor'); scrollToSection('how-it-works'); }}
             className={`group cursor-pointer relative p-8 rounded-3xl border-2 transition-all duration-300 hover:shadow-xl ${activeTab === 'creditor' ? 'border-emerald-500 bg-white shadow-lg ring-4 ring-emerald-500/10' : 'border-slate-200 bg-white/50 hover:border-emerald-300'}`}
          >
            <div className="bg-emerald-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-2xl">💶</div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Per i Creditori</h3>
            <p className="text-lg font-medium text-emerald-800 mb-4">"Stai cercando di farti pagare fatture scadute?"</p>
            <div className="flex items-center text-emerald-600 font-bold group-hover:translate-x-2 transition-transform gap-2">Recupera crediti ora <Icons.ArrowRight /></div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section id="how-it-works" className={`py-24 bg-white relative overflow-hidden transition-colors duration-500 ${activeTab === 'creditor' ? 'bg-emerald-50/30' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-2 mb-4">Come funziona?</h2>
          </div>
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-10">
              {stepsContent[activeTab].map((step, index) => (
                <div key={index} className="flex gap-6 relative group">
                   {index !== 3 && <div className={`absolute left-6 top-12 bottom-[-40px] w-0.5 ${activeTab === 'creditor' ? 'bg-emerald-100' : 'bg-blue-100'}`}></div>}
                  <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl border-4 border-white shadow-md z-10 bg-white`}>{index + 1}</div>
                  <div className="pt-1">
                    <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2"><span>{step.emoji}</span> {step.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className={`rounded-3xl p-8 border shadow-xl relative transition-all duration-300 top-4 bg-white`}>
              <h4 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">🧮 Simulatore Rapido</h4>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-500 mb-2">Totale (€)</label>
                  <input type="range" min="5000" max="100000" step="1000" value={demoAmount} onChange={(e) => setDemoAmount(parseInt(e.target.value))} className="w-full h-2 rounded-lg cursor-pointer bg-slate-200 accent-blue-600"/>
                  <div className="flex justify-end font-bold text-blue-600">€ {demoAmount.toLocaleString()}</div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-500 mb-2">Budget Mensile (€)</label>
                  <input type="range" min="100" max="10000" step="100" value={demoBudget} onChange={(e) => setDemoBudget(parseInt(e.target.value))} className="w-full h-2 rounded-lg cursor-pointer bg-slate-200 accent-emerald-500"/>
                  <div className="flex justify-end font-bold text-emerald-600">€ {demoBudget.toLocaleString()}</div>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl text-center">
                   <div className="text-sm text-slate-500">Tempo stimato</div>
                   <div className="text-2xl font-bold text-slate-900">{Math.ceil(demoAmount / demoBudget)} Mesi</div>
                </div>
                <button onClick={() => onNavigate('signup')} className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition shadow-lg">Crea Piano Ora</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US (COMPARISON) */}
      <section id="why-us" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className={`text-2xl md:text-3xl font-bold text-center mb-12 leading-tight ${activeTab === 'creditor' ? 'text-emerald-900' : 'text-blue-900'}`}>
              {comparisonContent[activeTab].title}
            </h2>
            <div className="grid gap-6">
              {comparisonContent[activeTab].items.map((item, index) => (
                <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow flex gap-5 items-start">
                  <div className={`flex-shrink-0 p-3 rounded-xl text-2xl ${activeTab === 'creditor' ? 'bg-emerald-100' : 'bg-blue-100'}`}>{item.emoji}</div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-2">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="pricing" className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${activeTab === 'creditor' ? 'text-emerald-900' : 'text-blue-900'}`}>
              Quanto mi costa?
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">Un modello di business trasparente e allineato ai tuoi obiettivi.</p>
          </div>
          <div className="max-w-3xl mx-auto">
            {activeTab === 'debtor' ? (
              <div className="relative overflow-hidden bg-white rounded-3xl border-2 border-blue-100 shadow-xl p-8 md:p-12 text-center group hover:border-blue-200 transition-all">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-400 to-blue-600"></div>
                <div className="inline-flex items-center justify-center p-4 bg-blue-50 rounded-2xl mb-6 text-3xl">💰</div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Abbonamento Mensile Fisso</h3>
                <div className="flex justify-center items-baseline gap-2 mb-4">
                  <span className="text-5xl font-extrabold text-blue-600">€29</span>
                  <span className="text-slate-500 font-medium">/ mese</span>
                </div>
                <p className="text-slate-600 mb-8 leading-relaxed max-w-lg mx-auto">
                  Il servizio ha un costo fisso di 29 Euro al mese pagabili <strong>solo finché rimane attivo il piano di rientro</strong>.
                </p>
                <div className="bg-blue-50 rounded-xl p-4 inline-block text-blue-800 text-sm font-semibold">Nessun costo se interrompi il piano</div>
              </div>
            ) : (
              <div className="relative overflow-hidden bg-white rounded-3xl border-2 border-emerald-100 shadow-xl p-8 md:p-12 text-center group hover:border-emerald-200 transition-all">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-400 to-emerald-600"></div>
                <div className="inline-flex items-center justify-center p-4 bg-emerald-50 rounded-2xl mb-6 text-3xl">🏦</div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Commissione su Incassato</h3>
                <div className="flex justify-center items-baseline gap-2 mb-4">
                  <span className="text-5xl font-extrabold text-emerald-600">3%</span>
                  <span className="text-slate-500 font-medium">su ogni pagamento</span>
                </div>
                <p className="text-slate-600 mb-8 leading-relaxed max-w-lg mx-auto">
                  Credit Angels trattiene il 3% di tutti i pagamenti che il debitore effettua tramite la piattaforma. Nessun costo fisso.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 relative overflow-hidden">
         <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">Inizia oggi gratuitamente</h2>
          <button onClick={() => onNavigate('signup')} className="px-8 py-4 bg-white text-blue-600 font-bold text-lg rounded-full hover:bg-blue-50 shadow-xl transition">Crea Account</button>
        </div>
      </section>
    </>
  );
};

export default App;