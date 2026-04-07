export interface Database {
  public: {
    Tables: {
      learning_modules: {
        Row: {
          id: string;
          category: string;
          title: string;
          description: string;
          content: {
            questions: Array<{
              question: string;
              options: string[];
              correct: number;
            }>;
            lesson: string;
          };
          difficulty_level: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          category: string;
          title: string;
          description: string;
          content: {
            questions: Array<{
              question: string;
              options: string[];
              correct: number;
            }>;
            lesson: string;
          };
          difficulty_level?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          category?: string;
          title?: string;
          description?: string;
          content?: {
            questions: Array<{
              question: string;
              options: string[];
              correct: number;
            }>;
            lesson: string;
          };
          difficulty_level?: string;
          created_at?: string;
        };
      };
      user_progress: {
        Row: {
          id: string;
          user_id: string;
          module_id: string;
          completed: boolean;
          score: number;
          completed_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          module_id: string;
          completed?: boolean;
          score?: number;
          completed_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          module_id?: string;
          completed?: boolean;
          score?: number;
          completed_at?: string | null;
          created_at?: string;
        };
      };
      game_scores: {
        Row: {
          id: string;
          user_id: string;
          game_type: string;
          score: number;
          level: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          game_type: string;
          score?: number;
          level?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          game_type?: string;
          score?: number;
          level?: number;
          created_at?: string;
        };
      };
    };
  };
}
