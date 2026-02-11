# Portfolio Deployment Instructions

I have cloned the repository and configured it for Vercel deployment. Here are the next steps:

## 1. Environment Variables in Vercel
Your backend requires a MongoDB connection string. Add this environment variable in your Vercel Project Settings:
- `MONGO_URL`: Your MongoDB connection string (e.g., `mongodb+srv://...`)
- `DB_NAME`: (Optional) Your database name, defaults to `portfolio_db`.

## 2. Deploy Method A: Vercel CLI (Recommended for quick test)
Run the following command in your terminal:
```bash
npx vercel
```
- Login if prompted.
- Accept default settings (confirm directory `.` as root).
- It will automatically detect `api` and `frontend`.
- If it asks to override settings, select:
  - **Build Command**: `cd frontend && npm install && npm run build`
  - **Output Directory**: `frontend/build`
  - **Install Command**: `cd frontend && npm install`

## 3. Deploy Method B: GitHub Integration (Recommended for CI/CD)
1. Commit and push the changes I made (configuration files):
   ```bash
   git add .
   git commit -m "Configure Vercel deployment"
   git push origin main
   ```
2. Go to Vercel Dashboard -> Add New Project -> Import `new_portfolio`.
3. In Build & Development Settings:
   - **Build Command**: `cd frontend && npm install && npm run build`
   - **Output Directory**: `frontend/build`
   - **Install Command**: `cd frontend && npm install`
   - **Root Directory**: Leave empty (project root).

## Project Structure Changes
- Created `api/index.py` to expose the FastAPI backend as a Vercel Serverless Function.
- Created `vercel.json` to route `/api/*` requests to the Python backend.
- Moved/Copied `requirements.txt` to root for Vercel to install Python dependencies.
