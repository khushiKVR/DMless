import { useState } from 'react';
import { motion } from 'motion/react';
import { GlassCard } from '../components/GlassCard';
import { Button } from '../components/Button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { StarField } from '../components/StarField';
import { Upload, CheckCircle, XCircle, Sparkles, Briefcase, MapPin, DollarSign } from 'lucide-react';

const jobData = {
  title: 'Senior Frontend Developer',
  company: 'TechCorp',
  location: 'Remote',
  salary: '$120k - $180k',
  description: 'We are looking for an experienced Frontend Developer to join our team and help build the next generation of web applications.',
};

const questions = [
  {
    id: 1,
    question: 'How many years of React experience do you have?',
    options: ['Less than 1 year', '1-2 years', '3-4 years', '5+ years'],
  },
  {
    id: 2,
    question: 'Are you comfortable with TypeScript?',
    options: ['Expert', 'Intermediate', 'Beginner', 'No experience'],
  },
  {
    id: 3,
    question: 'Which state management libraries have you used?',
    options: ['Redux', 'MobX', 'Zustand', 'Context API only'],
  },
  {
    id: 4,
    question: 'Can you work in PST timezone?',
    options: ['Yes, perfectly', 'With some overlap', 'Limited availability', 'No'],
  },
  {
    id: 5,
    question: 'What is your expected salary range?',
    options: ['$120k-$150k', '$150k-$180k', '$180k+', 'Negotiable'],
  },
];

type ApplicationStatus = 'applying' | 'shortlisted' | 'rejected';

export default function CandidateApplication() {
  const [answers, setAnswers] = useState<{ [key: number]: number }>({});
  const [status, setStatus] = useState<ApplicationStatus>('applying');
  const [resume, setResume] = useState<File | null>(null);
  
  const handleSubmit = () => {
    // Simulate screening logic
    const passedQuestions = Object.keys(answers).length === questions.length;
    const passed = Math.random() > 0.5; // Random for demo
    
    if (passedQuestions && passed) {
      setStatus('shortlisted');
    } else {
      setStatus('rejected');
    }
  };
  
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setResume(e.target.files[0]);
    }
  };
  
  return (
    <div className="min-h-screen bg-[#0B0F1A] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1615392030676-6c532fe0c302?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdXJwbGUlMjBibHVlJTIwbmVidWxhJTIwc3RhcnN8ZW58MXx8fHwxNzcxNzUxMDE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Space background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F1A] via-transparent to-[#0B0F1A]" />
      </div>
      
      <StarField />
      
      <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
        <div className="max-w-3xl w-full">
          {status === 'applying' && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Header */}
              <div className="text-center mb-8">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center mb-4 shadow-[0_0_40px_rgba(59,130,246,0.6)]">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-4xl font-bold text-white mb-2">DMless</h1>
                <p className="text-white/70">Quick Screening Process</p>
              </div>
              
              {/* Job Details */}
              <GlassCard glow>
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center">
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-white mb-2">{jobData.title}</h2>
                    <div className="flex flex-wrap gap-4 text-white/70">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {jobData.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4" />
                        {jobData.salary}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-white/70">{jobData.description}</p>
              </GlassCard>
              
              {/* Questions */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white">Screening Questions</h3>
                {questions.map((q, index) => (
                  <motion.div
                    key={q.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <GlassCard>
                      <p className="text-white font-medium mb-4">
                        {index + 1}. {q.question}
                      </p>
                      <div className="space-y-2">
                        {q.options.map((option, optionIndex) => (
                          <motion.label
                            key={optionIndex}
                            whileHover={{ scale: 1.02 }}
                            className={`
                              flex items-center gap-3 p-4 rounded-xl cursor-pointer transition-all
                              ${answers[q.id] === optionIndex
                                ? 'bg-gradient-to-r from-[#3B82F6]/20 to-[#8B5CF6]/20 border border-[#3B82F6]/40 shadow-[0_0_20px_rgba(59,130,246,0.3)]'
                                : 'bg-white/5 border border-white/10 hover:bg-white/10'
                              }
                            `}
                          >
                            <input
                              type="radio"
                              name={`question-${q.id}`}
                              checked={answers[q.id] === optionIndex}
                              onChange={() => setAnswers({ ...answers, [q.id]: optionIndex })}
                              className="w-5 h-5 accent-[#3B82F6]"
                            />
                            <span className="text-white">{option}</span>
                          </motion.label>
                        ))}
                      </div>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>
              
              {/* Submit Button */}
              <Button
                variant="glow"
                className="w-full"
                onClick={handleSubmit}
                disabled={Object.keys(answers).length !== questions.length}
              >
                Submit Application
              </Button>
            </motion.div>
          )}
          
          {status === 'shortlisted' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <GlassCard className="text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 via-[#22D3EE]/20 to-[#3B82F6]/20 blur-3xl" />
                <div className="relative z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring' }}
                    className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-green-400 to-[#22D3EE] flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(34,211,238,0.6)]"
                  >
                    <CheckCircle className="w-10 h-10 text-white" />
                  </motion.div>
                  
                  <h2 className="text-3xl font-bold text-white mb-4">
                    Congratulations! 🎉
                  </h2>
                  <p className="text-xl text-white/80 mb-8">
                    You've been shortlisted! Please upload your resume to complete your application.
                  </p>
                  
                  {/* Resume Upload */}
                  <div className="max-w-md mx-auto">
                    <label className="block">
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                      <div className="p-8 rounded-2xl border-2 border-dashed border-[#3B82F6]/40 bg-[#3B82F6]/5 hover:bg-[#3B82F6]/10 cursor-pointer transition-all">
                        <Upload className="w-12 h-12 mx-auto text-[#3B82F6] mb-4" />
                        <p className="text-white font-medium mb-2">
                          {resume ? resume.name : 'Click to upload resume'}
                        </p>
                        <p className="text-white/60 text-sm">PDF, DOC, DOCX (Max 10MB)</p>
                      </div>
                    </label>
                    
                    {resume && (
                      <Button variant="glow" className="w-full mt-6">
                        Submit Resume
                      </Button>
                    )}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          )}
          
          {status === 'rejected' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <GlassCard className="text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 via-red-600/10 to-red-500/10 blur-3xl" />
                <div className="relative z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring' }}
                    className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-red-400/20 to-red-600/20 border border-red-500/30 flex items-center justify-center mb-6"
                  >
                    <XCircle className="w-10 h-10 text-red-400" />
                  </motion.div>
                  
                  <h2 className="text-3xl font-bold text-white mb-4">
                    Thank You for Applying
                  </h2>
                  <p className="text-xl text-white/80 mb-6">
                    Unfortunately, your profile doesn't match our current requirements.
                  </p>
                  <p className="text-white/60">
                    We appreciate your interest and encourage you to apply for other positions that match your skills.
                  </p>
                </div>
              </GlassCard>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
