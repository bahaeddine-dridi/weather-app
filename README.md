# 🌤️ Weather App

A beautiful, fully responsive Angular weather application with real-time weather data, 7-day forecasts, and stunning animations.

**Developer:** Baha Eddine DRIDI  
**Portfolio:** [https://baha-porfolio.onrender.com](https://baha-porfolio.onrender.com)

## ✨ Features

- 🌍 **Global Weather Search** - Search for any city or country worldwide
- 🌡️ **Current Weather** - Real-time temperature, feels like, humidity, wind speed
- 📅 **7-Day Forecast** - Detailed daily forecasts with high/low temperatures
- ⏰ **24-Hour Forecast** - Hourly weather predictions
- 📊 **Detailed Metrics** - UV index, visibility, cloud cover, precipitation, sunrise/sunset
- 🔄 **Unit Toggle** - Switch between Celsius and Fahrenheit
- � **Beautiful UI** - Glassmorphism effects, gradient backgrounds, weather-based animations
- 📱 **Fully Responsive** - Works perfectly on mobile, tablet, and desktop
- ⚡ **Fast & Lightweight** - Optimized performance with Angular 20

## 🚀 Technologies

- **Frontend:** Angular 20 (Standalone Components)
- **Styling:** TailwindCSS 3
- **API:** WeatherAPI.com
- **Language:** TypeScript
- **State Management:** RxJS BehaviorSubject
- **Deployment:** Docker + Nginx

## � Installation

### Prerequisites
- Node.js 20+ and npm
- Angular CLI: `npm install -g @angular/cli`

### Local Development

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd whether_app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure API Key**
   - Get a free API key from [WeatherAPI.com](https://www.weatherapi.com/)
   - Update `src/environments/environment.ts`:
     ```typescript
     weatherApiKey: 'YOUR_API_KEY_HERE'
     ```

4. **Run the development server**
   ```bash
   npm start
   # or
   ng serve
   ```

5. **Open your browser**
   - Navigate to `http://localhost:4200/`

## 🐳 Docker Deployment

### Build Docker Image
```bash
docker build -t weather-app .
```

### Run Docker Container
```bash
docker run -p 80:80 weather-app
```

Access the app at `http://localhost`

## 🌐 Deploy to Render

### Method 1: Using Render Dashboard

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy on Render**
   - Go to [Render Dashboard](https://dashboard.render.com/)
   - Click **New +** → **Web Service**
   - Connect your GitHub repository
   - Configure:
     - **Name:** weather-app (or your preferred name)
     - **Environment:** Docker
     - **Plan:** Free
     - **Dockerfile Path:** `./Dockerfile`
   - Click **Create Web Service**

3. **Wait for deployment**
   - Render will automatically build and deploy your app
   - You'll get a URL like `https://weather-app.onrender.com`

### Method 2: Using Render Blueprint (render.yaml)

1. **Push code to GitHub** (same as above)

2. **Deploy with Blueprint**
   - Go to [Render Dashboard](https://dashboard.render.com/)
   - Click **New +** → **Blueprint**
   - Connect your repository
   - Render will automatically detect `render.yaml` and deploy

## 📁 Project Structure

```
whether_app/
├── src/
│   ├── app/
│   │   ├── components/          # UI Components
│   │   │   ├── current-weather/
│   │   │   ├── hourly-forecast/
│   │   │   ├── daily-forecast/
│   │   │   ├── weather-details/
│   │   │   └── search-bar/
│   │   ├── models/              # TypeScript interfaces
│   │   ├── pipes/               # Custom pipes
│   │   ├── services/            # API services
│   │   └── app.ts               # Main component
│   ├── environments/            # Environment configs
│   └── styles.scss              # Global styles
├── Dockerfile                   # Docker configuration
├── nginx.conf                   # Nginx configuration
├── render.yaml                  # Render deployment config
└── package.json
```

## 🎨 UI Features

- **Weather-based Backgrounds:**
  - ❄️ Snow animation for snowy weather
  - 🌧️ Rain animation for rainy weather
  - ☀️ Sunny gradient for clear skies
  - ⛅ Cloudy effects for overcast conditions

- **Glassmorphism Effects:**
  - Frosted glass cards
  - Smooth transitions
  - Gradient overlays

- **Responsive Design:**
  - Mobile-first approach
  - Adaptive grid layouts
  - Touch-friendly interface

## 🔧 Build for Production

```bash
# Build the application
npm run build

# Output will be in dist/whether_app/browser/
```

## 📝 Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run unit tests
- `npm run watch` - Build and watch for changes

## 🌟 API Credits

Weather data provided by [WeatherAPI.com](https://www.weatherapi.com/)

## 📄 License

© 2025 Baha Eddine DRIDI. All rights reserved.

## 👨‍💻 Developer

**Baha Eddine DRIDI**  
Portfolio: [https://baha-porfolio.onrender.com](https://baha-porfolio.onrender.com)

---

Made with ❤️ using Angular and TailwindCSS
