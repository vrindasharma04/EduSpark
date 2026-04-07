import { Link } from 'react-router-dom';
import { BookOpen, Gamepad2, MessageCircle, Sparkles, Trophy, Brain } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export function Dashboard() {
  const { user } = useAuth();
  const userName = user?.user_metadata?.name || 'Student';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <div className="flex items-center space-x-3 mb-4">
            <Sparkles className="w-8 h-8 text-yellow-500" />
            <h1 className="text-4xl font-bold text-gray-900">
              Welcome back, <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">{userName}</span>!
            </h1>
          </div>
          <p className="text-lg text-gray-600">Ready to continue your learning journey? Let's make today amazing!</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <DashboardCard
            to="/learn"
            icon={<BookOpen className="w-12 h-12" />}
            title="Learning Modules"
            description="Explore Math, Science, and General Knowledge lessons"
            color="from-blue-500 to-cyan-500"
            iconBg="bg-blue-100"
            iconColor="text-blue-600"
          />
          <DashboardCard
            to="/games"
            icon={<Gamepad2 className="w-12 h-12" />}
            title="Educational Games"
            description="Play fun games and test your knowledge"
            color="from-purple-500 to-pink-500"
            iconBg="bg-purple-100"
            iconColor="text-purple-600"
          />
          <DashboardCard
            to="/chatbot"
            icon={<MessageCircle className="w-12 h-12" />}
            title="Learning Chatbot"
            description="Ask questions and get instant help"
            color="from-green-500 to-emerald-500"
            iconBg="bg-green-100"
            iconColor="text-green-600"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 bg-yellow-100 rounded-xl">
                <Trophy className="w-6 h-6 text-yellow-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Your Progress</h2>
            </div>
            <div className="space-y-4">
              <ProgressItem label="Modules Completed" value={0} total={6} color="bg-blue-500" />
              <ProgressItem label="Games Played" value={0} total={10} color="bg-purple-500" />
              <ProgressItem label="Total Score" value={0} total={100} color="bg-green-500" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl shadow-lg p-8 text-white">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 bg-white/20 rounded-xl">
                <Brain className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold">Quick Tips</h2>
            </div>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <span className="text-yellow-300 mt-1">★</span>
                <span>Complete all modules to earn special badges!</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-yellow-300 mt-1">★</span>
                <span>Play games to reinforce your learning</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-yellow-300 mt-1">★</span>
                <span>Use the chatbot if you need help understanding</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-yellow-300 mt-1">★</span>
                <span>Learn about your rights to stay safe and informed</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

interface DashboardCardProps {
  to: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  iconBg: string;
  iconColor: string;
}

function DashboardCard({ to, icon, title, description, color, iconBg, iconColor }: DashboardCardProps) {
  return (
    <Link
      to={to}
      className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-5 transition-opacity`}></div>
      <div className="relative p-8">
        <div className={`inline-flex p-4 rounded-2xl ${iconBg} mb-6 group-hover:scale-110 transition-transform duration-300`}>
          <div className={iconColor}>{icon}</div>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <div className={`inline-flex items-center text-sm font-semibold bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
          Get Started →
        </div>
      </div>
    </Link>
  );
}

interface ProgressItemProps {
  label: string;
  value: number;
  total: number;
  color: string;
}

function ProgressItem({ label, value, total, color }: ProgressItemProps) {
  const percentage = (value / total) * 100;

  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span className="text-sm font-semibold text-gray-900">{value}/{total}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div
          className={`h-full ${color} rounded-full transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}
