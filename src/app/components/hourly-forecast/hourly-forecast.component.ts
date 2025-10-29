import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HourlyWeather, TemperatureUnit } from '../../models/weather.models';
import { TemperaturePipe } from '../../pipes/temperature.pipe';
import { WeatherTimePipe } from '../../pipes/weather-time.pipe';

@Component({
  selector: 'app-hourly-forecast',
  standalone: true,
  imports: [CommonModule, TemperaturePipe, WeatherTimePipe],
  templateUrl: './hourly-forecast.component.html',
  styleUrl: './hourly-forecast.component.scss'
})
export class HourlyForecastComponent {
  @Input() hourlyData: HourlyWeather[] = [];
  @Input() temperatureUnit: TemperatureUnit = 'C';

  getWeatherEmoji(text: string): string {
    const lowerText = text?.toLowerCase() || '';
    
    if (lowerText.includes('snow') || lowerText.includes('blizzard')) return '🌨️';
    if (lowerText.includes('rain') || lowerText.includes('shower') || lowerText.includes('drizzle')) return '🌧️';
    if (lowerText.includes('thunder') || lowerText.includes('storm')) return '⛈️';
    if (lowerText.includes('cloud') || lowerText.includes('overcast')) return '☁️';
    if (lowerText.includes('clear') || lowerText.includes('sunny')) return '☀️';
    if (lowerText.includes('partly')) return '⛅';
    if (lowerText.includes('fog') || lowerText.includes('mist')) return '🌫️';
    
    return '☁️';
  }

  get displayHours(): HourlyWeather[] {
    // Get current time
    const now = new Date();
    // Filter to show only future hours and limit to 24
    return this.hourlyData
      .filter(hour => new Date(hour.time).getTime() >= now.getTime())
      .slice(0, 24);
  }
  
  getTemperature(hour: HourlyWeather): number {
    return this.temperatureUnit === 'C' ? hour.temp_c : hour.temp_f;
  }
}
