import { useState, useEffect } from 'react';
import { BookOpen, CheckCircle, XCircle, ArrowRight, Award } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import type { Database } from '../lib/database.types';


type LearningModule = Database['public']['Tables']['learning_modules']['Row'];

export function LearnPage() {
  const [modules, setModules] = useState<LearningModule[]>([]);
  const [selectedModule, setSelectedModule] = useState<LearningModule | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchModules();
  }, []);

  const fetchModules = async () => {
    const { data, error } = await supabase
      .from('learning_modules')
      .select('*')
      .order('category', { ascending: true });

    if (!error && data) {
      setModules(data);
    }
    setLoading(false);
  };

  const handleModuleSelect = (module: LearningModule) => {
    setSelectedModule(module);
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setQuizCompleted(false);
    setSelectedAnswer(null);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResult) return;
    setSelectedAnswer(answerIndex);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null || !selectedModule) return;

    const correct = selectedModule.content.questions[currentQuestion].correct;
    const isCorrect = selectedAnswer === correct;

    if (isCorrect) {
      setScore(score + 1);
    }

    setShowResult(true);
  };

  const handleNextQuestion = async () => {
    if (!selectedModule) return;

    if (currentQuestion < selectedModule.content.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizCompleted(true);
      await saveProgress();
    }
  };

  const saveProgress = async () => {
    if (!user || !selectedModule) return;

    const finalScore = Math.round((score / selectedModule.content.questions.length) * 100);

    await supabase.from('user_progress').upsert({
      user_id: user.id,
      module_id: selectedModule.id,
      completed: true,
      score: finalScore,
      completed_at: new Date().toISOString(),
    });
  };

  const getCategoryColor = (category: string) => {
  switch (category) {
    case 'Math':
      return 'from-blue-500 to-cyan-500';
    case 'Science':
      return 'from-purple-500 to-pink-500';
    case 'General Knowledge':
      return 'from-green-500 to-emerald-500';
    case 'Child Rights':   
      return 'from-orange-500 to-red-500';
    case 'Social Studies': 
      return 'from-teal-500 to-green-500';
    default:
      return 'from-gray-500 to-gray-600';
  }
};

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading modules...</p>
        </div>
      </div>
    );
  }

  if (selectedModule && !quizCompleted) {
    const question = selectedModule.content.questions[currentQuestion];
    const correct = question.correct;

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <button
            onClick={() => setSelectedModule(null)}
            className="mb-6 text-blue-600 hover:text-blue-700 font-medium"
          >
            ← Back to Modules
          </button>

          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8">
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900">{selectedModule.title}</h2>
                <span className="text-sm font-medium text-gray-600">
                  Question {currentQuestion + 1} of {selectedModule.content.questions.length}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
                  style={{
                    width: `${((currentQuestion + 1) / selectedModule.content.questions.length) * 100}%`,
                  }}
                ></div>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">{question.question}</h3>
              <div className="space-y-3">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={showResult}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                      selectedAnswer === index
                        ? showResult
                          ? index === correct
                            ? 'border-green-500 bg-green-50'
                            : 'border-red-500 bg-red-50'
                          : 'border-blue-500 bg-blue-50'
                        : showResult && index === correct
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-300 hover:border-gray-400 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{option}</span>
                      {showResult && (
                        <>
                          {index === correct && <CheckCircle className="w-5 h-5 text-green-500" />}
                          {selectedAnswer === index && index !== correct && (
                            <XCircle className="w-5 h-5 text-red-500" />
                          )}
                        </>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {showResult && (
              <div
                className={`mb-6 p-4 rounded-xl ${
                  selectedAnswer === correct ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
                }`}
              >
                <p
                  className={`font-medium ${
                    selectedAnswer === correct ? 'text-green-800' : 'text-red-800'
                  }`}
                >
                  {selectedAnswer === correct ? 'Correct! Well done!' : 'Incorrect. Keep learning!'}
                </p>
              </div>
            )}

            <div className="flex justify-end">
              {!showResult ? (
                <button
                  onClick={handleSubmitAnswer}
                  disabled={selectedAnswer === null}
                  className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  <span>Submit Answer</span>
                </button>
              ) : (
                <button
                  onClick={handleNextQuestion}
                  className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                >
                  <span>{currentQuestion < selectedModule.content.questions.length - 1 ? 'Next Question' : 'Finish'}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (quizCompleted && selectedModule) {
    const finalScore = Math.round((score / selectedModule.content.questions.length) * 100);

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pt-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Award className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Quiz Completed!</h2>
            <p className="text-xl text-gray-600 mb-8">
              You scored <span className="font-bold text-blue-600">{score}</span> out of{' '}
              <span className="font-bold">{selectedModule.content.questions.length}</span>
            </p>
            <div className="mb-8">
              <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {finalScore}%
              </div>
            </div>
            <div className="bg-blue-50 rounded-xl p-6 mb-8">
              <p className="text-sm font-medium text-gray-700 mb-2">Lesson Summary:</p>
              <p className="text-gray-600">{selectedModule.content.lesson}</p>
            </div>
            <button
              onClick={() => setSelectedModule(null)}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              Back to Modules
            </button>
          </div>
        </div>
      </div>
    );
  }

  const categories = ['Math', 'Science', 'General Knowledge','Child Rights'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Learning Modules</h1>
          <p className="text-lg text-gray-600">Choose a category and start learning!</p>
        </div>

        {categories.map((category) => {
  // define difficulty order once per category loop
  const difficultyOrder: Record<string, number> = { Easy: 1, Medium: 2, Difficult: 3 };

  // filter and sort modules by difficulty
  const categoryModules = modules
    .filter((m) => m.category === category)
    .sort((a, b) => difficultyOrder[a.difficulty_level] - difficultyOrder[b.difficulty_level]);

  if (categoryModules.length === 0) return null;

  return (
    <div key={category} className="mb-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">{category}</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categoryModules.map((module) => (
          <ModuleCard
            key={module.id}
            module={module}
            onSelect={handleModuleSelect}
            color={getCategoryColor(category)}
          />
        ))}
      </div>
    </div>
  );
})}

      </div>
    </div>
  );
}

interface ModuleCardProps {
  module: LearningModule;
  onSelect: (module: LearningModule) => void;
  color: string;
}

function ModuleCard({ module, onSelect, color }: ModuleCardProps) {
  const getDifficultyColor = (level: string) => {
  switch (level) {
    case 'Easy':
      return 'bg-green-100 text-green-700';
    case 'Medium':
      return 'bg-yellow-100 text-yellow-700';
    case 'Difficult':   // ✅ matches your DB rows
      return 'bg-red-100 text-red-700';
    default:
      return 'bg-gray-100 text-gray-700';
  }
};


  return (
    <button
      onClick={() => onSelect(module)}
      className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden text-left w-full"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-5 transition-opacity`}></div>
      <div className="relative p-6">
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-xl bg-gradient-to-br ${color} bg-opacity-10`}>
            <BookOpen className="w-6 h-6 text-blue-600" />
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(module.difficulty_level)}`}>
            {module.difficulty_level}
          </span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{module.title}</h3>
        <p className="text-gray-600 text-sm mb-4">{module.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">{module.content.questions.length} questions</span>
          <span className={`text-sm font-semibold bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
            Start Learning →
          </span>
        </div>
      </div>
    </button>
  );
}
