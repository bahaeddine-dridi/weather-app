import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DailyWeather, TemperatureUnit } from '../../models/weather.models';
import { TemperaturePipe } from '../../pipes/temperature.pipe';
import { WeatherTimePipe } from '../../pipes/weather-time.pipe';

@Component({
  selector: 'app-daily-forecast',
  standalone: true,
  imports: [CommonModule, TemperaturePipe, WeatherTimePipe],
  templateUrl: './daily-forecast.component.html',
  styleUrl: './daily-forecast.component.scss'
})
export class DailyForecastComponent {
  @Input() dailyData: DailyWeather[] = [];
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

  get displayDays(): DailyWeather[] {
    return this.dailyData.slice(0, 7); // Show next 7 days
  }
  
  getMaxTemp(day: DailyWeather): number {
    return this.temperatureUnit === 'C' ? day.day.maxtemp_c : day.day.maxtemp_f;
  }
  
  getMinTemp(day: DailyWeather): number {
    return this.temperatureUnit === 'C' ? day.day.mintemp_c : day.day.mintemp_f;
  }
}
