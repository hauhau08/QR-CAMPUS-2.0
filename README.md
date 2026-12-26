# QR CAMPUS 2.0 — AI notice portal prototype

## Features
- Notice listing, search and detail view
- Demo admin form to add notices
- AI summary endpoint using OpenAI Responses API
- QR code generated for a notice URL
- Responsive mobile-first layout

## Deploy online
1. Unzip this project.
2. Create a GitHub repository and upload all files, including the `api` folder.
3. Sign in at https://vercel.com using GitHub, choose Add New → Project, and import the repo.
4. In Vercel Project Settings → Environment Variables, add:
   - `OPENAI_API_KEY` = your secret OpenAI API key
   - `OPENAI_MODEL` = `gpt-4.1-mini` (optional)
5. Deploy. Open the Vercel URL and test AI summarization.
6. Use the QR button on a notice. Scan it with a second phone to test.

## Important prototype limits
- The admin form currently saves to browser localStorage only. It is not a shared school-wide database and has no admin login.
- QR links use notice IDs in the URL. For persistent QR links shared across devices, add a database (e.g. Supabase/Firebase) and public notice lookup endpoint.
- Keep the API key server-side in Vercel Environment Variables. Never paste it into browser JS or HTML.
- OpenAI API may incur charges. Check billing/usage and set budget limits.
- AI may miss or misread dates; always compare with the original official notice.
- This demo has no rate limiting, authentication, or spam protection. Do not use sensitive personal data.
