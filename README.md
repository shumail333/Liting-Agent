
# ListingGenius AI Deployment Guide

Professional AI-powered content writer for Amazon and eBay listings.

## 🚀 Deployment Instructions

### Option 1: Vercel (Recommended)
1. **Push to GitHub**: Upload this project to a GitHub repository.
2. **Import to Vercel**: Go to [vercel.com](https://vercel.com) and click "Add New" > "Project".
3. **Configure Environment Variables**:
   - In the "Environment Variables" section, add:
     - `API_KEY`: Your Google Gemini API Key.
4. **Deploy**: Click "Deploy". Vercel will automatically detect the settings and launch your app.

### Option 2: Netlify
1. **Push to GitHub**: Upload this project to a GitHub repository.
2. **Import to Netlify**: Go to [app.netlify.com](https://app.netlify.com) and select "Add new site" > "Import an existing project".
3. **Build Settings**:
   - Build Command: `npm run build`
   - Publish directory: `dist` (or `.` if deploying as a static site)
4. **Environment Variables**:
   - Go to "Site settings" > "Environment variables" and add `API_KEY`.
5. **Deploy**: Trigger a manual deploy or push to main.

## 🔑 Environment Variables
- `API_KEY`: Required. Get your key from [Google AI Studio](https://aistudio.google.com/).

## 🛠 Tech Stack
- **Frontend**: React 19, Tailwind CSS
- **AI**: Google Gemini API (@google/genai)
- **Deployment**: Vercel/Netlify (Serverless)
