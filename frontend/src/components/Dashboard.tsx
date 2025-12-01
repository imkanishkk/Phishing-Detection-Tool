import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Shield,
    Search,
    Mail,
    AlertTriangle,
    CheckCircle,
    Activity,
    Lock,
    ChevronRight,
    Terminal
} from 'lucide-react';
import { scanUrl, scanEmail } from '../services/api';

const Dashboard: React.FC = () => {
    const [url, setUrl] = useState('');
    const [emailHeaders, setEmailHeaders] = useState('');
    const [result, setResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState<'url' | 'email'>('url');

    const handleUrlScan = async () => {
        if (!url) return;
        setLoading(true);
        setResult(null);
        try {
            const data = await scanUrl(url);
            setResult(data);
        } catch (error) {
            console.error("Scan failed", error);
        } finally {
            setLoading(false);
        }
    };

    const handleEmailScan = async () => {
        if (!emailHeaders) return;
        setLoading(true);
        setResult(null);
        try {
            const data = await scanEmail(emailHeaders);
            setResult(data);
        } catch (error) {
            console.error("Scan failed", error);
        } finally {
            setLoading(false);
        }
    };

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    const resultVariants = {
        hidden: { opacity: 0, scale: 0.95 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } }
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 relative overflow-hidden font-sans">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px]" />
            </div>

            <div className="max-w-5xl mx-auto relative z-10">
                {/* Header */}
                <motion.header
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between mb-12"
                >
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-500/10 rounded-xl border border-blue-500/20">
                            <Shield className="w-8 h-8 text-blue-400" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                                PhishingGuard
                            </h1>
                            <p className="text-slate-400 text-sm">Advanced Threat Detection</p>
                        </div>
                    </div>
                    <div className="hidden md:flex items-center gap-4 text-sm text-slate-400">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                            System Operational
                        </div>
                    </div>
                </motion.header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Main Input Section */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="lg:col-span-7 space-y-6"
                    >
                        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-2xl">
                            {/* Tabs */}
                            <div className="flex p-1 bg-slate-950/50 rounded-xl mb-8 border border-slate-800/50">
                                <button
                                    onClick={() => { setActiveTab('url'); setResult(null); }}
                                    className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-300 ${activeTab === 'url'
                                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                                        }`}
                                >
                                    <Search className="w-4 h-4" />
                                    URL Scanner
                                </button>
                                <button
                                    onClick={() => { setActiveTab('email'); setResult(null); }}
                                    className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-300 ${activeTab === 'email'
                                            ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/25'
                                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                                        }`}
                                >
                                    <Mail className="w-4 h-4" />
                                    Email Analyzer
                                </button>
                            </div>

                            {/* Input Area */}
                            <div className="space-y-6">
                                <AnimatePresence mode="wait">
                                    {activeTab === 'url' ? (
                                        <motion.div
                                            key="url"
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 20 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <label className="block text-sm font-medium text-slate-300 mb-2">Target URL</label>
                                            <div className="relative group">
                                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                    <Lock className="h-5 w-5 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
                                                </div>
                                                <input
                                                    type="text"
                                                    value={url}
                                                    onChange={(e) => setUrl(e.target.value)}
                                                    className="block w-full pl-12 pr-4 py-4 bg-slate-950/50 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                                                    placeholder="https://example.com/suspicious-link"
                                                />
                                            </div>
                                            <button
                                                onClick={handleUrlScan}
                                                disabled={loading || !url}
                                                className="mt-6 w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-semibold py-4 px-6 rounded-xl shadow-lg shadow-blue-600/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
                                            >
                                                {loading ? (
                                                    <Activity className="w-5 h-5 animate-spin" />
                                                ) : (
                                                    <Search className="w-5 h-5" />
                                                )}
                                                {loading ? 'Scanning Target...' : 'Scan URL Now'}
                                            </button>
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key="email"
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 20 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <label className="block text-sm font-medium text-slate-300 mb-2">Email Headers</label>
                                            <div className="relative">
                                                <textarea
                                                    value={emailHeaders}
                                                    onChange={(e) => setEmailHeaders(e.target.value)}
                                                    className="block w-full p-4 bg-slate-950/50 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all font-mono text-sm h-48 resize-none"
                                                    placeholder="Paste raw email headers here..."
                                                />
                                            </div>
                                            <button
                                                onClick={handleEmailScan}
                                                disabled={loading || !emailHeaders}
                                                className="mt-6 w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white font-semibold py-4 px-6 rounded-xl shadow-lg shadow-purple-600/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
                                            >
                                                {loading ? (
                                                    <Activity className="w-5 h-5 animate-spin" />
                                                ) : (
                                                    <Mail className="w-5 h-5" />
                                                )}
                                                {loading ? 'Analyzing Headers...' : 'Analyze Email'}
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Quick Tips / Features */}
                        <div className="grid grid-cols-3 gap-4">
                            {[
                                { icon: Shield, label: "Real-time Protection", color: "text-blue-400" },
                                { icon: Terminal, label: "Deep Analysis", color: "text-purple-400" },
                                { icon: Activity, label: "AI Powered", color: "text-green-400" }
                            ].map((item, idx) => (
                                <div key={idx} className="bg-slate-900/30 border border-slate-800/50 rounded-xl p-4 flex flex-col items-center text-center gap-2 hover:bg-slate-800/50 transition-colors">
                                    <item.icon className={`w-6 h-6 ${item.color}`} />
                                    <span className="text-xs font-medium text-slate-400">{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Results Section */}
                    <div className="lg:col-span-5">
                        <AnimatePresence mode="wait">
                            {result ? (
                                <motion.div
                                    key="result"
                                    variants={resultVariants}
                                    initial="hidden"
                                    animate="visible"
                                    exit="hidden"
                                    className={`h-full bg-slate-900/50 backdrop-blur-xl border rounded-2xl p-6 shadow-2xl flex flex-col ${result.is_safe ? 'border-green-500/30' : 'border-red-500/30'
                                        }`}
                                >
                                    <div className="flex items-center justify-between mb-6">
                                        <h2 className="text-lg font-semibold text-slate-200">Analysis Report</h2>
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${result.is_safe ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                                            }`}>
                                            {result.is_safe ? 'Safe' : 'Malicious'}
                                        </span>
                                    </div>

                                    <div className="flex flex-col items-center justify-center py-8 mb-8 relative">
                                        <div className={`w-32 h-32 rounded-full flex items-center justify-center border-4 ${result.is_safe ? 'border-green-500/20' : 'border-red-500/20'
                                            }`}>
                                            <div className={`w-24 h-24 rounded-full flex items-center justify-center ${result.is_safe ? 'bg-green-500/10' : 'bg-red-500/10'
                                                }`}>
                                                {result.is_safe ? (
                                                    <CheckCircle className="w-12 h-12 text-green-500" />
                                                ) : (
                                                    <AlertTriangle className="w-12 h-12 text-red-500" />
                                                )}
                                            </div>
                                        </div>
                                        <div className="mt-4 text-center">
                                            <p className="text-sm text-slate-400 uppercase tracking-widest">Risk Score</p>
                                            <p className={`text-4xl font-bold ${result.is_safe ? 'text-green-400' : 'text-red-400'
                                                }`}>
                                                {result.risk_score}<span className="text-lg text-slate-500">/100</span>
                                            </p>
                                        </div>
                                    </div>

                                    {result.flags && result.flags.length > 0 && (
                                        <div className="mb-6">
                                            <h3 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
                                                <AlertTriangle className="w-4 h-4 text-amber-500" />
                                                Detected Threats
                                            </h3>
                                            <div className="space-y-2">
                                                {result.flags.map((flag: string, idx: number) => (
                                                    <motion.div
                                                        key={idx}
                                                        initial={{ opacity: 0, x: -10 }}
                                                        animate={{ opacity: 1, x: 0 }}
                                                        transition={{ delay: idx * 0.1 }}
                                                        className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-sm text-red-300 flex items-start gap-2"
                                                    >
                                                        <ChevronRight className="w-4 h-4 mt-0.5 shrink-0 opacity-50" />
                                                        {flag}
                                                    </motion.div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    <div className="mt-auto pt-6 border-t border-slate-800">
                                        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Technical Details</h3>
                                        <div className="bg-slate-950 rounded-lg p-4 overflow-x-auto border border-slate-800">
                                            <pre className="text-xs font-mono text-slate-400">
                                                {JSON.stringify(result.details, null, 2)}
                                            </pre>
                                        </div>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="h-full bg-slate-900/30 border border-slate-800/50 rounded-2xl p-8 flex flex-col items-center justify-center text-center border-dashed"
                                >
                                    <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mb-4">
                                        <Activity className="w-8 h-8 text-slate-600" />
                                    </div>
                                    <h3 className="text-lg font-medium text-slate-300 mb-2">Ready to Scan</h3>
                                    <p className="text-slate-500 text-sm max-w-xs">
                                        Enter a URL or email headers to begin the comprehensive security analysis.
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
