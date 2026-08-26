@echo off
echo ============================================================
echo Deploying CareerOS to Vercel for Public Shareable Link...
echo ============================================================
cd /d "%~dp0"
npx vercel --prod
echo ============================================================
echo Deployment Complete! Share your .vercel.app link anywhere.
echo ============================================================
pause
