import { Link } from 'react-router-dom';
import { BookOpen, Shield, Heart, Sparkles, Brain, Trophy, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export function LandingPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="pt-20">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 blur-3xl"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="text-center">
              <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg mb-6 animate-bounce">
                <Sparkles className="w-5 h-5 text-yellow-500" />
                <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Welcome to the Future of Learning
                </span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
                Learn Smart,
                <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Play Smart
                </span>
              </h1>

              <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
                An interactive learning platform designed for children to explore, learn, and grow while understanding their rights and potential.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                {user ? (
                  <Link
                    to="/dashboard"
                    className="group inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200"
                  >
                    <span>Go to Dashboard</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/signup"
                      className="group inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200"
                    >
                      <span>Get Started Free</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link
                      to="/login"
                      className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white text-gray-700 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 border-2 border-gray-200"
                    >
                      Sign In
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-white/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Why Choose EduSpark?
              </h2>
              <p className="text-lg text-gray-600">
                Empowering children through engaging education and awareness
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <FeatureCard
                icon={<Brain className="w-10 h-10 text-blue-600" />}
                title="Interactive Learning"
                description="Engaging modules covering Math, Science, and General Knowledge with fun quizzes and lessons."
                color="from-blue-500 to-cyan-500"
              />
              <FeatureCard
                icon={<Trophy className="w-10 h-10 text-purple-600" />}
                title="Educational Games"
                description="Learn while playing! Memory games, quizzes, and challenges that make education fun."
                color="from-purple-500 to-pink-500"
              />
              <FeatureCard
                icon={<Shield className="w-10 h-10 text-green-600" />}
                title="Child Rights Awareness"
                description="Understanding fundamental rights in a child-friendly way to promote safety and empowerment."
                color="from-green-500 to-emerald-500"
              />
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl shadow-2xl overflow-hidden">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="p-12">
                  <h2 className="text-4xl font-bold text-white mb-6">
                    Understanding Child Rights
                  </h2>
                  <div className="space-y-4">
                    <RightItem icon={<BookOpen />} text="Right to Education" />
                    <RightItem icon={<Shield />} text="Right to Protection" />
                    <RightItem icon={<Heart />} text="Right to Health Care" />
                    <RightItem icon={<Sparkles />} text="Right to Play and Rest" />
                  </div>
                  <p className="text-blue-100 mt-6">
                    Every child deserves to know their rights. EduSpark makes learning about child rights fun and accessible.
                  </p>
                </div>
                <div className="h-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-12 flex items-center justify-center">
                  <div className="grid grid-cols-2 gap-6">
                    <StatCard number="6" label="Learning Modules" />
                    <StatCard number="2" label="Fun Games" />
                    <StatCard number="100%" label="Free Access" />
                    <StatCard number="24/7" label="Available" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-white/50 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Ready to Start Learning?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Join EduSpark today and embark on an exciting educational journey!
            </p>
            {!user && (
              <Link
                to="/signup"
                className="inline-flex items-center space-x-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200"
              >
                <span>Create Free Account</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
}

function FeatureCard({ icon, title, description, color }: FeatureCardProps) {
  return (
    <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
      <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-5 transition-opacity`}></div>
      <div className="relative p-8">
        <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${color} bg-opacity-10 mb-4`}>
          {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
}

interface RightItemProps {
  icon: React.ReactNode;
  text: string;
}

function RightItem({ icon, text }: RightItemProps) {
  return (
    <div className="flex items-center space-x-3 text-white">
      <div className="flex-shrink-0 w-8 h-8">
        {icon}
      </div>
      <span className="text-lg font-medium">{text}</span>
    </div>
  );
}

interface StatCardProps {
  number: string;
  label: string;
}

function StatCard({ number, label }: StatCardProps) {
  return (
    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 text-center">
      <div className="text-3xl font-bold text-white mb-2">{number}</div>
      <div className="text-sm text-blue-100">{label}</div>
    </div>
  );
}
