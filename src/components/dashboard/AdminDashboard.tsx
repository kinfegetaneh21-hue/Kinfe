import React from 'react';
import { motion } from 'motion/react';
import { 
  Users, Video, FileText, BarChart3, 
  Plus, Settings, Bell, Search, 
  MoreVertical, CheckCircle, Clock
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-dark">Admin Management</h2>
          <p className="text-gray-500">Manage your academy, students, and content.</p>
        </div>
        <button className="bg-primary text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">
          <Plus size={20} /> Upload New Course
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Students', value: '5,240', change: '+12%', icon: <Users className="text-blue-500" /> },
          { label: 'Active Courses', value: '48', change: '+2', icon: <Video className="text-purple-500" /> },
          { label: 'Notes Uploaded', value: '1,205', change: '+85', icon: <FileText className="text-orange-500" /> },
          { label: 'Revenue (ETB)', value: '124.5k', change: '+18%', icon: <BarChart3 className="text-accent" /> }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 card-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-surface rounded-2xl">{stat.icon}</div>
              <span className="text-accent text-xs font-bold bg-accent/10 px-2 py-1 rounded-lg">{stat.change}</span>
            </div>
            <div className="text-2xl font-bold text-dark">{stat.value}</div>
            <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-gray-100 card-shadow overflow-hidden">
          <div className="p-8 border-b border-gray-50 flex justify-between items-center">
            <h3 className="text-xl font-bold">Recent Student Activity</h3>
            <button className="text-primary font-bold text-sm">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-surface/50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                <tr>
                  <th className="px-8 py-4">Student</th>
                  <th className="px-8 py-4">Course</th>
                  <th className="px-8 py-4">Status</th>
                  <th className="px-8 py-4">Date</th>
                  <th className="px-8 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {[
                  { name: 'Abebe Bikila', course: 'Calculus I', status: 'Completed', date: '2 mins ago' },
                  { name: 'Sara Tadesse', course: 'Physics II', status: 'Enrolled', date: '15 mins ago' },
                  { name: 'Michael Belay', course: 'Circuit Analysis', status: 'Quiz Taken', date: '1 hour ago' },
                  { name: 'Hanna Kebede', course: 'Engineering Drawing', status: 'Completed', date: '3 hours ago' }
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-surface/30 transition-colors">
                    <td className="px-8 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                          {row.name[0]}
                        </div>
                        <span className="font-bold text-sm text-dark">{row.name}</span>
                      </div>
                    </td>
                    <td className="px-8 py-4 text-sm text-gray-600">{row.course}</td>
                    <td className="px-8 py-4">
                      <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${
                        row.status === 'Completed' ? 'bg-accent/10 text-accent' : 'bg-blue-100 text-blue-600'
                      }`}>{row.status}</span>
                    </td>
                    <td className="px-8 py-4 text-xs text-gray-400">{row.date}</td>
                    <td className="px-8 py-4 text-right">
                      <button className="text-gray-400 hover:text-dark"><MoreVertical size={18} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions / Notifications */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 card-shadow">
            <h3 className="text-xl font-bold mb-6">Quick Management</h3>
            <div className="space-y-4">
              <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-surface hover:bg-gray-100 transition-all group">
                <div className="flex items-center gap-3">
                  <Video className="text-primary" size={20} />
                  <span className="font-bold text-sm">Upload Video</span>
                </div>
                <Plus size={18} className="text-gray-400 group-hover:text-primary" />
              </button>
              <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-surface hover:bg-gray-100 transition-all group">
                <div className="flex items-center gap-3">
                  <FileText className="text-secondary" size={20} />
                  <span className="font-bold text-sm">Upload PDF Notes</span>
                </div>
                <Plus size={18} className="text-gray-400 group-hover:text-primary" />
              </button>
              <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-surface hover:bg-gray-100 transition-all group">
                <div className="flex items-center gap-3">
                  <Bell className="text-orange-500" size={20} />
                  <span className="font-bold text-sm">Send Announcement</span>
                </div>
                <Plus size={18} className="text-gray-400 group-hover:text-primary" />
              </button>
            </div>
          </div>

          <div className="bg-primary p-8 rounded-[2.5rem] text-white relative overflow-hidden">
            <h3 className="text-xl font-bold mb-2">Academy Health</h3>
            <p className="text-white/70 text-sm mb-6">Your platform performance is optimal today.</p>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="text-2xl font-bold">98.4%</div>
                <div className="text-[10px] uppercase tracking-wider text-white/50">Uptime</div>
              </div>
              <div className="flex-1">
                <div className="text-2xl font-bold">0.2s</div>
                <div className="text-[10px] uppercase tracking-wider text-white/50">Latency</div>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
