import type { ForecastData } from '@/types/forecast';

const API_BASE_URL = '/api/forecasts';

export async function saveForecast(forecastData: ForecastData) {
  try {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(forecastData),
    });

    if (!response.ok) {
      throw new Error('Failed to save forecast');
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error saving forecast:', error);
    throw error;
  }
}

export async function getForecasts() {
  try {
    const response = await fetch(API_BASE_URL);
    
    if (!response.ok) {
      throw new Error('Failed to fetch forecasts');
    }

    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error('Error fetching forecasts:', error);
    throw error;
  }
}

export async function getForecast(id: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch forecast');
    }

    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error('Error fetching forecast:', error);
    throw error;
  }
}

export async function updateForecast(id: string, forecastData: Partial<ForecastData>) {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(forecastData),
    });

    if (!response.ok) {
      throw new Error('Failed to update forecast');
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error updating forecast:', error);
    throw error;
  }
}

export async function deleteForecast(id: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to delete forecast');
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error deleting forecast:', error);
    throw error;
  }
} 