/*
  # Create Students Registration Table

  1. New Tables
    - `students`
      - `id` (uuid, primary key)
      - `name` (text)
      - `age` (integer)
      - `email` (text)
      - `score` (integer)
      - `created_at` (timestamp)
  
  2. Security
    - Enable RLS on `students` table
    - Add policy for public insert access (for registration)
    - Add policy for authenticated users to view all students
*/

CREATE TABLE IF NOT EXISTS students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  age integer NOT NULL,
  email text NOT NULL,
  score integer NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE students ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can register as student"
  ON students
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all students"
  ON students
  FOR SELECT
  TO authenticated
  USING (true);