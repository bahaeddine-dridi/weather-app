# 🚀 Deployment Guide - Weather App

**Developer:** Baha Eddine DRIDI  
**Portfolio:** https://baha-porfolio.onrender.com

## 📋 Pre-Deployment Checklist

- ✅ All code committed to Git
- ✅ Dockerfile created
- ✅ nginx.conf configured
- ✅ render.yaml configured
- ✅ .dockerignore created
- ✅ README.md updated

## 🌐 Deploy to Render (Recommended)

### Step 1: Push to GitHub

```bash
# Initialize Git (if not already done)
git init

# Add all files
git add .

# Commit your changes
git commit -m "Initial commit - Weather App by Baha Eddine DRIDI"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/weather-app.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Render

1. **Go to Render Dashboard**
   - Visit: https://dashboard.render.com/
   - Sign up or log in

2. **Create New Web Service**
   - Click **"New +"** button
   - Select **"Web Service"**

3. **Connect Repository**
   - Choose **"Build and deploy from a Git repository"**
   - Click **"Connect GitHub"** or **"Connect GitLab"**
   - Select your `weather-app` repository

4. **Configure Service**
   - **Name:** `weather-app` (or any name you prefer)
   - **Region:** Choose closest to your users
   - **Branch:** `main`
   - **Runtime:** Select **"Docker"**
   - **Instance Type:** Free (or paid if needed)

5. **Advanced Settings (Optional)**
   - **Dockerfile Path:** `./Dockerfile` (auto-detected)
   - **Docker Context:** `.` (auto-detected)
   - **Health Check Path:** `/health`

6. **Deploy**
   - Click **"Create Web Service"**
   - Wait 5-10 minutes for initial build
   - Your app will be live at: `https://your-app-name.onrender.com`

### Step 3: Post-Deployment

1. **Test your app**
   - Visit your Render URL
   - Search for a city (e.g., "Paris")
   - Check all features work

2. **Custom Domain (Optional)**
   - Go to your service settings
   - Click **"Custom Domain"**
   - Add your domain and configure DNS

## 🐳 Alternative: Manual Docker Deployment

### Build and Run Locally

```bash
# Build the Docker image
docker build -t weather-app .

# Run the container
docker run -d -p 80:80 --name weather-app weather-app

# Access at http://localhost
```

### Deploy to Docker Hub

```bash
# Tag your image
docker tag weather-app YOUR_DOCKERHUB_USERNAME/weather-app:latest

# Push to Docker Hub
docker push YOUR_DOCKERHUB_USERNAME/weather-app:latest
```

## 🔧 Environment Variables

If you need to use environment variables for the API key:

### In Render:
1. Go to your service → **Environment**
2. Add variable:
   - **Key:** `WEATHER_API_KEY`
   - **Value:** Your WeatherAPI.com key

### In Code:
Update `src/environments/environment.prod.ts`:
```typescript
export const environment = {
  production: true,
  weatherApiUrl: 'https://api.weatherapi.com/v1',
  weatherApiKey: process.env['WEATHER_API_KEY'] || 'your-fallback-key'
};
```

## 🌟 Deployment Checklist

After deployment, verify:

- ✅ App loads without errors
- ✅ Search functionality works
- ✅ Weather data displays correctly
- ✅ Temperature unit toggle works
- ✅ Responsive design on mobile
- ✅ All images/icons load
- ✅ Footer shows correctly with your name and portfolio link

## 🔄 Auto-Deployment

Render automatically redeploys when you push to your GitHub repository:

```bash
# Make changes to your code
git add .
git commit -m "Update: your changes"
git push

# Render will automatically rebuild and redeploy
```

## 📊 Monitoring

### Render Dashboard
- View logs: Service → **Logs** tab
- Check metrics: Service → **Metrics** tab
- View events: Service → **Events** tab

### Health Check
Your app includes a health check endpoint:
- URL: `https://your-app.onrender.com/health`
- Should return: `healthy`

## 🆘 Troubleshooting

### Build Fails
1. Check Render logs for errors
2. Verify Dockerfile syntax
3. Ensure all dependencies in package.json

### App Not Loading
1. Check nginx.conf is correct
2. Verify build output path: `dist/whether_app/browser`
3. Check browser console for errors

### API Not Working
1. Verify API key in environment.ts
2. Check CORS settings
3. Verify WeatherAPI.com quota not exceeded

## 📞 Support

**Developer:** Baha Eddine DRIDI  
**Portfolio:** https://baha-porfolio.onrender.com

---

Good luck with your deployment! 🚀
