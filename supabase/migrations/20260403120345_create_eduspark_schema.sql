/*
  # EduSpark Database Schema

  ## Overview
  Creates the complete database schema for the EduSpark learning platform,
  including learning modules, user progress tracking, and game scores.

  ## New Tables

  ### `learning_modules`
  - `id` (uuid, primary key) - Unique identifier for each module
  - `category` (text) - Category of the module (Math, Science, General Knowledge)
  - `title` (text) - Title of the learning module
  - `description` (text) - Description of what the module teaches
  - `content` (jsonb) - JSON content including questions, answers, and learning material
  - `difficulty_level` (text) - Difficulty level (Easy, Medium, Hard)
  - `created_at` (timestamptz) - Timestamp when module was created

  ### `user_progress`
  - `id` (uuid, primary key) - Unique identifier for progress record
  - `user_id` (uuid, foreign key) - References auth.users
  - `module_id` (uuid, foreign key) - References learning_modules
  - `completed` (boolean) - Whether the module is completed
  - `score` (integer) - Score achieved in the module (0-100)
  - `completed_at` (timestamptz) - When the module was completed
  - `created_at` (timestamptz) - When progress tracking started

  ### `game_scores`
  - `id` (uuid, primary key) - Unique identifier for game score
  - `user_id` (uuid, foreign key) - References auth.users
  - `game_type` (text) - Type of game (quiz, memory, etc.)
  - `score` (integer) - Score achieved in the game
  - `level` (integer) - Level reached in the game
  - `created_at` (timestamptz) - When the score was recorded

  ## Security
  - Enable RLS on all tables
  - Users can only read learning modules
  - Users can read and write their own progress and game scores
  - All tables are protected with authentication requirements
*/

-- Create learning_modules table
CREATE TABLE IF NOT EXISTS learning_modules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  content jsonb NOT NULL DEFAULT '{}'::jsonb,
  difficulty_level text NOT NULL DEFAULT 'Easy',
  created_at timestamptz DEFAULT now()
);

-- Create user_progress table
CREATE TABLE IF NOT EXISTS user_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  module_id uuid REFERENCES learning_modules(id) ON DELETE CASCADE NOT NULL,
  completed boolean DEFAULT false,
  score integer DEFAULT 0,
  completed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, module_id)
);

-- Create game_scores table
CREATE TABLE IF NOT EXISTS game_scores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  game_type text NOT NULL,
  score integer NOT NULL DEFAULT 0,
  level integer DEFAULT 1,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE learning_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_scores ENABLE ROW LEVEL SECURITY;

-- RLS Policies for learning_modules
CREATE POLICY "Anyone can view learning modules"
  ON learning_modules FOR SELECT
  TO authenticated
  USING (true);

-- RLS Policies for user_progress
CREATE POLICY "Users can view own progress"
  ON user_progress FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own progress"
  ON user_progress FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own progress"
  ON user_progress FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own progress"
  ON user_progress FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policies for game_scores
CREATE POLICY "Users can view own game scores"
  ON game_scores FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own game scores"
  ON game_scores FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own game scores"
  ON game_scores FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own game scores"
  ON game_scores FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Insert sample learning modules
INSERT INTO learning_modules (category, title, description, content, difficulty_level) VALUES
('Math', 'Basic Addition', 'Learn to add numbers from 1 to 10', 
  '{"questions": [
    {"question": "What is 2 + 3?", "options": ["4", "5", "6", "7"], "correct": 1},
    {"question": "What is 5 + 4?", "options": ["8", "9", "10", "11"], "correct": 1},
    {"question": "What is 7 + 2?", "options": ["8", "9", "10", "11"], "correct": 1}
  ], "lesson": "Addition is combining two or more numbers together. When you add, you count all items together!"}'::jsonb,
  'Easy'),

('Math', 'Multiplication Basics', 'Understanding multiplication tables', 
  '{"questions": [
    {"question": "What is 3 × 4?", "options": ["10", "12", "14", "16"], "correct": 1},
    {"question": "What is 5 × 5?", "options": ["20", "25", "30", "35"], "correct": 1},
    {"question": "What is 6 × 2?", "options": ["10", "12", "14", "16"], "correct": 1}
  ], "lesson": "Multiplication is repeated addition. 3 × 4 means adding 3 four times: 3 + 3 + 3 + 3 = 12"}'::jsonb,
  'Medium'),

('Science', 'Water Cycle', 'Learn how water moves in nature', 
  '{"questions": [
    {"question": "What happens when water heats up?", "options": ["It freezes", "It evaporates", "It melts", "It condenses"], "correct": 1},
    {"question": "What is rain?", "options": ["Evaporation", "Condensation", "Precipitation", "Collection"], "correct": 2},
    {"question": "Where does water evaporate from?", "options": ["Clouds", "Oceans and lakes", "Mountains", "Ice"], "correct": 1}
  ], "lesson": "The water cycle shows how water moves from the ocean to the sky and back again through evaporation, condensation, and precipitation!"}'::jsonb,
  'Easy'),

('Science', 'Solar System', 'Explore planets and stars', 
  '{"questions": [
    {"question": "Which planet is closest to the Sun?", "options": ["Venus", "Mercury", "Earth", "Mars"], "correct": 1},
    {"question": "How many planets are in our solar system?", "options": ["7", "8", "9", "10"], "correct": 1},
    {"question": "What is the largest planet?", "options": ["Saturn", "Neptune", "Jupiter", "Uranus"], "correct": 2}
  ], "lesson": "Our solar system has 8 planets orbiting the Sun. Mercury is the closest and Neptune is the farthest!"}'::jsonb,
  'Medium'),

('General Knowledge', 'Child Rights', 'Understanding your basic rights', 
  '{"questions": [
    {"question": "Every child has the right to...", "options": ["Work all day", "Education", "Stay hungry", "No play"], "correct": 1},
    {"question": "Children should be protected from...", "options": ["Learning", "Harm and abuse", "Playing", "Friendship"], "correct": 1},
    {"question": "Every child has the right to express their...", "options": ["Anger only", "Opinions and feelings", "Demands", "Orders"], "correct": 1}
  ], "lesson": "Every child has important rights including the right to education, safety, health care, and to be heard. These rights protect you and help you grow!"}'::jsonb,
  'Easy'),

('General Knowledge', 'Healthy Habits', 'Learn about staying healthy', 
  '{"questions": [
    {"question": "How many hours should children sleep?", "options": ["4-5 hours", "6-7 hours", "8-10 hours", "12+ hours"], "correct": 2},
    {"question": "What should you do before eating?", "options": ["Watch TV", "Wash hands", "Run around", "Sleep"], "correct": 1},
    {"question": "Which is a healthy snack?", "options": ["Candy", "Chips", "Fresh fruit", "Soda"], "correct": 2}
  ], "lesson": "Healthy habits include washing hands, eating nutritious food, getting enough sleep, and staying active. These habits keep your body and mind strong!"}'::jsonb,
  'Easy');
