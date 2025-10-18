import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://pdubpzdiunvytsscnnfe.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBkdWJwemRpdW52eXRzc2NubmZlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDU2NDI2NDcsImV4cCI6MjA2MTIxODY0N30.SN2Mdm4LceLL_AOSWR7I5qVuzob_qQagaf81JmzaYmA';

export const supabase = createClient(supabaseUrl, supabaseKey);
