import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { GlassCard } from '../components/GlassCard';
import { FeatureCard } from '../components/FeatureCard';
import { StarField } from '../components/StarField';
import { DarkModeToggle } from '../components/DarkModeToggle';
import { FloatingPlanets } from '../components/FloatingPlanets';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { FileText, CheckCircle, Upload, Sparkles, ArrowRight, Shield, Zap, Users } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-[#0B0F1A] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1576180525792-82cdc0e2b29e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdXJwbGUlMjBnYWxheHklMjBuZWJ1bGElMjBzcGFjZXxlbnwxfHx8fDE3NzE3NTEwMTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Galaxy background"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F1A] via-transparent to-[#0B0F1A]" />
      </div>
      
      <StarField />
      <FloatingPlanets />
      
      {/* Navigation */}
      <nav className="relative z-10 px-6 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.5)]">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">DMless</span>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4"
          >
            <DarkModeToggle />
            <Button variant="ghost" onClick={() => navigate('/login')}>
              Sign In
            </Button>
            <Button variant="primary" onClick={() => navigate('/login')}>
              Get Started
            </Button>
          </motion.div>
        </div>
      </nav>
      
      {/* Hero Section */}
      <section className="relative z-10 px-6 pt-20 pb-32">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-block mb-6"
            >
              <div className="px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-white/80 text-sm">
                🚀 Welcome to the future of recruitment
              </div>
            </motion.div>
            
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6">
              Hire Beyond
              <br />
              <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#22D3EE] text-transparent bg-clip-text">
                the DM
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/70 mb-12 max-w-3xl mx-auto">
              Smart Screening for LinkedIn & Instagram Recruiters
              <br />
              Filter candidates before they reach your inbox
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="glow" size="lg" onClick={() => navigate('/create-link')}>
                Create Hiring Link
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button variant="secondary" size="lg">
                Watch Demo
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Feature Cards */}
      <section className="relative z-10 px-6 pb-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={FileText}
              title="5 MCQs"
              description="Custom screening questions to filter candidates instantly"
              gradient="from-[#3B82F6] to-[#8B5CF6]"
              delay={0.2}
            />
            <FeatureCard
              icon={CheckCircle}
              title="Knockout Logic"
              description="Automatic rejection for unqualified candidates"
              gradient="from-[#8B5CF6] to-[#22D3EE]"
              delay={0.3}
            />
            <FeatureCard
              icon={Upload}
              title="Resume Upload"
              description="Collect resumes only from qualified candidates"
              gradient="from-[#22D3EE] to-[#3B82F6]"
              delay={0.4}
            />
          </div>
        </div>
      </section>
      
      {/* Benefits Section */}
      <section className="relative z-10 px-6 pb-32">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Why Choose DMless?
            </h2>
            <p className="text-xl text-white/70">
              Revolutionize your hiring process with cosmic intelligence
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Smart Filtering',
                description: 'Automatically screen candidates before they reach your DMs',
                gradient: 'from-[#3B82F6] to-[#8B5CF6]',
              },
              {
                icon: Zap,
                title: 'Lightning Fast',
                description: 'Set up your hiring link in under 2 minutes',
                gradient: 'from-[#8B5CF6] to-[#22D3EE]',
              },
              {
                icon: Users,
                title: 'Better Candidates',
                description: 'Only talk to pre-qualified, interested applicants',
                gradient: 'from-[#22D3EE] to-[#3B82F6]',
              },
            ].map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center mb-4`}>
                    <benefit.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{benefit.title}</h3>
                  <p className="text-white/70">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="relative z-10 px-6 pb-32">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <GlassCard className="text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-[#3B82F6]/20 via-[#8B5CF6]/20 to-[#22D3EE]/20 blur-3xl" />
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Ready to Transform Your Hiring?
                </h2>
                <p className="text-xl text-white/70 mb-8">
                  Join hundreds of recruiters using DMless to find better candidates faster
                </p>
                <Button variant="glow" size="lg" onClick={() => navigate('/login')}>
                  Start Free Trial
                  <Sparkles className="w-5 h-5" />
                </Button>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 px-6 py-8">
        <div className="max-w-7xl mx-auto text-center text-white/60">
          <p>© 2026 DMless. All rights reserved. Made with 💫 in the cosmos.</p>
        </div>
      </footer>
    </div>
  );
}
