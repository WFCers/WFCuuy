<script lang="ts">
  import {
    MapLibre,
    Marker,
    Popup,
    NavigationControl,
    GeolocateControl,
  } from "svelte-maplibre";
  import { onMount } from "svelte";
  import type { Cafe } from "../../lib/utils";
  import { calculateProductivityScore, isOpenNow } from "../../lib/utils";
  import CafeCard from "../ui/CafeCard.svelte";
  import SearchBar from "../ui/SearchBar.svelte";

  let cafes = $state<Cafe[]>([]);
  let selectedCafe = $state<Cafe | null>(null);
  let isCardOpen = $state(false);
  let mapReady = $state(false);

  const SURABAYA_CENTER: [number, number] = [112.7521, -7.2575];
  const INITIAL_ZOOM = 13;

  // Free OpenStreetMap-based tile style
  const MAP_STYLE =
    "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json";

  onMount(async () => {
    try {
      const response = await fetch("/data/surabaya/gubeng.json");
      const data = await response.json();
      cafes = data.cafes.map((cafe: Cafe) => ({
        ...cafe,
        isOpenNow: isOpenNow(cafe.openHour, cafe.closeHour),
      }));
    } catch (error) {
      console.error("Failed to load cafe data:", error);
    }
  });

  function handleMarkerClick(cafe: Cafe) {
    selectedCafe = cafe;
    isCardOpen = true;
  }

  function handleCloseCard() {
    isCardOpen = false;
    selectedCafe = null;
  }

  function getMarkerColor(cafe: Cafe): string {
    const score = calculateProductivityScore(cafe);
    if (score >= 8) return "#10b981"; // Green - excellent
    if (score >= 6) return "#3b82f6"; // Blue - good
    if (score >= 4) return "#f59e0b"; // Amber - moderate
    return "#ef4444"; // Red - low
  }

  // Search functionality
  let searchQuery = $state("");

  function handleSearch(query: string) {
    searchQuery = query.toLowerCase();
  }

  function handleAreaChange(area: string) {
    console.log("Area changed to:", area);
  }

  // Filter cafes based on search query
  let filteredCafes = $derived(
    searchQuery
      ? cafes.filter(
          (cafe) =>
            cafe.name.toLowerCase().includes(searchQuery) ||
            cafe.address.toLowerCase().includes(searchQuery),
        )
      : cafes,
  );
</script>

<div class="map-container">
  <SearchBar onSearch={handleSearch} onAreaChange={handleAreaChange} />

  <MapLibre
    style={MAP_STYLE}
    center={SURABAYA_CENTER}
    zoom={INITIAL_ZOOM}
    class="map"
    attributionControl={false}
    onload={() => (mapReady = true)}
  >
    <NavigationControl position="bottom-right" />
    <GeolocateControl position="bottom-right" />

    {#if mapReady}
      {#each filteredCafes as cafe (cafe.id)}
        <Marker
          lngLat={cafe.coordinates}
          onclick={() => handleMarkerClick(cafe)}
        >
          <div
            class="marker"
            style="--marker-color: {getMarkerColor(cafe)}"
            class:selected={selectedCafe?.id === cafe.id}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8.5 7.5C8.5 5.01472 10.5147 3 13 3C15.4853 3 17.5 5.01472 17.5 7.5C17.5 9.98528 15.4853 12 13 12"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
              />
              <path
                d="M4 7C4 7 4 9 4 11C4 13.5 6 15 9.5 15L10 21H3C3 21 3 14 3 12C3 10 4 7 4 7Z"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M10 7H4"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
              />
              <circle
                cx="17"
                cy="5"
                r="2"
                fill="#fbbf24"
                stroke="currentColor"
                stroke-width="1"
              />
            </svg>
            {#if cafe.powerOutlets === "plentiful"}
              <span class="power-indicator">⚡</span>
            {/if}
          </div>
        </Marker>
      {/each}
    {/if}
  </MapLibre>

  {#if isCardOpen && selectedCafe}
    <CafeCard cafe={selectedCafe} onClose={handleCloseCard} />
  {/if}
</div>

<style>
  .map-container {
    position: relative;
    width: 100%;
    height: 100dvh;
    overflow: hidden;
  }

  :global(.map) {
    width: 100%;
    height: 100%;
  }

  .marker {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    background: var(--marker-color, #10b981);
    border: 3px solid white;
    border-radius: 50%;
    cursor: pointer;
    transition:
      transform 0.2s ease,
      box-shadow 0.2s ease;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    position: relative;
  }

  .marker:hover,
  .marker.selected {
    transform: scale(1.15);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
    z-index: 10;
  }

  .marker svg {
    width: 24px;
    height: 24px;
    color: white;
  }

  .power-indicator {
    position: absolute;
    top: -4px;
    right: -4px;
    font-size: 12px;
    background: white;
    border-radius: 50%;
    width: 18px;
    height: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  }
</style>
