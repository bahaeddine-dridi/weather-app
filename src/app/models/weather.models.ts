// Weather data models for WeatherAPI.com
export interface CurrentWeather {
  temp_c: number;
  temp_f: number;
  feelslike_c: number;
  feelslike_f: number;
  condition: {
    text: string;
    icon: string;
    code: number;
  };
  wind_kph: number;
  wind_dir: string;
  wind_degree: number;
  pressure_mb: number;
  precip_mm: number;
  humidity: number;
  cloud: number;
  vis_km: number;
  uv: number;
}

export interface HourlyWeather {
  time_epoch: number;
  time: string;
  temp_c: number;
  temp_f: number;
  condition: {
    text: string;
    icon: string;
    code: number;
  };
  wind_kph: number;
  wind_dir: string;
  precip_mm: number;
  humidity: number;
  chance_of_rain: number;
  chance_of_snow: number;
}

export interface DailyWeather {
  date: string;
  date_epoch: number;
  day: {
    maxtemp_c: number;
    maxtemp_f: number;
    mintemp_c: number;
    mintemp_f: number;
    avgtemp_c: number;
    avgtemp_f: number;
    maxwind_kph: number;
    totalprecip_mm: number;
    avghumidity: number;
    condition: {
      text: string;
      icon: string;
      code: number;
    };
    uv: number;
    daily_chance_of_rain: number;
    daily_chance_of_snow: number;
  };
  astro: {
    sunrise: string;
    sunset: string;
    moonrise: string;
    moonset: string;
    moon_phase: string;
  };
  hour?: HourlyWeather[];
}

export interface WeatherResponse {
  location: {
    name: string;
    region: string;
    country: string;
    lat: number;
    lon: number;
    tz_id: string;
    localtime: string;
  };
  current: CurrentWeather;
  forecast?: {
    forecastday: DailyWeather[];
  };
}

export interface LocationSearchResult {
  id: number;
  name: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
  url: string;
}

export type TemperatureUnit = 'C' | 'F';

export interface WeatherState {
  current: CurrentWeather | null;
  hourly: HourlyWeather[];
  daily: DailyWeather[];
  location: {
    name: string;
    country: string;
    region: string;
  } | null;
  loading: boolean;
  error: string | null;
  temperatureUnit: TemperatureUnit;
}
