// Follow this setup guide to integrate the Deno language server with your editor:
// https://deno.land/manual/getting_started/setup_your_environment
// This enables autocomplete, go to definition, etc.

// Setup type definitions for built-in Supabase Runtime APIs
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.0.0";

console.log("Hello from Functions!")

serve.serve(async (req) => {
  try{

      const { filePath } = await req.json();

      if (!filePath) {
        return new Response(
          JSON.stringify({ error: 'filePath is required' }),
          { status: 400, headers: { "Content-Type": "application/json" } },
        );
      }

      const supabaseUrl = serve.env.get('SUPABASE_URL') || '';
      const supabaseKey = serve.env.get('SUPABASE_ANON_KEY') || '';

      const supabase = createClient(supabaseUrl, supabaseKey, {
        global: {
          headers: { Authorization: req.headers.get('Authorization')! },
        },
      });

      const { 
        data: { user },
        error: authError, 
      } = await supabase.auth.getUser();

      if (authError || !user) {
        return new Response(
          JSON.stringify({ error: 'Unauthorized' }),
          { status: 401, headers: { "Content-Type": "application/json" } },
        )
      }

      const { data: fileData, error: fileError } = await supabase
        .from("files")
        .select("*")
        .eq("path", filePath)
        .single();

      if (fileError || !fileData) {
        return new Response(
          JSON.stringify({ error: 'File not found' }),
          { status: 404, headers: { "Content-Type": "application/json" } },
        );
      }

      if (fileData.owner_id !== user.id) {
        return new Response(
          JSON.stringify({ error: 'Access denied' }),
          { status: 403, headers: { "Content-Type": "application/json" } },
        );
      }

      const { data:signedUrlData, error: signedUrlError } = await supabase
        .from('user-files')
        .createSignedUrl(filePath, 60); // URL valid for 60 seconds

      if(signedUrlError || !signedUrlData){
        return new Response(
          JSON.stringify({ error: 'Could not create signed URL' }),
          { status: 500, headers: { "Content-Type": "application/json" } },
        )
      }

      return new Response(
        JSON.stringify({ signedUrl: signedUrlData.signedUrl }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      )


   }catch(error){
    console.log("Error", error)
    return new Response(
      JSON.stringify({ error: 'Internal Server Error' }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    )
  }

})

/* To invoke locally:

  1. Run `supabase start` (see: https://supabase.com/docs/reference/cli/supabase-start)
  2. Make an HTTP request:

  curl -i --location --request POST 'http://127.0.0.1:54321/functions/v1/getSignedUrl' \
    --header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0' \
    --header 'Content-Type: application/json' \
    --data '{"name":"Functions"}'

*/
