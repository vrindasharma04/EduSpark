import { useState } from 'react';
import { Gamepad2, Brain, Sparkles, RotateCcw, Trophy } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';


export default function Gamespage() {
  const userId = "demo-user"; // abhi test ke liye hardcode
  const finalScore = 50;
  const currentLevel = 2;

  async function saveGameResult() {
    const { data, error } = await supabase
      .from("game_scores")
      .insert([
        {
          user_id: userId,
          game_type: "QuickQuiz",
          score: finalScore,
          level: currentLevel,
          created_at: new Date().toISOString(),
        },
      ]);

    if (error) {
      console.error("Error saving game result:", error);
    } else {
      console.log("Game result saved:", data);
    }
  }

  return (
    <div>
      <h1>Game Page</h1>
      {/* Jab game khatam ho, button click ya event par ye call karo */}
      <button onClick={saveGameResult}>Save Result</button>
    </div>
  );
}



type GameType = 'menu' | 'quiz' | 'memory';

export function GamesPage() {
  const [currentGame, setCurrentGame] = useState<GameType>('menu');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pt-20">
      {currentGame === 'menu' && <GameMenu onSelectGame={setCurrentGame} />}
      {currentGame === 'quiz' && <QuizGame onBack={() => setCurrentGame('menu')} />}
      {currentGame === 'memory' && <MemoryGame onBack={() => setCurrentGame('menu')} />}
    </div>
  );
}

function GameMenu({ onSelectGame }: { onSelectGame: (game: GameType) => void }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Educational Games</h1>
        <p className="text-lg text-gray-600">Choose a game and have fun while learning!</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <GameCard
          title="Quick Quiz"
          description="Test your knowledge with fun trivia questions!"
          icon={<Brain className="w-12 h-12" />}
          color="from-blue-500 to-cyan-500"
          onClick={() => onSelectGame('quiz')}
        />
        <GameCard
          title="Memory Match"
          description="Find matching pairs and train your memory!"
          icon={<Sparkles className="w-12 h-12" />}
          color="from-purple-500 to-pink-500"
          onClick={() => onSelectGame('memory')}
        />
      </div>
    </div>
  );
}

interface GameCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  onClick: () => void;
}

function GameCard({ title, description, icon, color, onClick }: GameCardProps) {
  return (
    <button
      onClick={onClick}
      className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden p-8 text-left w-full"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
      <div className="relative">
        <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${color} bg-opacity-10 mb-6 group-hover:scale-110 transition-transform duration-300`}>
          <div className="text-blue-600">{icon}</div>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <div className={`inline-flex items-center text-sm font-semibold bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
          Play Now →
        </div>
      </div>
    </button>
  );
}

