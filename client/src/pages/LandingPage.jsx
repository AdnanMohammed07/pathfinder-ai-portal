import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiSparkles, HiAcademicCap, HiChartBar, HiLightningBolt, HiMap, HiShieldCheck, HiArrowRight, HiStar } from 'react-icons/hi';
import { FaRobot, FaRocket, FaTrophy, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' } })
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } }
};

const features = [
  { icon: <HiSparkles className="text-2xl" />, title: 'AI Career Analysis', desc: 'Get a comprehensive career readiness score powered by AI that analyzes your skills, education, and projects.', color: 'from-primary-500 to-accent-violet' },
  { icon: <HiChartBar className="text-2xl" />, title: 'Skill Gap Analysis', desc: 'Identify exactly which skills you need to develop and get a priority-ordered learning plan.', color: 'from-accent-cyan to-primary-500' },
  { icon: <HiMap className="text-2xl" />, title: 'Interactive Roadmap', desc: 'Follow a visual learning path with animated nodes that unlock as you progress through modules.', color: 'from-accent-violet to-accent-rose' },
  { icon: <FaRobot className="text-2xl" />, title: 'AI Mentor', desc: 'Chat with an AI mentor that knows your goals and progress — get personalized guidance anytime.', color: 'from-accent-amber to-accent-rose' },
  { icon: <FaTrophy className="text-2xl" />, title: 'Achievements', desc: 'Earn badges and track streaks. Gamification that keeps you motivated throughout your journey.', color: 'from-accent-emerald to-accent-cyan' },
  { icon: <HiShieldCheck className="text-2xl" />, title: 'Certificates', desc: 'Earn professional certificates with QR verification upon course completion.', color: 'from-accent-rose to-accent-amber' },
];

const steps = [
  { num: '01', title: 'Create Profile', desc: 'Tell us about your education, skills, and career goals' },
  { num: '02', title: 'AI Analysis', desc: 'Our AI analyzes your profile and generates insights' },
  { num: '03', title: 'Follow Roadmap', desc: 'Learn through curated, personalized course content' },
  { num: '04', title: 'Get Certified', desc: 'Complete courses and earn recognized certificates' },
];

const stats = [
  { value: '10K+', label: 'Students' },
  { value: '6', label: 'Career Paths' },
  { value: '94%', label: 'Satisfaction' },
  { value: '50+', label: 'Modules' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-dark-950 overflow-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-dark-700/30">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-violet flex items-center justify-center">
              <FaRocket className="text-white text-sm" />
            </div>
            <span className="text-xl font-bold text-white">PathFinder<span className="gradient-text">AI</span></span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/login" className="btn-ghost text-sm">Sign In</Link>
            <Link to="/register" className="btn-primary text-sm !py-2 !px-5">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center pt-16">
        {/* Background orbs */}
        <div className="glow-dot bg-primary-500 top-20 left-10 animate-float" />
        <div className="glow-dot bg-accent-violet top-40 right-20 animate-float-delay" />
        <div className="glow-dot bg-accent-cyan bottom-20 left-1/3 animate-float" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-8">
              <HiSparkles className="text-accent-amber" />
              <span className="text-sm text-dark-300">AI-Powered Career Guidance Platform</span>
            </motion.div>

            <motion.h1 variants={fadeUp} custom={1} className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Your Career Path,{' '}
              <span className="gradient-text">Intelligently</span>{' '}
              Mapped
            </motion.h1>

            <motion.p variants={fadeUp} custom={2} className="text-lg md:text-xl text-dark-400 max-w-2xl mx-auto mb-10">
              PathFinder AI analyzes your skills, identifies gaps, and creates a personalized
              learning roadmap to get you career-ready — powered by artificial intelligence.
            </motion.p>

            <motion.div variants={fadeUp} custom={3} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/register" className="btn-primary text-lg !px-8 !py-4 flex items-center gap-2">
                Start Your Journey <HiArrowRight />
              </Link>
              <Link to="/login" className="btn-secondary text-lg !px-8 !py-4">
                Sign In
              </Link>
            </motion.div>

            <motion.div variants={fadeUp} custom={4} className="mt-12 flex items-center justify-center gap-2">
              <div className="flex -space-x-2">
                {['🧑‍💻', '👩‍💻', '🧑‍🎓', '👨‍💻'].map((e, i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-dark-700 border-2 border-dark-900 flex items-center justify-center text-sm">
                    {e}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1 ml-2">
                {[...Array(5)].map((_, i) => <HiStar key={i} className="text-accent-amber text-sm" />)}
              </div>
              <span className="text-dark-400 text-sm ml-1">Loved by 10,000+ students</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-dark-800/50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">{s.value}</div>
                <div className="text-dark-400 text-sm">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="section-title">Everything You Need to <span className="gradient-text">Succeed</span></h2>
            <p className="section-subtitle mx-auto">A complete platform that guides you from where you are to where you want to be.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-hover group"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {f.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-dark-400 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-dark-900/30">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="section-title">How <span className="gradient-text">PathFinder AI</span> Works</h2>
            <p className="section-subtitle mx-auto">Four simple steps to transform your career trajectory.</p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative text-center"
              >
                <div className="text-6xl font-bold text-dark-800 mb-4">{s.num}</div>
                <h3 className="text-lg font-semibold text-white mb-2">{s.title}</h3>
                <p className="text-dark-400 text-sm">{s.desc}</p>
                {i < 3 && (
                  <div className="hidden md:block absolute top-8 -right-4 w-8 text-dark-600">
                    <HiArrowRight className="text-xl" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
            <div className="card p-12 md:p-16 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 via-transparent to-accent-violet/10" />
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Ready to Find Your Path?
                </h2>
                <p className="text-dark-400 text-lg mb-8 max-w-lg mx-auto">
                  Join thousands of students who've discovered their ideal career path with AI-powered guidance.
                </p>
                <Link to="/register" className="btn-primary text-lg !px-10 !py-4 inline-flex items-center gap-2">
                  Get Started Free <HiArrowRight />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-dark-800/50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-violet flex items-center justify-center">
                <FaRocket className="text-white text-sm" />
              </div>
              <span className="text-lg font-bold text-white">PathFinder<span className="gradient-text">AI</span></span>
            </div>
            <div className="flex items-center gap-4">
              <a href="#" className="text-dark-400 hover:text-white transition-colors"><FaGithub className="text-xl" /></a>
              <a href="#" className="text-dark-400 hover:text-white transition-colors"><FaLinkedin className="text-xl" /></a>
              <a href="#" className="text-dark-400 hover:text-white transition-colors"><FaTwitter className="text-xl" /></a>
            </div>
            <p className="text-dark-500 text-sm">© 2024 PathFinder AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
