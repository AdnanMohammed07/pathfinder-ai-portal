import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { profileAPI } from '../services/api';
import { HiAcademicCap, HiLightningBolt, HiHeart, HiCode, HiArrowRight, HiArrowLeft, HiCheck } from 'react-icons/hi';
import toast from 'react-hot-toast';

const SKILLS = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Python', 'Java', 'C++', 'C', 'MongoDB', 'SQL', 'Express.js', 'TypeScript', 'Git', 'Docker', 'AWS', 'Flutter', 'React Native', 'Angular', 'Vue.js', 'Django', 'Spring Boot', 'PHP', 'Ruby', 'Go', 'Rust', 'Kotlin', 'Swift', 'Figma', 'Photoshop'];
const INTERESTS = ['Web Development', 'Mobile Development', 'Data Science', 'Machine Learning', 'Cloud Computing', 'DevOps', 'Cybersecurity', 'UI/UX Design', 'Game Development', 'Blockchain', 'IoT', 'Artificial Intelligence'];
const GOALS = ['Full Stack Developer', 'Frontend Developer', 'Backend Developer', 'Data Scientist', 'Data Analyst', 'Mobile Developer', 'DevOps Engineer', 'Cloud Architect', 'UI/UX Designer', 'Machine Learning Engineer', 'Software Engineer', 'Product Manager'];

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? 200 : -200, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? -200 : 200, opacity: 0 })
};

