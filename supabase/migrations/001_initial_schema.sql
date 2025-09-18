-- Create the files table
CREATE TABLE files (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY, -- Unique identifier for the file
    path TEXT NOT NULL,                           -- Path to the file
    owner_id UUID NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE, -- Link to Supabase Auth users
    created_at TIMESTAMP DEFAULT NOW()           -- Timestamp for when the file was created
);

-- Enable Row-Level Security on the files table
ALTER TABLE files ENABLE ROW LEVEL SECURITY;

-- Allow users to select (read) only their own files
CREATE POLICY "Allow access to own files" ON files
FOR SELECT USING (auth.uid() = owner_id);

-- Allow users to insert files with their own owner_id
CREATE POLICY "Allow inserting own files" ON files
FOR INSERT WITH CHECK (auth.uid() = owner_id);

-- Allow users to update only their own files
CREATE POLICY "Allow updating own files" ON files
FOR UPDATE USING (auth.uid() = owner_id);

-- Allow users to delete only their own files
CREATE POLICY "Allow deleting own files" ON files
FOR DELETE USING (auth.uid() = owner_id);