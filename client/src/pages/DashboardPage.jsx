import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { progressAPI, courseAPI, aiAPI } from '../services/api';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { HiAcademicCap, HiClock, HiLightningBolt, HiTrendingUp, HiArrowRight, HiFire, HiStar } from 'react-icons/hi';
import { FaTrophy, FaRocket } from 'react-icons/fa';

function StatCard({ icon, label, value, sub, color = 'primary' }) {
  const colors = {
    primary: 'from-primary-500/20 to-primary-500/5 border-primary-500/30',
    emerald: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/30',
    amber: 'from-amber-500/20 to-amber-500/5 border-amber-500/30',
    violet: 'from-violet-500/20 to-violet-500/5 border-violet-500/30',
  };
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={`card bg-gradient-to-br ${colors[color]}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="text-2xl">{icon}</div>
      </div>
      <div className="text-2xl font-bold text-white mb-1">{value}</div>
      <div className="text-dark-400 text-sm">{label}</div>
      {sub && <div className="text-dark-500 text-xs mt-1">{sub}</div>}
    </motion.div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [courses, setCourses] = useState([]);
  const [activeProgress, setActiveProgress] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const [statsRes, coursesRes, progressRes] = await Promise.all([
        progressAPI.getStats(),
        courseAPI.getAll(),
        progressAPI.getAll()
      ]);
      setStats(statsRes.data.stats);
      setCourses(coursesRes.data.courses);
      
      const active = progressRes.data.progress.find(p => p.status === 'active') || progressRes.data.progress[0];
      setActiveProgress(active || null);

      // Load recommendations if profile is complete
      if (user?.profileCompleted) {
        try {
          const recRes = await aiAPI.recommendations();
          setRecommendations(recRes.data.recommendations || []);
        } catch { /* Non-critical */ }
      }
    } catch (err) {
      console.error('Dashboard load error:', err);
    }
    setLoading(false);
  };

  const daysUntil = (date) => {
    if (!date) return '—';
    const diff = Math.ceil((new Date(date) - new Date()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? `${diff} Days` : 'Completed';
  };

  if (loading) {
    return (
      <div className="p-8 space-y-6">
        <div className="skeleton h-20 w-96 max-w-full rounded-2xl" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-32 rounded-2xl" />)}
        </div>
        <div className="skeleton h-64 rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 space-y-8">
      {/* Welcome */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">
            Welcome back, {user?.name?.split(' ')[0]} 👋
          </h1>
          <p className="text-dark-400">
            {stats?.streak?.current > 0 ? (
              <span className="flex items-center gap-2">
                <HiFire className="text-accent-amber" />
                {stats.streak.current}-day streak! Keep it going!
              </span>
            ) : 'Ready to continue your journey?'}
          </p>
        </div>
        {activeProgress && (
          <Link to={`/roadmap?course=${activeProgress.courseId?._id}`} className="btn-primary flex items-center gap-2">
            Resume Learning <HiArrowRight />
          </Link>
        )}
      </motion.div>

      {/* Active Course Tracking (Prominent) */}
      {activeProgress && activeProgress.courseId && (
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="card border-primary-500/30 bg-primary-500/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 blur-3xl rounded-full" />
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="text-5xl md:text-6xl p-4 bg-dark-900/50 rounded-2xl border border-dark-700/50">
              {activeProgress.courseId.icon}
            </div>
            <div className="flex-1 w-full">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <div className="text-xs text-primary-400 font-semibold mb-1 uppercase tracking-wider">Current Focus</div>
                  <h2 className="text-2xl font-bold text-white mb-1">{activeProgress.courseId.title}</h2>
                  <p className="text-dark-400 text-sm">{activeProgress.courseId.duration} · Started {new Date(activeProgress.enrolledAt).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold gradient-text">{activeProgress.overallProgress}%</div>
                  <div className="text-dark-400 text-xs">Complete</div>
                </div>
              </div>
              <div className="w-full h-3 bg-dark-800 rounded-full overflow-hidden mt-4">
                <div className="h-full bg-gradient-to-r from-primary-500 to-accent-emerald rounded-full transition-all duration-1000" style={{ width: `${activeProgress.overallProgress}%` }} />
              </div>
              <p className="text-dark-400 text-xs mt-3 text-right">
                {activeProgress.completedModules?.length || 0} of {activeProgress.courseId.modules?.length || 0} modules completed
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<HiAcademicCap className="text-primary-400" />} label="Career Goal" value={stats?.careerGoal || 'Not Set'} color="primary" />
        <StatCard icon={<HiTrendingUp className="text-emerald-400" />} label="Overall Progress" value={`${stats?.overallProgress || 0}%`} sub={stats?.currentCourse !== 'None' ? stats.currentCourse : null} color="emerald" />
        <StatCard icon={<HiLightningBolt className="text-amber-400" />} label="Modules Completed" value={stats?.totalModulesCompleted || 0} sub={`${Math.round((stats?.totalStudyMinutes || 0) / 60)}h studied`} color="amber" />
        <StatCard icon={<HiClock className="text-violet-400" />} label="Est. Completion" value={daysUntil(stats?.estimatedCompletion)} color="violet" />
      </div>

      {/* Weekly Activity Chart */}
      {stats?.weeklyActivity && stats.weeklyActivity.some(d => d.minutes > 0) && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card">
          <h3 className="text-lg font-semibold text-white mb-6">Weekly Activity</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={stats.weeklyActivity}>
              <defs>
                <linearGradient id="activityGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="day" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px' }}
                labelStyle={{ color: '#f1f5f9' }}
              />
              <Area type="monotone" dataKey="minutes" stroke="#6366f1" fillOpacity={1} fill="url(#activityGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      )}

      {/* Courses Section */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">
            {user?.enrolledCourses?.length > 0 ? 'Continue Learning' : 'Recommended Courses'}
          </h3>
          <Link to="/roadmap" className="btn-ghost text-sm flex items-center gap-1">View All <HiArrowRight /></Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {(recommendations.length > 0 ? recommendations.slice(0, 3) : courses.slice(0, 3)).map((item, i) => {
            const course = item.course || item;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="card-hover"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{course.icon}</span>
                  <div>
                    <h4 className="text-white font-semibold text-sm">{course.title}</h4>
                    <p className="text-dark-500 text-xs">{course.duration} · {course.difficulty}</p>
                  </div>
                </div>
                {item.matchScore && (
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex-1 h-1.5 bg-dark-700 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-primary-500 to-accent-violet rounded-full" style={{ width: `${item.matchScore}%` }} />
                    </div>
                    <span className="text-primary-400 text-xs font-semibold">{item.matchScore}%</span>
                  </div>
                )}
                {item.reason && <p className="text-dark-400 text-xs mb-3 line-clamp-2">{item.reason}</p>}
                <p className="text-dark-400 text-xs mb-4 line-clamp-2">{course.shortDescription || course.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {(course.skills || []).slice(0, 4).map((s, j) => (
                    <span key={j} className="badge-primary text-[10px]">{s}</span>
                  ))}
                </div>
                <Link to={`/roadmap?course=${course._id}`} className="btn-primary w-full text-sm text-center">
                  View Roadmap
                </Link>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { to: '/analysis', icon: <FaRocket className="text-primary-400" />, label: 'Career Analysis' },
            { to: '/roadmap', icon: <HiAcademicCap className="text-accent-cyan" />, label: 'My Roadmap' },
            { to: '/achievements', icon: <FaTrophy className="text-accent-amber" />, label: 'Achievements' },
            { to: '/certificate', icon: <HiStar className="text-accent-violet" />, label: 'Certificates' },
          ].map((action, i) => (
            <Link key={i} to={action.to} className="card-hover text-center py-6">
              <div className="text-2xl mb-2 flex justify-center">{action.icon}</div>
              <span className="text-sm text-dark-300">{action.label}</span>
            </Link>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
