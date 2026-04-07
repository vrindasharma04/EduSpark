import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

interface Progress {
  modules_completed: number;
  games_played: number;
  total_score: number;
}

export default function ProgressPage() {
  const { user } = useAuth();
  const [progress, setProgress] = useState<Progress>({
    modules_completed: 0,
    games_played: 0,
    total_score: 0,
  });

  useEffect(() => {
    const fetchProgress = async () => {
      if (!user) return;
      const { data, error } = await supabase
        .from('user_progress')
        .select('modules_completed, games_played, total_score')
        .eq('user_id', user.id)
        .maybeSingle();

      if (error) {
        console.error('Error fetching progress:', error);
        return;
      }

      if (data) {
        setProgress({
          modules_completed: data.modules_completed ?? 0,
          games_played: data.games_played ?? 0,
          total_score: data.total_score ?? 0,
        });
      }
    };

    fetchProgress();
  }, [user]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pt-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8">
          <h1 className="text-2xl font-bold mb-6 flex items-center">
            <span className="mr-2">🏆</span> Your Progress
          </h1>

          <ProgressBar label="Modules Completed" value={progress.modules_completed} max={6} />
          <ProgressBar label="Games Played" value={progress.games_played} max={10} />
          <ProgressBar label="Total Score" value={progress.total_score} max={100} />
        </div>
      </div>
    </div>
  );
}

function ProgressBar({ label, value, max }: { label: string; value: number; max: number }) {
  const percentage = Math.min((value / max) * 100, 100);

  return (
    <div className="mb-6">
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span className="text-sm text-gray-500">{value}/{max}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-4">
        <div
          className="bg-gradient-to-r from-green-500 to-blue-600 h-4 rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
