-- Drop existing insert/update/delete policies for projects if any
DROP POLICY IF EXISTS "Anyone can insert projects" ON projects;
DROP POLICY IF EXISTS "Anyone can update projects" ON projects;
DROP POLICY IF EXISTS "Anyone can delete projects" ON projects;

-- Create policies for projects
CREATE POLICY "Authenticated users can insert projects" ON projects FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated users can update projects" ON projects FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated users can delete projects" ON projects FOR DELETE TO authenticated USING (true);

-- Drop existing delete policies for messages if any
DROP POLICY IF EXISTS "Authenticated users can delete messages" ON messages;

-- Create delete policy for messages
CREATE POLICY "Authenticated users can delete messages" ON messages FOR DELETE TO authenticated USING (true);
