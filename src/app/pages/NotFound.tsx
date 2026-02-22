import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { StarField } from '../components/StarField';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-[#0B0F1A] relative overflow-hidden flex items-center justify-center">
      {/* Background */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1693418777220-e94f65d4cd4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlJTIwY29zbWljJTIwc3RhcnMlMjB1bml2ZXJzZXxlbnwxfHx8fDE3NzE2ODU3NzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Space background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F1A] via-transparent to-[#0B0F1A]" />
      </div>
      
      <StarField />
      
      <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          {/* 404 Number */}
          <motion.h1
            animate={{
              textShadow: [
                '0 0 20px rgba(59, 130, 246, 0.5)',
                '0 0 40px rgba(139, 92, 246, 0.5)',
                '0 0 20px rgba(34, 211, 238, 0.5)',
                '0 0 20px rgba(59, 130, 246, 0.5)',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-9xl md:text-[12rem] font-bold bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#22D3EE] text-transparent bg-clip-text mb-6"
          >
            404
          </motion.h1>
          
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Lost in Space
          </h2>
          
          <p className="text-xl text-white/70 mb-8">
            The page you're looking for has drifted into the cosmic void.
            <br />
            Let's navigate you back to familiar territory.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="glow"
              size="lg"
              onClick={() => navigate('/')}
            >
              <Home className="w-5 h-5" />
              Back to Home
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate(-1)}
            >
              <ArrowLeft className="w-5 h-5" />
              Go Back
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