export default function ProfileSetupPage() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [loading, setLoading] = useState(false);
  const { updateUser } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    education: '', degree: '', institution: '', year: '', gpa: '',
    skills: [], interests: [], careerGoal: '',
    projects: [{ title: '', description: '', techStack: [] }]
  });

  const steps = [
    { icon: <HiAcademicCap />, title: 'Education', subtitle: 'Tell us about your academic background' },
    { icon: <HiLightningBolt />, title: 'Skills', subtitle: 'Select your current technical skills' },
    { icon: <HiHeart />, title: 'Interests', subtitle: 'What areas excite you?' },
    { icon: <HiCode />, title: 'Projects', subtitle: 'Share a project you\'ve worked on' },
    { icon: <HiCheck />, title: 'Career Goal', subtitle: 'Where do you want to be?' },
  ];

  const toggleArr = (field, value) => {
    setForm(prev => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter(v => v !== value)
        : [...prev[field], value]
    }));
  };

  const next = () => { setDir(1); setStep(s => Math.min(s + 1, steps.length - 1)); };
  const prev = () => { setDir(-1); setStep(s => Math.max(s - 1, 0)); };

  const submit = async () => {
    setLoading(true);
    try {
      const { data } = await profileAPI.update({
        ...form,
        year: parseInt(form.year) || null,
        gpa: parseFloat(form.gpa) || null
      });
      updateUser(data.user);
      toast.success('Profile saved! Running AI analysis...');
      navigate('/analysis');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save profile');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-2xl">
        {/* Progress */}
        <div className="flex items-center gap-2 mb-10">
          {steps.map((s, i) => (
            <div key={i} className="flex items-center flex-1">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-all duration-300 ${
                i < step ? 'bg-primary-500 text-white' :
                i === step ? 'bg-primary-500/20 text-primary-400 border border-primary-500/50' :
                'bg-dark-800 text-dark-500'
              }`}>
                {i < step ? <HiCheck /> : s.icon}
              </div>
              {i < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 transition-all duration-500 ${i < step ? 'bg-primary-500' : 'bg-dark-700'}`} />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="card min-h-[400px] relative overflow-hidden">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={step}
              custom={dir}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-2xl font-bold text-white mb-1">{steps[step].title}</h2>
              <p className="text-dark-400 mb-8">{steps[step].subtitle}</p>

              {/* Step 0: Education */}
              {step === 0 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="input-label">Education Level</label>
                      <select value={form.education} onChange={e => setForm({ ...form, education: e.target.value })} className="input-field">
                        <option value="">Select</option>
                        <option value="High School">High School</option>
                        <option value="Diploma">Diploma</option>
                        <option value="Bachelors">Bachelor's</option>
                        <option value="Masters">Master's</option>
                        <option value="PhD">PhD</option>
                      </select>
                    </div>
                    <div>
                      <label className="input-label">Degree/Field</label>
                      <input type="text" value={form.degree} onChange={e => setForm({ ...form, degree: e.target.value })} placeholder="B.Tech CSE" className="input-field" />
                    </div>
                  </div>
                  <div>
                    <label className="input-label">Institution</label>
                    <input type="text" value={form.institution} onChange={e => setForm({ ...form, institution: e.target.value })} placeholder="Your university/college" className="input-field" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="input-label">Graduation Year</label>
                      <input type="number" value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} placeholder="2025" className="input-field" />
                    </div>
                    <div>
                      <label className="input-label">GPA (optional)</label>
                      <input type="text" value={form.gpa} onChange={e => setForm({ ...form, gpa: e.target.value })} placeholder="8.5" className="input-field" />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 1: Skills */}
              {step === 1 && (
                <div className="flex flex-wrap gap-2">
                  {SKILLS.map(skill => (
                    <button
                      key={skill}
                      onClick={() => toggleArr('skills', skill)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                        form.skills.includes(skill)
                          ? 'bg-primary-500/20 text-primary-300 border border-primary-500/50 shadow-lg shadow-primary-500/10'
                          : 'bg-dark-800 text-dark-300 border border-dark-700 hover:border-dark-500'
                      }`}
                    >
                      {form.skills.includes(skill) && '✓ '}{skill}
                    </button>
                  ))}
                  <p className="w-full text-dark-500 text-xs mt-2">{form.skills.length} skills selected</p>
                </div>
              )}

              {/* Step 2: Interests */}
              {step === 2 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {INTERESTS.map(interest => (
                    <button
                      key={interest}
                      onClick={() => toggleArr('interests', interest)}
                      className={`p-4 rounded-xl text-sm font-medium text-left transition-all duration-200 ${
                        form.interests.includes(interest)
                          ? 'bg-accent-violet/20 text-accent-violet border border-accent-violet/50'
                          : 'bg-dark-800 text-dark-300 border border-dark-700 hover:border-dark-500'
                      }`}
                    >
                      {interest}
                    </button>
                  ))}
                </div>
              )}

              {/* Step 3: Projects */}
              {step === 3 && (
                <div className="space-y-4">
                  <div>
                    <label className="input-label">Project Title</label>
                    <input type="text" value={form.projects[0].title} onChange={e => setForm({ ...form, projects: [{ ...form.projects[0], title: e.target.value }] })} placeholder="E-commerce Website" className="input-field" />
                  </div>
                  <div>
                    <label className="input-label">Description</label>
                    <textarea value={form.projects[0].description} onChange={e => setForm({ ...form, projects: [{ ...form.projects[0], description: e.target.value }] })} placeholder="Brief description of what you built..." className="input-field min-h-[100px] resize-none" />
                  </div>
                  <div>
                    <label className="input-label">Tech Stack Used</label>
                    <div className="flex flex-wrap gap-2">
                      {SKILLS.slice(0, 15).map(skill => (
                        <button
                          key={skill}
                          onClick={() => {
                            const ts = form.projects[0].techStack;
                            const updated = ts.includes(skill) ? ts.filter(s => s !== skill) : [...ts, skill];
                            setForm({ ...form, projects: [{ ...form.projects[0], techStack: updated }] });
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                            form.projects[0].techStack.includes(skill)
                              ? 'bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/50'
                              : 'bg-dark-800 text-dark-400 border border-dark-700 hover:border-dark-500'
                          }`}
                        >
                          {skill}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Career Goal */}
              {step === 4 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {GOALS.map(goal => (
                    <button
                      key={goal}
                      onClick={() => setForm({ ...form, careerGoal: goal })}
                      className={`p-4 rounded-xl text-sm font-medium text-left transition-all duration-200 ${
                        form.careerGoal === goal
                          ? 'bg-primary-500/20 text-primary-300 border border-primary-500/50 shadow-lg shadow-primary-500/10'
                          : 'bg-dark-800 text-dark-300 border border-dark-700 hover:border-dark-500'
                      }`}
                    >
                      {form.careerGoal === goal ? '✓ ' : ''}{goal}
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-10 pt-6 border-t border-dark-700/50">
            <button onClick={prev} disabled={step === 0} className="btn-ghost flex items-center gap-2 disabled:opacity-30">
              <HiArrowLeft /> Back
            </button>
            {step < steps.length - 1 ? (
              <button onClick={next} className="btn-primary flex items-center gap-2">
                Next <HiArrowRight />
              </button>
            ) : (
              <button onClick={submit} disabled={loading || !form.careerGoal} className="btn-primary flex items-center gap-2">
                {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <>Complete & Analyze <HiArrowRight /></>}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
