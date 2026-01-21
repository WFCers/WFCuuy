import type { Cafe } from '../utils';

// Using Svelte 5 runes for state management
let selectedCafe = $state<Cafe | null>(null);
let cafes = $state<Cafe[]>([]);
let currentDistrict = $state<string>('all');
let isCardOpen = $state<boolean>(false);

export function getSelectedCafe() {
  return selectedCafe;
}

export function setSelectedCafe(cafe: Cafe | null) {
  selectedCafe = cafe;
  isCardOpen = cafe !== null;
}

export function getCafes() {
  return cafes;
}

export function setCafes(newCafes: Cafe[]) {
  cafes = newCafes;
}

export function getCurrentDistrict() {
  return currentDistrict;
}

export function setCurrentDistrict(district: string) {
  currentDistrict = district;
}

export function getIsCardOpen() {
  return isCardOpen;
}

export function setIsCardOpen(open: boolean) {
  isCardOpen = open;
  if (!open) {
    selectedCafe = null;
  }
}
