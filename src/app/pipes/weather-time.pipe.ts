import { Pipe, PipeTransform } from '@angular/core';

// Pipe to format weather timestamps
@Pipe({
  name: 'weatherTime',
  standalone: true
})
export class WeatherTimePipe implements PipeTransform {
  transform(value: string | undefined, format: 'hour' | 'day' | 'time' = 'hour'): string {
    if (!value) return '--';
    
    const date = new Date(value);
    
    switch (format) {
      case 'hour':
        return date.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });
      
      case 'day':
        return date.toLocaleDateString('en-US', { weekday: 'short' });
      
      case 'time':
        return date.toLocaleTimeString('en-US', { 
          hour: '2-digit', 
          minute: '2-digit',
          hour12: true 
        });
      
      default:
        return value;
    }
  }
}
