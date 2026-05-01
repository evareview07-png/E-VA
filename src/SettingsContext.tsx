import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Country, Currency } from './types';

interface SettingsContextType {
  country: Country;
  currency: Currency;
  city: string | null;
  region: string | null;
  setCountry: (c: Country) => void;
  setCurrency: (c: Currency) => void;
  requestLocation: () => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [country, setCountry] = useState<Country>('IN');
  const [currency, setCurrency] = useState<Currency>('INR');
  const [city, setCity] = useState<string | null>(null);
  const [region, setRegion] = useState<string | null>(null);

  const requestLocation = async () => {
    if (!navigator.geolocation) {
      console.error('Geolocation is not supported by your browser');
      return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {
      try {
        const { latitude, longitude } = position.coords;
        // Simple reverse geocoding using a free service or placeholder
        // For this app, we will mock the geocoding if it's a demo, or use a fetch
        const response = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`);
        const data = await response.json();
        
        if (data.city) setCity(data.city);
        if (data.principalSubdivision) setRegion(data.principalSubdivision);
        
        // Auto-update country if detected
        if (data.countryCode === 'IN') updateCountry('IN');
        else if (data.countryCode === 'US') updateCountry('US');
        else if (data.countryCode === 'GB') updateCountry('UK');
      } catch (error) {
        console.error('Error fetching location data:', error);
      }
    }, (error) => {
      console.error('Geolocation error:', error);
    });
  };

  const updateCountry = (c: Country) => {
    setCountry(c);
    if (c === 'IN') setCurrency('INR');
    if (c === 'US') setCurrency('USD');
    if (c === 'UK') setCurrency('GBP');
  };

  return (
    <SettingsContext.Provider value={{ 
      country, 
      currency, 
      city, 
      region, 
      setCountry: updateCountry, 
      setCurrency,
      requestLocation
    }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within a SettingsProvider');
  return context;
}
