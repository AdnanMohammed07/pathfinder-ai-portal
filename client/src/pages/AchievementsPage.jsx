import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { achievementAPI } from '../services/api';

export default function AchievementsPage() {
  const [achievements, setAchievements] = useState([]);
  const [totalEarned, setTotalEarned] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAchievements();
  }, []);

  const loadAchievements = async () => {
    try {
      const { data } = await achievementAPI.getAll();
      setAchievements(data.achievements);
      setTotalEarned(data.totalEarned);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="skeleton h-12 w-64 rounded-xl mb-8" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => <div key={i} className="skeleton h-40 rounded-2xl" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-white mb-2">Achievements</h1>
        <p className="text-dark-400 mb-8">
          {totalEarned} of {achievements.length} achievements unlocked
        </p>
      </motion.div>

      {/* Progress Bar */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card mb-8">
        <div className="flex items-center justify-between mb-3">
          <span className="text-dark-300 text-sm">Progress</span>
          <span className="text-primary-400 text-sm font-semibold">{achievements.length > 0 ? Math.round((totalEarned / achievements.length) * 100) : 0}%</span>
        </div>
        <div className="w-full h-3 bg-dark-700 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary-500 to-accent-violet rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${achievements.length > 0 ? (totalEarned / achievements.length) * 100 : 0}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </div>
      </motion.div>

      {/* Achievements Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {achievements.map((ach, i) => (
          <motion.div
            key={ach.key || i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className={`card text-center transition-all duration-300 ${
              ach.earned
                ? 'border-primary-500/30 hover:border-primary-500/50 hover:shadow-lg hover:shadow-primary-500/10'
                : 'opacity-40 grayscale'
            }`}
          >
            <div className={`text-5xl mb-3 ${ach.earned ? '' : 'grayscale opacity-50'}`}>
              {ach.icon}
            </div>
            <h3 className={`font-semibold mb-1 ${ach.earned ? 'text-white' : 'text-dark-500'}`}>
              {ach.title}
            </h3>
            <p className="text-dark-400 text-xs mb-3">{ach.description}</p>
            {ach.earned ? (
              <span className="badge-success text-[10px]">
                ✓ Earned {ach.earnedAt ? new Date(ach.earnedAt).toLocaleDateString() : ''}
              </span>
            ) : (
              <span className="badge text-[10px] bg-dark-700/50 text-dark-500 border border-dark-600">
                🔒 Locked
              </span>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
