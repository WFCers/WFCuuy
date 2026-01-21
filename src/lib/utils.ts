import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface Cafe {
  id: string;
  name: string;
  address: string;
  district: string;
  coordinates: [number, number]; // [lng, lat]
  image: string;
  wifiSpeed: number; // Mbps
  powerOutlets: 'none' | 'limited' | 'plentiful';
  tableSize: 'small' | 'medium' | 'large';
  noiseLevel: 'quiet' | 'moderate' | 'loud';
  outdoorArea: 'none' | 'available' | 'covered';
  priceIndex: number; // Hot Americano price in IDR
  openHour: string;
  closeHour: string;
  isOpenNow?: boolean;
}

export function calculateProductivityScore(cafe: Cafe): number {
  let score = 0;

  // WiFi: max 30 points
  if (cafe.wifiSpeed >= 50) score += 30;
  else if (cafe.wifiSpeed >= 20) score += 20;
  else if (cafe.wifiSpeed >= 10) score += 10;

  // Power outlets: max 25 points
  if (cafe.powerOutlets === 'plentiful') score += 25;
  else if (cafe.powerOutlets === 'limited') score += 12;

  // Table size: max 20 points
  if (cafe.tableSize === 'large') score += 20;
  else if (cafe.tableSize === 'medium') score += 12;
  else score += 5;

  // Noise level: max 15 points
  if (cafe.noiseLevel === 'quiet') score += 15;
  else if (cafe.noiseLevel === 'moderate') score += 10;
  else score += 3;

  // Outdoor area: max 10 points
  if (cafe.outdoorArea === 'covered') score += 10;
  else if (cafe.outdoorArea === 'available') score += 5;

  return Math.round(score / 10);
}

export function formatDistance(meters: number): string {
  if (meters < 1000) {
    return `${Math.round(meters)}m away`;
  }
  return `${(meters / 1000).toFixed(1)}km away`;
}

export function isOpenNow(openHour: string, closeHour: string): boolean {
  const now = new Date();
  const currentTime = now.getHours() * 60 + now.getMinutes();
  
  const [openH, openM] = openHour.split(':').map(Number);
  const [closeH, closeM] = closeHour.split(':').map(Number);
  
  const openTime = openH * 60 + openM;
  const closeTime = closeH * 60 + closeM;
  
  if (closeTime < openTime) {
    // Crosses midnight
    return currentTime >= openTime || currentTime <= closeTime;
  }
  
  return currentTime >= openTime && currentTime <= closeTime;
}

export function getOutletLabel(outlets: Cafe['powerOutlets']): string {
  switch (outlets) {
    case 'plentiful': return 'Many';
    case 'limited': return 'Few';
    case 'none': return 'None';
  }
}

export function getNoiseLabel(noise: Cafe['noiseLevel']): string {
  switch (noise) {
    case 'quiet': return 'Quiet';
    case 'moderate': return 'Moderate';
    case 'loud': return 'Loud';
  }
}
