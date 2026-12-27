# Free web deployment

This project can keep its current Next.js web app, FastAPI API, Supabase data, and Groq integration. The setup below deploys the web app to Vercel Hobby and the API to Render Free.

## 1. Deploy the API to Render

1. Push this repository to a GitHub repository that you control. Confirm `.env` is not tracked; keep all real keys out of Git.
2. In Render, choose **New + → Blueprint** and connect that repository. Render will read the root `render.yaml` and create the `carecompass-api` service.
3. Enter the values Render requests for `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `GROQ_API_KEY`, and `GROQ_MODEL`. Use the Supabase publishable/anon key, never the service-role key. Choose a Groq model available to your account.
4. After it deploys, open `https://<render-service>.onrender.com/api/health`. A healthy API returns `{"status":"ok","service":"carecompass-api"}`.

The three local model files are already in `models/` and are included in this repository. Supabase stores user data, so the API does not need a persistent local disk.

## 2. Deploy the web app to Vercel

1. In Vercel, import the same GitHub repository.
2. Set **Root Directory** to `web` and leave the detected Next.js build settings in place.
3. Add the environment variable `CARECOMPASS_API_URL` with the Render service base URL, for example `https://carecompass-api.onrender.com` (no trailing slash). Do not use the `NEXT_PUBLIC_` prefix for this server-side URL.
4. Deploy, then open the Vercel URL and check sign-in and the main app screens.

The browser uses same-origin `/api` requests, which Next.js forwards to the Render URL. No frontend Supabase or Groq secrets are needed.

## Free tier behavior

Render Free services can sleep after inactivity and may take about a minute to wake on the next request. This can make the first visit or API call feel slow. Free service files are ephemeral, so do not store user data there; this app uses Supabase for that. Vercel Hobby is intended for personal, non-commercial use. Check both providers' current plan terms before using the app for an organization or commercial service.
