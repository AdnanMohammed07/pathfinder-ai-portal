import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { aiAPI } from '../services/api';
import { HiCheck, HiExclamation, HiStar, HiArrowRight, HiRefresh, HiAcademicCap } from 'react-icons/hi';
import { FaRocket, FaBrain } from 'react-icons/fa';

const loadingTexts = [
  'Analyzing your profile...',
  'Evaluating skill proficiency...',
  'Computing career readiness...',
  'Mapping skill gaps...',
  'Matching career paths...',
  'Generating personalized insights...',
  'Almost there...'
];

function ProgressRing({ value, size = 160, strokeWidth = 10, color = '#6366f1' }) {
  const radius = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (value / 100) * circ;
  const scoreColor = value >= 80 ? '#10b981' : value >= 60 ? '#f59e0b' : '#ef4444';

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={scoreColor} />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(100,116,139,0.2)" strokeWidth={strokeWidth} />
        <motion.circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke="url(#scoreGradient)" strokeWidth={strokeWidth} strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 2, ease: 'easeOut', delay: 0.5 }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <motion.span
          className="text-4xl font-bold text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {value}%
        </motion.span>
        <span className="text-dark-400 text-xs mt-1">Career Ready</span>
      </div>
    </div>
  );
}

export default function AnalysisPage() {
  const [phase, setPhase] = useState('loading'); // loading, results
  const [analysis, setAnalysis] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loadingText, setLoadingText] = useState(0);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const { user, checkAuth } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.careerAnalysis?.analyzedAt) {
      setAnalysis(user.careerAnalysis);
      fetchRecommendations();
      return;
    }
    runAnalysis();
  }, []);

  const fetchRecommendations = async () => {
    try {
      const { data } = await aiAPI.recommendations();
      setRecommendations(data.recommendations || []);
      setPhase('results');
    } catch {
      setPhase('results');
    }
  };

  useEffect(() => {
    if (phase !== 'loading') return;
    const textTimer = setInterval(() => {
      setLoadingText(prev => (prev + 1) % loadingTexts.length);
    }, 2000);
    const progressTimer = setInterval(() => {
      setProgress(prev => Math.min(prev + Math.random() * 8, 90));
    }, 500);
    return () => { clearInterval(textTimer); clearInterval(progressTimer); };
  }, [phase]);

  const runAnalysis = async () => {
    setPhase('loading');
    setProgress(0);
    setError('');
    try {
      const { data } = await aiAPI.analyze();
      setProgress(100);
      setTimeout(async () => {
        setAnalysis(data.analysis);
        await checkAuth();
        await fetchRecommendations();
      }, 800);
    } catch (err) {
      setError(err.response?.data?.message || 'Analysis failed. Please try again.');
      setPhase('results');
    }
  };

  if (phase === 'loading') {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="text-center">
          <motion.div
            className="relative w-32 h-32 mx-auto mb-8"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          >
            <div className="absolute inset-0 rounded-full border-2 border-primary-500/30" />
            <div className="absolute inset-2 rounded-full border-2 border-accent-violet/30 animate-pulse" />
            <div className="absolute inset-4 rounded-full border-2 border-accent-cyan/30" />
            <div className="absolute inset-0 flex items-center justify-center">
              <FaBrain className="text-3xl text-primary-400 animate-pulse" />
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.p
              key={loadingText}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-lg text-dark-300 mb-6"
            >
              {loadingTexts[loadingText]}
            </motion.p>
          </AnimatePresence>

          <div className="w-64 mx-auto bg-dark-800 rounded-full h-2 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary-500 to-accent-violet rounded-full"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <p className="text-dark-500 text-sm mt-3">{Math.round(progress)}%</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="card max-w-md text-center">
          <div className="text-5xl mb-4">😔</div>
          <h2 className="text-xl font-bold text-white mb-2">Analysis Failed</h2>
          <p className="text-dark-400 mb-6">{error}</p>
          <button onClick={runAnalysis} className="btn-primary flex items-center gap-2 mx-auto">
            <HiRefresh /> Try Again
          </button>
        </div>
      </div>
    );
  }

  const stars = Math.round((analysis?.readinessScore || 0) / 20);

  return (
    <div className="min-h-screen bg-dark-950 py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-3xl font-bold text-white mb-2">Career Analysis</h1>
          <p className="text-dark-400">AI-powered insights for your career journey</p>
        </motion.div>

        {/* Score Card */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="card text-center mb-8">
          <h2 className="text-lg font-semibold text-dark-300 mb-6">Career Readiness Score</h2>
          <ProgressRing value={analysis?.readinessScore || 0} />
          <div className="flex items-center justify-center gap-1 mt-4">
            {[...Array(5)].map((_, i) => (
              <HiStar key={i} className={`text-xl ${i < stars ? 'text-accent-amber' : 'text-dark-600'}`} />
            ))}
          </div>
        </motion.div>

        {/* Strengths & Weaknesses */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="card">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center"><HiCheck className="text-emerald-400" /></span>
              Strengths
            </h3>
            <ul className="space-y-3">
              {(analysis?.strengths || []).map((s, i) => (
                <motion.li key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.1 }} className="flex items-center gap-3 text-dark-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  {s}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="card">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center"><HiExclamation className="text-amber-400" /></span>
              Needs Improvement
            </h3>
            <ul className="space-y-3">
              {(analysis?.weaknesses || []).map((w, i) => (
                <motion.li key={i} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.1 }} className="flex items-center gap-3 text-dark-200">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  {w}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* AI Summary */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="card mb-8">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <FaBrain className="text-primary-400" /> AI Summary
          </h3>
          <p className="text-dark-300 leading-relaxed whitespace-pre-line">{analysis?.summary}</p>
        </motion.div>

        {/* Career Matches */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
          <h3 className="text-lg font-semibold text-white mb-4">Career Matches</h3>
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            {(analysis?.careerMatches || []).map((match, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.15 }}
                className="card-hover relative overflow-hidden"
              >
                {i === 0 && (
                  <div className="absolute top-3 right-3 badge-primary text-xs">
                    <FaRocket className="mr-1" /> Best Match
                  </div>
                )}
                <div className="text-3xl font-bold gradient-text mb-1">{match.matchScore}%</div>
                <h4 className="text-white font-semibold mb-2">{match.title}</h4>
                <p className="text-dark-400 text-sm mb-3">{match.reason}</p>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, j) => (
                    <HiStar key={j} className={`text-sm ${j < Math.round(match.matchScore / 20) ? 'text-accent-amber' : 'text-dark-600'}`} />
                  ))}
                </div>
                {match.salaryRange && (
                  <p className="text-accent-emerald text-xs mt-2">💰 {match.salaryRange}</p>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Course Recommendations */}
        {recommendations.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0 }} className="mb-12">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <HiAcademicCap className="text-primary-400" /> Recommended Learning Path
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {recommendations.slice(0, 2).map((item, i) => {
                const course = item.course || item;
                if (!course) return null;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.1 + i * 0.1 }}
                    className="card-hover border border-primary-500/20 bg-dark-800/80"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-3xl">{course.icon}</span>
                      <div>
                        <h4 className="text-white font-bold">{course.title}</h4>
                        <p className="text-dark-500 text-xs">{course.duration} · {course.difficulty}</p>
                      </div>
                    </div>
                    {item.matchScore && (
                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex-1 h-1.5 bg-dark-700 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-primary-500 to-accent-emerald rounded-full" style={{ width: `${item.matchScore}%` }} />
                        </div>
                        <span className="text-emerald-400 text-xs font-semibold">{item.matchScore}% Match</span>
                      </div>
                    )}
                    <p className="text-dark-300 text-sm mb-6 line-clamp-2">{item.reason || course.description}</p>
                    <button onClick={() => navigate(`/roadmap?course=${course._id}`)} className="btn-primary w-full flex items-center justify-center gap-2">
                      Start this Path <HiArrowRight />
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* CTA */}
        {recommendations.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="text-center">
            <button onClick={() => navigate('/dashboard')} className="btn-primary text-lg !px-8 !py-4 inline-flex items-center gap-2">
              Go to Dashboard <HiArrowRight />
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
