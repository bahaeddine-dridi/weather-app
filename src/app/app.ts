import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { WeatherService } from './services/weather.service';
import { SearchBarComponent } from './components/search-bar/search-bar.component';
import { CurrentWeatherComponent } from './components/current-weather/current-weather.component';
import { HourlyForecastComponent } from './components/hourly-forecast/hourly-forecast.component';
import { DailyForecastComponent } from './components/daily-forecast/daily-forecast.component';
import { WeatherDetailsComponent } from './components/weather-details/weather-details.component';
import { WeatherState } from './models/weather.models';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    HttpClientModule,
    SearchBarComponent,
    CurrentWeatherComponent,
    HourlyForecastComponent,
    DailyForecastComponent,
    WeatherDetailsComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent implements OnInit {
  weatherState: WeatherState = {
    current: null,
    hourly: [],
    daily: [],
    location: null,
    loading: false,
    error: null,
    temperatureUnit: 'C'
  };

  currentYear = new Date().getFullYear();

  constructor(private weatherService: WeatherService) {}

  ngOnInit(): void {
    // Subscribe to weather state changes
    this.weatherService.weatherState$.subscribe(state => {
      this.weatherState = state;
    });

    // Try to get user's location on startup
    this.loadWeatherByGeolocation();
  }

  loadWeatherByGeolocation(): void {
    this.weatherService.getCurrentLocation()
      .then(position => {
        this.weatherService.getWeatherByCoordinates(
          position.coords.latitude,
          position.coords.longitude
        ).subscribe({
          error: (error) => {
            console.error('Error fetching weather:', error);
            // Fallback to a default location
            this.loadDefaultLocation();
          }
        });
      })
      .catch(() => {
        // Geolocation failed, load default location
        this.loadDefaultLocation();
      });
  }

  loadDefaultLocation(): void {
    // Default to London
    this.onLocationSelected('London, UK');
  }

  onLocationSelected(query: string): void {
    this.weatherService.getWeatherByLocation(query).subscribe({
      error: (error) => {
        console.error('Error fetching weather:', error);
      }
    });
  }

  toggleTemperatureUnit(): void {
    this.weatherService.toggleTemperatureUnit();
  }

  retryLoadWeather(): void {
    if (this.weatherState.location) {
      this.onLocationSelected(`${this.weatherState.location.name}, ${this.weatherState.location.country}`);
    } else {
      this.loadWeatherByGeolocation();
    }
  }
}
