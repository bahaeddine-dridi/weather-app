import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CurrentWeather, TemperatureUnit } from '../../models/weather.models';
import { TemperaturePipe } from '../../pipes/temperature.pipe';

@Component({
  selector: 'app-current-weather',
  standalone: true,
  imports: [CommonModule, TemperaturePipe],
  templateUrl: './current-weather.component.html',
  styleUrl: './current-weather.component.scss'
})
export class CurrentWeatherComponent {
  @Input() current: CurrentWeather | null = null;
  @Input() locationName: string = '';
  @Input() temperatureUnit: TemperatureUnit = 'C';
  @Input() minTemp: number | undefined;
  @Input() maxTemp: number | undefined;

  getWeatherEmoji(text: string): string {
    const lowerText = text?.toLowerCase() || '';
    
    if (lowerText.includes('snow') || lowerText.includes('blizzard')) return '🌨️';
    if (lowerText.includes('rain') || lowerText.includes('shower') || lowerText.includes('drizzle')) return '🌧️';
    if (lowerText.includes('thunder') || lowerText.includes('storm')) return '⛈️';
    if (lowerText.includes('cloud') || lowerText.includes('overcast')) return '☁️';
    if (lowerText.includes('clear') || lowerText.includes('sunny')) return '☀️';
    if (lowerText.includes('partly')) return '⛅';
    if (lowerText.includes('fog') || lowerText.includes('mist')) return '🌫️';
    if (lowerText.includes('sleet')) return '🌨️';
    
    return '☁️';
  }

  getWeatherBackground(text: string): string {
    const lowerText = text?.toLowerCase() || '';
    
    if (lowerText.includes('snow') || lowerText.includes('blizzard')) return 'snow';
    if (lowerText.includes('rain') || lowerText.includes('drizzle')) return 'rain';
    if (lowerText.includes('thunder') || lowerText.includes('storm')) return 'storm';
    if (lowerText.includes('cloud') || lowerText.includes('overcast')) return 'cloudy';
    if (lowerText.includes('clear') || lowerText.includes('sunny')) return 'sunny';
    
    return 'default';
  }
  
  getTemperature(): number {
    if (!this.current) return 0;
    return this.temperatureUnit === 'C' ? this.current.temp_c : this.current.temp_f;
  }
  
  getFeelsLike(): number {
    if (!this.current) return 0;
    return this.temperatureUnit === 'C' ? this.current.feelslike_c : this.current.feelslike_f;
  }
}
