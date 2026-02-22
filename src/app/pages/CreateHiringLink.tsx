import { useState } from 'react';
import { motion } from 'motion/react';
import { Sidebar } from '../components/Sidebar';
import { Navbar } from '../components/Navbar';
import { GlassCard } from '../components/GlassCard';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Textarea } from '../components/Textarea';
import { Plus, Trash2, Copy, Check } from 'lucide-react';

interface MCQ {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export default function CreateHiringLink() {
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [copied, setCopied] = useState(false);
  const [mcqs, setMcqs] = useState<MCQ[]>([
    {
      id: '1',
      question: '',
      options: ['', '', '', ''],
      correctAnswer: 0,
    },
  ]);
  
  const addMCQ = () => {
    if (mcqs.length < 5) {
      setMcqs([
        ...mcqs,
        {
          id: Date.now().toString(),
          question: '',
          options: ['', '', '', ''],
          correctAnswer: 0,
        },
      ]);
    }
  };
  
  const removeMCQ = (id: string) => {
    if (mcqs.length > 1) {
      setMcqs(mcqs.filter(mcq => mcq.id !== id));
    }
  };
  
  const updateMCQ = (id: string, field: keyof MCQ, value: any) => {
    setMcqs(mcqs.map(mcq => mcq.id === id ? { ...mcq, [field]: value } : mcq));
  };
  
  const updateOption = (mcqId: string, optionIndex: number, value: string) => {
    setMcqs(mcqs.map(mcq => {
      if (mcq.id === mcqId) {
        const newOptions = [...mcq.options];
        newOptions[optionIndex] = value;
        return { ...mcq, options: newOptions };
      }
      return mcq;
    }));
  };
  
  const handlePublish = () => {
    // Generate link logic here
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  return (
    <div className="min-h-screen bg-[#0B0F1A] flex flex-col lg:flex-row">
      <Sidebar />
      
      <div className="flex-1 flex flex-col min-h-screen">
        <Navbar title="Create Hiring Link" />
        
        <main className="p-4 md:p-6 max-w-5xl mx-auto space-y-6 w-full">
          {/* Job Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <GlassCard>
              <h2 className="text-xl font-bold text-white mb-4">Job Details</h2>
              <div className="space-y-4">
                <Input
                  label="Job Title"
                  placeholder="e.g. Senior Frontend Developer"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                />
                <Textarea
                  label="Job Description"
                  placeholder="Describe the role, responsibilities, and requirements..."
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  rows={4}
                />
              </div>
            </GlassCard>
          </motion.div>
          
          {/* MCQs */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-white">Screening Questions</h2>
              {mcqs.length < 5 && (
                <Button variant="secondary" onClick={addMCQ}>
                  <Plus className="w-4 h-4" />
                  Add Question
                </Button>
              )}
            </div>
            
            {mcqs.map((mcq, index) => (
              <motion.div
                key={mcq.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard glow>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-white">Question {index + 1}</h3>
                    {mcqs.length > 1 && (
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => removeMCQ(mcq.id)}
                        className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </motion.button>
                    )}
                  </div>
                  
                  <div className="space-y-4">
                    <Input
                      label="Question"
                      placeholder="Enter your question"
                      value={mcq.question}
                      onChange={(e) => updateMCQ(mcq.id, 'question', e.target.value)}
                    />
                    
                    <div>
                      <label className="block text-sm font-medium text-white/80 mb-3">
                        Options (Select the correct answer)
                      </label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {mcq.options.map((option, optionIndex) => (
                          <div key={optionIndex} className="flex items-center gap-3">
                            <input
                              type="radio"
                              name={`correct-${mcq.id}`}
                              checked={mcq.correctAnswer === optionIndex}
                              onChange={() => updateMCQ(mcq.id, 'correctAnswer', optionIndex)}
                              className="w-5 h-5 accent-[#3B82F6]"
                            />
                            <input
                              type="text"
                              placeholder={`Option ${String.fromCharCode(65 + optionIndex)}`}
                              value={option}
                              onChange={(e) => updateOption(mcq.id, optionIndex, e.target.value)}
                              className="flex-1 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#3B82F6] transition-all"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
          
          {/* Publish Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <GlassCard className="relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-[#3B82F6]/20 via-[#8B5CF6]/20 to-[#22D3EE]/20 blur-3xl" />
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Ready to Publish?</h3>
                    <p className="text-white/70">
                      Generate your unique hiring link and start screening candidates
                    </p>
                  </div>
                  <Button variant="glow" onClick={handlePublish}>
                    {copied ? (
                      <>
                        <Check className="w-5 h-5" />
                        Link Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-5 h-5" />
                        Publish & Copy Link
                      </>
                    )}
                  </Button>
                </div>
                
                {copied && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-4 rounded-xl bg-white/5 border border-white/10"
                  >
                    <p className="text-sm text-white/60 mb-2">Your hiring link:</p>
                    <p className="text-white font-mono text-sm break-all">
                      https://dmless.app/apply/senior-frontend-dev-abc123
                    </p>
                  </motion.div>
                )}
              </div>
            </GlassCard>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
