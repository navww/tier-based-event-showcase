-- 1. Create the tier enum type
CREATE TYPE tier AS ENUM ('free', 'silver', 'gold', 'platinum');

-- 2. Create the events table
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  event_date TIMESTAMPTZ NOT NULL,
  image_url TEXT,
  tier tier NOT NULL
);

-- 3. Seed the events table
INSERT INTO events (title, description, event_date, image_url, tier) VALUES
('Free Tier Event 1', 'An event for everyone.', '2024-08-10T10:00:00Z', 'https://via.placeholder.com/150', 'free'),
('Free Tier Event 2', 'Another event for everyone.', '2024-08-12T14:00:00Z', 'https://via.placeholder.com/150', 'free'),
('Silver Tier Event 1', 'A special event for silver members.', '2024-08-15T10:00:00Z', 'https://via.placeholder.com/150', 'silver'),
('Silver Tier Event 2', 'Another special event for silver members.', '2024-08-18T14:00:00Z', 'https://via.placeholder.com/150', 'silver'),
('Gold Tier Event 1', 'An exclusive event for gold members.', '2024-08-20T10:00:00Z', 'https://via.placeholder.com/150', 'gold'),
('Gold Tier Event 2', 'Another exclusive event for gold members.', '2024-08-22T14:00:00Z', 'https://via.placeholder.com/150', 'gold'),
('Platinum Tier Event 1', 'The most exclusive event for platinum members.', '2024-08-25T10:00:00Z', 'https://via.placeholder.com/150', 'platinum'),
('Platinum Tier Event 2', 'Another one of the most exclusive events for platinum members.', '2024-08-28T14:00:00Z', 'https://via.placeholder.com/150', 'platinum');

-- 4. (Optional) Implement Row-Level Security (RLS)
-- This will require a function to get the user's tier from the JWT.
-- You would need to configure this in your Supabase project settings.
-- This is a more advanced setup and is not required for the basic functionality.

-- First, enable RLS on the table
-- ALTER TABLE events ENABLE ROW LEVEL SECURITY;

-- Then, create a policy that allows users to see events at their tier or below.
-- This requires a helper function to extract the tier from the JWT.
-- You can create this function in the Supabase SQL editor.

-- CREATE OR REPLACE FUNCTION get_user_tier()
-- RETURNS TEXT AS $$
-- DECLARE
--   user_tier TEXT;
-- BEGIN
--   SELECT auth.jwt()->>'user_metadata'->>'tier' INTO user_tier;
--   RETURN user_tier;
-- END;
-- $$ LANGUAGE plpgsql SECURITY DEFINER;

-- CREATE POLICY "Allow users to see events based on their tier"
-- ON events
-- FOR SELECT
-- USING (
--   (get_user_tier() = 'platinum') OR
--   (get_user_tier() = 'gold' AND tier IN ('free', 'silver', 'gold')) OR
--   (get_user_tier() = 'silver' AND tier IN ('free', 'silver')) OR
--   (get_user_tier() = 'free' AND tier = 'free')
-- );
