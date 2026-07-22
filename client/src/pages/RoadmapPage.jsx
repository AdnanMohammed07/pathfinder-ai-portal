import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { courseAPI, progressAPI } from '../services/api';
import { HiCheck, HiLockClosed, HiPlay, HiClock, HiArrowRight } from 'react-icons/hi';
import { FaRocket } from 'react-icons/fa';
import toast from 'react-hot-toast';

export default function RoadmapPage() {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [completing, setCompleting] = useState(null);
  const { user, checkAuth } = useAuth();
  const [searchParams] = useSearchParams();

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      const [coursesRes, progressRes] = await Promise.all([
        courseAPI.getAll(),
        progressAPI.getAll()
      ]);
      const allCourses = coursesRes.data.courses;
      setCourses(allCourses);

      const courseId = searchParams.get('course');
      if (courseId) {
        const courseRes = await courseAPI.getOne(courseId);
        setSelectedCourse(courseRes.data.course);
        const prog = progressRes.data.progress.find(p => p.courseId?._id === courseId || p.courseId === courseId);
        setProgress(prog || null);
      } else if (progressRes.data.progress.length > 0) {
        const activeProgress = progressRes.data.progress.find(p => p.status === 'active') || progressRes.data.progress[0];
        const cId = activeProgress.courseId?._id || activeProgress.courseId;
        const courseRes = await courseAPI.getOne(cId);
        setSelectedCourse(courseRes.data.course);
        setProgress(activeProgress);
      } else if (allCourses.length > 0) {
        const courseRes = await courseAPI.getOne(allCourses[0]._id);
        setSelectedCourse(courseRes.data.course);
      }
    } catch (err) {
      console.error('Roadmap load error:', err);
    }
    setLoading(false);
  };

  const handleEnroll = async () => {
    if (!selectedCourse) return;
    setEnrolling(true);
    try {
      const { data } = await courseAPI.enroll(selectedCourse._id);
      setProgress(data.progress);
      await checkAuth();
      toast.success('Enrolled successfully! 🎉');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Enrollment failed');
    }
    setEnrolling(false);
  };

  const handleCompleteModule = async (moduleIndex) => {
    if (!progress || !selectedCourse) return;
    setCompleting(moduleIndex);
    try {
      const { data } = await progressAPI.completeModule(selectedCourse._id, moduleIndex, 30);
      setProgress(data.progress);
      if (data.newAchievements?.length > 0) {
        data.newAchievements.forEach(ach => {
          toast.success(`${ach.icon} Achievement Unlocked: ${ach.title}!`, { duration: 5000 });
        });
      } else {
        toast.success('Module completed! 🎉');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to complete module');
    }
    setCompleting(null);
  };

  const isModuleCompleted = (index) => progress?.completedModules?.some(m => m.moduleIndex === index);
  const currentModuleIndex = progress ? (progress.completedModules?.length || 0) : 0;

  const selectCourse = async (course) => {
    setLoading(true);
    try {
      const courseRes = await courseAPI.getOne(course._id);
      setSelectedCourse(courseRes.data.course);
      const progressRes = await progressAPI.getAll();
      const prog = progressRes.data.progress.find(p => (p.courseId?._id || p.courseId) === course._id);
      setProgress(prog || null);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="skeleton h-12 w-64 rounded-xl mb-8" />
        <div className="space-y-6">
          {[...Array(5)].map((_, i) => <div key={i} className="skeleton h-24 rounded-2xl" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-white mb-2">Learning Roadmap</h1>
        <p className="text-dark-400 mb-8">Follow the path, unlock modules, and grow your skills</p>
      </motion.div>

      {/* Course Selector */}
      <div className="flex gap-3 overflow-x-auto pb-4 mb-8 scrollbar-hide">
        {courses.map((course) => (
          <button
            key={course._id}
            onClick={() => selectCourse(course)}
            className={`flex-shrink-0 px-4 py-3 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
              selectedCourse?._id === course._id
                ? 'bg-primary-500/20 text-primary-300 border border-primary-500/50'
                : 'bg-dark-800 text-dark-400 border border-dark-700 hover:border-dark-500'
            }`}
          >
            {course.icon} {course.title}
          </button>
        ))}
      </div>

      {selectedCourse && (
        <>
          {/* Course Info */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card mb-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl">{selectedCourse.icon}</span>
                  <h2 className="text-xl font-bold text-white">{selectedCourse.title}</h2>
                </div>
                <p className="text-dark-400 text-sm mb-3">{selectedCourse.description}</p>
                <div className="flex flex-wrap gap-2">
                  <span className="badge-primary">{selectedCourse.difficulty}</span>
                  <span className="badge-primary">{selectedCourse.duration}</span>
                  <span className="badge-primary">{selectedCourse.modules?.length || 0} modules</span>
                  {selectedCourse.salaryRange && <span className="badge-success">💰 {selectedCourse.salaryRange}</span>}
                </div>
              </div>
              {!progress ? (
                <button onClick={handleEnroll} disabled={enrolling} className="btn-primary flex items-center gap-2 flex-shrink-0">
                  {enrolling ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><FaRocket /> Enroll Now</>}
                </button>
              ) : (
                <div className="text-right flex-shrink-0">
                  <div className="text-2xl font-bold gradient-text">{progress.overallProgress}%</div>
                  <div className="text-dark-400 text-sm">Complete</div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Roadmap Nodes */}
          <div className="relative">
            {/* Connecting line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-dark-700" />

            <div className="space-y-4">
              {(selectedCourse.modules || []).map((module, index) => {
                const completed = isModuleCompleted(index);
                const isCurrent = progress && index === currentModuleIndex;
                const locked = progress ? index > currentModuleIndex : index > 0;
                const isLast = index === (selectedCourse.modules?.length || 0) - 1;

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="relative pl-20"
                  >
                    {/* Node */}
                    <div className={`absolute left-4 w-9 h-9 rounded-xl flex items-center justify-center z-10 transition-all duration-500 ${
                      completed ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30' :
                      isCurrent ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30 animate-pulse-ring' :
                      'bg-dark-800 text-dark-500 border border-dark-600'
                    }`}>
                      {completed ? <HiCheck className="text-lg" /> :
                       locked ? <HiLockClosed className="text-sm" /> :
                       <span className="text-sm font-bold">{index + 1}</span>}
                    </div>

                    {/* Card */}
                    <div className={`card transition-all duration-300 ${
                      completed ? 'border-emerald-500/20 bg-emerald-500/5' :
                      isCurrent ? 'border-primary-500/30 bg-primary-500/5 shadow-lg shadow-primary-500/10' :
                      locked ? 'opacity-50' : ''
                    }`}>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className={`font-semibold ${completed ? 'text-emerald-300' : isCurrent ? 'text-white' : 'text-dark-300'}`}>
                              {module.title}
                            </h3>
                            {completed && <span className="badge-success text-[10px]">Completed</span>}
                            {isCurrent && <span className="badge-primary text-[10px]">Current</span>}
                          </div>
                          <p className="text-dark-400 text-sm mb-3">{module.description}</p>
                          {module.topics && (
                            <div className="flex flex-wrap gap-1.5">
                              {module.topics.map((t, j) => (
                                <span key={j} className="text-[10px] px-2 py-0.5 bg-dark-700/50 rounded-md text-dark-400">{t}</span>
                              ))}
                            </div>
                          )}
                        </div>
                        <div className="flex flex-col items-end gap-2 flex-shrink-0">
                          <span className="text-dark-500 text-xs flex items-center gap-1">
                            <HiClock /> {module.duration}
                          </span>
                          {isCurrent && progress && (
                            <button
                              onClick={() => handleCompleteModule(index)}
                              disabled={completing === index}
                              className="btn-primary !py-2 !px-4 text-xs flex items-center gap-1"
                            >
                              {completing === index ? (
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              ) : (
                                <>Complete <HiCheck /></>
                              )}
                            </button>
                          )}
                          {!progress && index === 0 && (
                            <button onClick={handleEnroll} className="btn-primary !py-2 !px-4 text-xs flex items-center gap-1">
                              <HiPlay /> Start
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