const quizQuestions = [
  { question: "What is 5 + 7?", options: ["10", "12", "13", "15"], correct: 1 },
  { question: "Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], correct: 1 },
  { question: "How many continents are there?", options: ["5", "6", "7", "8"], correct: 2 },
  { question: "What is the largest ocean?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], correct: 3 },
  { question: "How many sides does a triangle have?", options: ["2", "3", "4", "5"], correct: 1 },
];

function QuizGame({ onBack }: { onBack: () => void }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [gameCompleted, setGameCompleted] = useState(false);
  const { user } = useAuth();

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResult) return;
    setSelectedAnswer(answerIndex);
    setShowResult(true);

    if (answerIndex === quizQuestions[currentQuestion].correct) {
      setScore(score + 1);
    }
  };

  const handleNext = async () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setGameCompleted(true);
      await saveScore();
    }
  };

  const saveScore = async () => {
    if (!user) return;
    await supabase.from('game_scores').insert({
      user_id: user.id,
      game_type: 'quiz',
      score,
      level: quizQuestions.length,
    });
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setGameCompleted(false);
  };

  if (gameCompleted) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Quiz Completed!</h2>
          <p className="text-xl text-gray-600 mb-8">
            You scored <span className="font-bold text-blue-600">{score}</span> out of{' '}
            <span className="font-bold">{quizQuestions.length}</span>
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={handleRestart}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Play Again</span>
            </button>
            <button
              onClick={onBack}
              className="px-6 py-3 bg-white text-gray-700 font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 border-2 border-gray-200"
            >
              Back to Games
            </button>
          </div>
        </div>
      </div>
    );
  }

  const question = quizQuestions[currentQuestion];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button onClick={onBack} className="mb-6 text-blue-600 hover:text-blue-700 font-medium">
        ← Back to Games
      </button>

      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Gamepad2 className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900">Quick Quiz</h2>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-600">Score</div>
            <div className="text-2xl font-bold text-blue-600">{score}</div>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-600">
              Question {currentQuestion + 1} of {quizQuestions.length}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        <h3 className="text-xl font-semibold text-gray-900 mb-6">{question.question}</h3>

        <div className="grid grid-cols-2 gap-4 mb-6">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(index)}
              disabled={showResult}
              className={`p-4 rounded-xl border-2 font-medium transition-all duration-200 ${
                showResult
                  ? index === question.correct
                    ? 'border-green-500 bg-green-50 text-green-700'
                    : selectedAnswer === index
                    ? 'border-red-500 bg-red-50 text-red-700'
                    : 'border-gray-300 bg-gray-50 text-gray-500'
                  : 'border-gray-300 bg-white hover:border-blue-500 hover:bg-blue-50 text-gray-700'
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        {showResult && (
          <button
            onClick={handleNext}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200"
          >
            {currentQuestion < quizQuestions.length - 1 ? 'Next Question' : 'Finish'}
          </button>
        )}
      </div>
    </div>
  );
}

const emojis = ['🌟', '🎨', '🚀', '🎮', '🌈', '⚡', '🎯', '💎'];

function MemoryGame({ onBack }: { onBack: () => void }) {
  const [cards, setCards] = useState(() => {
    const gameEmojis = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({ id: index, emoji, flipped: false, matched: false }));
    return gameEmojis;
  });
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [gameCompleted, setGameCompleted] = useState(false);
  const { user } = useAuth();

  const handleCardClick = (index: number) => {
    if (flippedIndices.length === 2 || cards[index].flipped || cards[index].matched) return;

    const newCards = [...cards];
    newCards[index].flipped = true;
    setCards(newCards);

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(moves + 1);
      const [first, second] = newFlipped;

      if (cards[first].emoji === cards[second].emoji) {
        setTimeout(() => {
          const matchedCards = [...cards];
          matchedCards[first].matched = true;
          matchedCards[second].matched = true;
          setCards(matchedCards);
          setFlippedIndices([]);

          if (matchedCards.every((card) => card.matched)) {
            setGameCompleted(true);
            saveScore();
          }
        }, 500);
      } else {
        setTimeout(() => {
          const resetCards = [...cards];
          resetCards[first].flipped = false;
          resetCards[second].flipped = false;
          setCards(resetCards);
          setFlippedIndices([]);
        }, 1000);
      }
    }
  };

  const saveScore = async () => {
    if (!user) return;
    await supabase.from('game_scores').insert({
      user_id: user.id,
      game_type: 'memory',
      score: 100 - moves,
      level: 1,
    });
  };

  const handleRestart = () => {
    const gameEmojis = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({ id: index, emoji, flipped: false, matched: false }));
    setCards(gameEmojis);
    setFlippedIndices([]);
    setMoves(0);
    setGameCompleted(false);
  };

  if (gameCompleted) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Congratulations!</h2>
          <p className="text-xl text-gray-600 mb-8">
            You completed the game in <span className="font-bold text-purple-600">{moves}</span> moves!
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={handleRestart}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Play Again</span>
            </button>
            <button
              onClick={onBack}
              className="px-6 py-3 bg-white text-gray-700 font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 border-2 border-gray-200"
            >
              Back to Games
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button onClick={onBack} className="mb-6 text-blue-600 hover:text-blue-700 font-medium">
        ← Back to Games
      </button>

      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <Sparkles className="w-8 h-8 text-purple-600" />
            <h2 className="text-2xl font-bold text-gray-900">Memory Match</h2>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-600">Moves</div>
            <div className="text-2xl font-bold text-purple-600">{moves}</div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {cards.map((card, index) => (
            <button
              key={card.id}
              onClick={() => handleCardClick(index)}
              className={`aspect-square rounded-xl text-4xl font-bold transition-all duration-300 ${
                card.flipped || card.matched
                  ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg scale-105'
                  : 'bg-gradient-to-br from-gray-200 to-gray-300 hover:scale-105 hover:shadow-md'
              }`}
            >
              {card.flipped || card.matched ? card.emoji : '?'}
            </button>
          ))}
        </div>

        <button
          onClick={handleRestart}
          className="w-full mt-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200"
        >
          Restart Game
        </button>
      </div>
    </div>
  );
}
