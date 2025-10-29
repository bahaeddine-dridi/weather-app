import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { 
  WeatherResponse, 
  CurrentWeather, 
  HourlyWeather, 
  DailyWeather,
  TemperatureUnit,
  WeatherState,
  LocationSearchResult
} from '../models/weather.models';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private apiUrl = environment.weatherApiUrl;
  private apiKey = environment.weatherApiKey;
  
  private weatherState = new BehaviorSubject<WeatherState>({
    current: null,
    hourly: [],
    daily: [],
    location: null,
    loading: false,
    error: null,
    temperatureUnit: 'C'
  });

  public weatherState$ = this.weatherState.asObservable();

  constructor(private http: HttpClient) {}

  /**
   * Get weather data for a specific location (forecast includes hourly data)
   */
  getWeatherByLocation(query: string): Observable<WeatherResponse> {
    this.setLoading(true);
    const url = `${this.apiUrl}/forecast.json?key=${this.apiKey}&q=${encodeURIComponent(query)}&days=7&aqi=no&alerts=no`;
    
    return this.http.get<WeatherResponse>(url).pipe(
      tap(data => {
        this.updateWeatherState(data);
        this.setLoading(false);
      }),
      catchError(this.handleError.bind(this))
    );
  }

  /**
   * Get weather by coordinates (for geolocation)
   */
  getWeatherByCoordinates(lat: number, lon: number): Observable<WeatherResponse> {
    this.setLoading(true);
    const query = `${lat},${lon}`;
    const url = `${this.apiUrl}/forecast.json?key=${this.apiKey}&q=${query}&days=7&aqi=no&alerts=no`;
    
    return this.http.get<WeatherResponse>(url).pipe(
      tap(data => {
        this.updateWeatherState(data);
        this.setLoading(false);
      }),
      catchError(this.handleError.bind(this))
    );
  }

  /**
   * Search for cities/locations
   */
  searchLocations(query: string): Observable<LocationSearchResult[]> {
    if (!query || query.length < 2) {
      return new Observable(observer => {
        observer.next([]);
        observer.complete();
      });
    }
    
    const url = `${this.apiUrl}/search.json?key=${this.apiKey}&q=${encodeURIComponent(query)}`;
    
    return this.http.get<LocationSearchResult[]>(url).pipe(
      catchError(() => {
        return new Observable<LocationSearchResult[]>(observer => {
          observer.next([]);
          observer.complete();
        });
      })
    );
  }

  /**
   * Get user's current location using browser geolocation
   */
  getCurrentLocation(): Promise<GeolocationPosition> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported by your browser'));
      } else {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      }
    });
  }

  /**
   * Toggle temperature unit between Celsius and Fahrenheit
   */
  toggleTemperatureUnit(): void {
    const currentState = this.weatherState.value;
    const newUnit: TemperatureUnit = currentState.temperatureUnit === 'C' ? 'F' : 'C';
    this.weatherState.next({
      ...currentState,
      temperatureUnit: newUnit
    });
  }

  /**
   * Get current temperature unit
   */
  getTemperatureUnit(): TemperatureUnit {
    return this.weatherState.value.temperatureUnit;
  }

  /**
   * Get weather icon emoji based on condition code
   */
  getWeatherIcon(code: number): string {
    // WeatherAPI.com condition codes
    const iconMap: { [key: number]: string } = {
      1000: '☀️',  // Sunny/Clear
      1003: '🌤️',  // Partly cloudy
      1006: '☁️',  // Cloudy
      1009: '☁️',  // Overcast
      1030: '🌫️',  // Mist
      1063: '🌦️',  // Patchy rain possible
      1066: '🌨️',  // Patchy snow possible
      1069: '🌨️',  // Patchy sleet possible
      1072: '🌧️',  // Patchy freezing drizzle
      1087: '⛈️',  // Thundery outbreaks
      1114: '🌨️',  // Blowing snow
      1117: '🌨️',  // Blizzard
      1135: '🌫️',  // Fog
      1147: '🌫️',  // Freezing fog
      1150: '🌧️',  // Patchy light drizzle
      1153: '🌧️',  // Light drizzle
      1168: '🌧️',  // Freezing drizzle
      1171: '🌧️',  // Heavy freezing drizzle
      1180: '🌦️',  // Patchy light rain
      1183: '🌧️',  // Light rain
      1186: '🌧️',  // Moderate rain at times
      1189: '🌧️',  // Moderate rain
      1192: '🌧️',  // Heavy rain at times
      1195: '🌧️',  // Heavy rain
      1198: '🌧️',  // Light freezing rain
      1201: '🌧️',  // Moderate or heavy freezing rain
      1204: '🌨️',  // Light sleet
      1207: '🌨️',  // Moderate or heavy sleet
      1210: '🌨️',  // Patchy light snow
      1213: '🌨️',  // Light snow
      1216: '🌨️',  // Patchy moderate snow
      1219: '🌨️',  // Moderate snow
      1222: '🌨️',  // Patchy heavy snow
      1225: '🌨️',  // Heavy snow
      1237: '🌨️',  // Ice pellets
      1240: '🌦️',  // Light rain shower
      1243: '🌧️',  // Moderate or heavy rain shower
      1246: '🌧️',  // Torrential rain shower
      1249: '🌨️',  // Light sleet showers
      1252: '�️',  // Moderate or heavy sleet showers
      1255: '🌨️',  // Light snow showers
      1258: '🌨️',  // Moderate or heavy snow showers
      1261: '�️',  // Light showers of ice pellets
      1264: '🌨️',  // Moderate or heavy showers of ice pellets
      1273: '⛈️',  // Patchy light rain with thunder
      1276: '⛈️',  // Moderate or heavy rain with thunder
      1279: '⛈️',  // Patchy light snow with thunder
      1282: '⛈️',  // Moderate or heavy snow with thunder
    };
    
    return iconMap[code] || '☁️';
  }

  private updateWeatherState(data: WeatherResponse): void {
    const currentState = this.weatherState.value;
    
    // Extract hourly data from forecast
    const hourlyData: HourlyWeather[] = [];
    if (data.forecast?.forecastday) {
      data.forecast.forecastday.forEach(day => {
        if (day.hour) {
          hourlyData.push(...day.hour);
        }
      });
    }
    
    this.weatherState.next({
      ...currentState,
      current: data.current,
      hourly: hourlyData.slice(0, 24), // Next 24 hours
      daily: data.forecast?.forecastday || [],
      location: {
        name: data.location.name,
        country: data.location.country,
        region: data.location.region
      },
      error: null
    });
  }

  private setLoading(loading: boolean): void {
    const currentState = this.weatherState.value;
    this.weatherState.next({
      ...currentState,
      loading
    });
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An error occurred while fetching weather data';
    
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      if (error.status === 0) {
        errorMessage = 'No internet connection. Please check your network.';
      } else if (error.status === 401 || error.status === 403) {
        errorMessage = 'Invalid API key. Please check your configuration.';
      } else if (error.status === 400) {
        errorMessage = 'Invalid location. Please try a different search.';
      } else {
        errorMessage = `Server error (${error.status}): ${error.message}`;
      }
    }
    
    const currentState = this.weatherState.value;
    this.weatherState.next({
      ...currentState,
      loading: false,
      error: errorMessage
    });
    
    return throwError(() => new Error(errorMessage));
  }
}
