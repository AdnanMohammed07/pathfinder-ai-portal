import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { progressAPI } from '../services/api';
import { HiDownload, HiStar, HiCheckCircle } from 'react-icons/hi';
import { FaRocket } from 'react-icons/fa';

export default function CertificatePage() {
  const { user } = useAuth();
  const [completedCourses, setCompletedCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCerts();
  }, []);

  const loadCerts = async () => {
    try {
      const { data } = await progressAPI.getAll();
      const completed = data.progress.filter(p => p.status === 'completed' || p.overallProgress >= 100);
      setCompletedCourses(completed);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const generateCertId = (courseId) => {
    const hash = courseId.slice(-8).toUpperCase();
    return `PF-${new Date().getFullYear()}-${hash}`;
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="skeleton h-12 w-64 rounded-xl mb-8" />
        <div className="skeleton h-64 rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-white mb-2">Certificates</h1>
        <p className="text-dark-400 mb-8">Complete courses to earn professional certificates</p>
      </motion.div>

      {completedCourses.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card text-center py-16">
          <div className="text-6xl mb-4">🎓</div>
          <h2 className="text-xl font-bold text-white mb-2">No Certificates Yet</h2>
          <p className="text-dark-400 max-w-md mx-auto">
            Complete a course to earn your first professional certificate. Keep learning — you're almost there!
          </p>
        </motion.div>
      ) : (
        <div className="space-y-8">
          {completedCourses.map((prog, i) => {
            const course = prog.courseId;
            const certId = generateCertId(course?._id || 'unknown');
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                {/* Certificate Preview */}
                <div className="card overflow-hidden">
                  <div className="relative bg-gradient-to-br from-dark-800 via-dark-900 to-dark-950 rounded-xl p-8 md:p-12 border border-primary-500/20">
                    {/* Decorative corners */}
                    <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-primary-500/40 rounded-tl-lg" />
                    <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-primary-500/40 rounded-tr-lg" />
                    <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-primary-500/40 rounded-bl-lg" />
                    <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-primary-500/40 rounded-br-lg" />

                    <div className="text-center">
                      {/* Logo */}
                      <div className="flex items-center justify-center gap-2 mb-6">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-violet flex items-center justify-center">
                          <FaRocket className="text-white text-sm" />
                        </div>
                        <span className="text-lg font-bold text-white">PathFinder<span className="gradient-text">AI</span></span>
                      </div>

                      <p className="text-dark-400 text-sm tracking-widest uppercase mb-4">Certificate of Completion</p>

                      <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                        {user?.name}
                      </h2>

                      <p className="text-dark-400 mb-6">has successfully completed</p>

                      <h3 className="text-xl md:text-2xl font-bold gradient-text mb-6">
                        {course?.title || 'Course'}
                      </h3>

                      <div className="flex items-center justify-center gap-1 mb-6">
                        {[...Array(5)].map((_, j) => (
                          <HiStar key={j} className="text-accent-amber text-lg" />
                        ))}
                      </div>

                      <div className="flex items-center justify-center gap-8 text-sm text-dark-400">
                        <div>
                          <p className="text-dark-500 text-xs mb-1">Date</p>
                          <p>{new Date(prog.updatedAt || prog.enrolledAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                        </div>
                        <div>
                          <p className="text-dark-500 text-xs mb-1">Certificate ID</p>
                          <p className="font-mono">{certId}</p>
                        </div>
                      </div>

                      <div className="mt-6 inline-flex items-center gap-2 text-emerald-400 text-sm">
                        <HiCheckCircle /> Verified
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
