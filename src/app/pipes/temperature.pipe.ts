import { Pipe, PipeTransform } from '@angular/core';
import { TemperatureUnit } from '../models/weather.models';

@Pipe({
  name: 'temperature',
  standalone: true
})
export class TemperaturePipe implements PipeTransform {
  transform(value: number, unit: TemperatureUnit = 'C', showUnit: boolean = true): string {
    if (value === null || value === undefined) {
      return '--';
    }
    
    const roundedValue = Math.round(value);
    return showUnit ? `${roundedValue}°${unit}` : `${roundedValue}°`;
  }
}
