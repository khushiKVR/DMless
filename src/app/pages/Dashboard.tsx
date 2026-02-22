import { motion } from 'motion/react';
import { Sidebar } from '../components/Sidebar';
import { Navbar } from '../components/Navbar';
import { StatsCard } from '../components/StatsCard';
import { GlassCard } from '../components/GlassCard';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { Tooltip } from '../components/Tooltip';
import { Users, UserX, UserCheck, Download, Eye, Trash2 } from 'lucide-react';

const candidates = [
  {
    id: 1,
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    score: '5/5',
    status: 'Shortlisted',
    date: '2026-02-20',
    resume: true,
  },
  {
    id: 2,
    name: 'Michael Chen',
    email: 'michael.c@email.com',
    score: '5/5',
    status: 'Shortlisted',
    date: '2026-02-19',
    resume: true,
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    email: 'emily.r@email.com',
    score: '4/5',
    status: 'Shortlisted',
    date: '2026-02-18',
    resume: true,
  },
  {
    id: 4,
    name: 'James Wilson',
    email: 'james.w@email.com',
    score: '5/5',
    status: 'Shortlisted',
    date: '2026-02-17',
    resume: true,
  },
  {
    id: 5,
    name: 'Priya Patel',
    email: 'priya.p@email.com',
    score: '4/5',
    status: 'Shortlisted',
    date: '2026-02-16',
    resume: true,
  },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#0B0F1A] flex flex-col lg:flex-row">
      <Sidebar />
      
      <div className="flex-1 flex flex-col min-h-screen">
        <Navbar title="Dashboard" />
        
        <main className="p-4 md:p-6 space-y-6 flex-1">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatsCard
              title="Total Candidates"
              value="143"
              icon={Users}
              gradient="bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6]"
              delay={0}
            />
            <StatsCard
              title="Knocked Out"
              value="138"
              icon={UserX}
              gradient="bg-gradient-to-br from-[#8B5CF6] to-[#22D3EE]"
              delay={0.1}
            />
            <StatsCard
              title="Shortlisted"
              value="5"
              icon={UserCheck}
              gradient="bg-gradient-to-br from-[#22D3EE] to-[#3B82F6]"
              delay={0.2}
            />
          </div>
          
          {/* Candidates Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <GlassCard>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-1">Shortlisted Candidates</h2>
                  <p className="text-white/60">Review and download resumes</p>
                </div>
                <Button variant="primary">
                  <Download className="w-4 h-4" />
                  Export All
                </Button>
              </div>
              
              {/* Table */}
              <div className="overflow-x-auto -mx-6 px-6">
                <div className="inline-block min-w-full align-middle">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left py-4 px-4 text-white/80 font-medium text-sm md:text-base">Candidate</th>
                        <th className="text-left py-4 px-4 text-white/80 font-medium hidden md:table-cell text-sm md:text-base">Email</th>
                        <th className="text-left py-4 px-4 text-white/80 font-medium text-sm md:text-base">Score</th>
                        <th className="text-left py-4 px-4 text-white/80 font-medium hidden sm:table-cell text-sm md:text-base">Status</th>
                        <th className="text-left py-4 px-4 text-white/80 font-medium hidden lg:table-cell text-sm md:text-base">Date</th>
                        <th className="text-left py-4 px-4 text-white/80 font-medium text-sm md:text-base">Actions</th>
                      </tr>
                    </thead>
                  <tbody>
                    {candidates.map((candidate, index) => (
                      <motion.tr
                        key={candidate.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + index * 0.05 }}
                        className="border-b border-white/5 hover:bg-white/5 transition-colors"
                      >
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#8B5CF6] flex items-center justify-center text-white font-semibold text-xs md:text-base flex-shrink-0">
                              {candidate.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div className="min-w-0">
                              <span className="text-white font-medium block truncate text-sm md:text-base">{candidate.name}</span>
                              <span className="text-white/60 text-xs md:hidden block truncate">{candidate.email}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-white/70 hidden md:table-cell text-sm">{candidate.email}</td>
                        <td className="py-4 px-4">
                          <Badge variant="info">{candidate.score}</Badge>
                        </td>
                        <td className="py-4 px-4 hidden sm:table-cell">
                          <Badge variant="success">{candidate.status}</Badge>
                        </td>
                        <td className="py-4 px-4 text-white/70 hidden lg:table-cell text-sm">{candidate.date}</td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <Tooltip content="Download Resume">
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                className="p-2 rounded-lg bg-[#3B82F6]/20 hover:bg-[#3B82F6]/30 text-[#3B82F6] transition-all shadow-[0_0_15px_rgba(59,130,246,0.3)]"
                              >
                                <Download className="w-4 h-4" />
                              </motion.button>
                            </Tooltip>
                            <Tooltip content="View Details">
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-all"
                              >
                                <Eye className="w-4 h-4" />
                              </motion.button>
                            </Tooltip>
                            <Tooltip content="Delete">
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 transition-all"
                              >
                                <Trash2 className="w-4 h-4" />
                              </motion.button>
                            </Tooltip>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
