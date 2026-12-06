/* Supabase connection for the Masterguide Club website.
   Fill in the two values below (Supabase dashboard -> Project Settings -> API).
   Use the "anon" / publishable key. NEVER put the service_role key in this file. */
var SUPABASE_URL = 'https://fhztfklesdflwyfihpqd.supabase.co';
var SUPABASE_ANON_KEY = 'sb_publishable__E4lx7sa7VLkcDLZjpgTxg_LcwgXoer';

/* Table to read, and its column names. */
var MEMBERS_TABLE = 'members';

/* Address the QR codes point to. Printed QR codes keep working as long as this
   address stays the same, so use your final live address. */
var SITE_URL = 'https://dm-mgclub-supabase.vercel.app/';
