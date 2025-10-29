import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService } from '../../services/weather.service';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.scss'
})
export class SearchBarComponent {
  @Output() locationSelected = new EventEmitter<string>();
  
  searchQuery = '';
  searchResults: any[] = [];
  showResults = false;
  isSearching = false;

  constructor(private weatherService: WeatherService) {}

  onSearchInput(): void {
    if (this.searchQuery.length < 2) {
      this.searchResults = [];
      this.showResults = false;
      return;
    }

    this.isSearching = true;
    this.weatherService.searchLocations(this.searchQuery).subscribe({
      next: (results) => {
        this.searchResults = results;
        this.showResults = results.length > 0;
        this.isSearching = false;
      },
      error: () => {
        this.isSearching = false;
        this.searchResults = [];
      }
    });
  }

  selectLocation(result: any): void {
    const query = `${result.name}, ${result.country}`;
    this.searchQuery = query;
    this.showResults = false;
    this.locationSelected.emit(query);
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.searchResults = [];
    this.showResults = false;
  }

  onBlur(): void {
    // Delay to allow click on results
    setTimeout(() => {
      this.showResults = false;
    }, 200);
  }
}
