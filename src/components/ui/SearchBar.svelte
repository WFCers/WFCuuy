<script lang="ts">
    interface Props {
        onSearch?: (query: string) => void;
        onAreaChange?: (area: string) => void;
    }

    let { onSearch, onAreaChange }: Props = $props();

    let searchQuery = $state("");
    let isAreaOpen = $state(false);
    let selectedArea = $state("Gubeng");

    const areas = ["Gubeng", "Mulyorejo", "Sukolilo", "Rungkut", "Wonokromo"];

    function handleAreaSelect(area: string) {
        selectedArea = area;
        isAreaOpen = false;
        onAreaChange?.(area);
    }

    function handleSearch() {
        onSearch?.(searchQuery);
    }

    function handleKeydown(e: KeyboardEvent) {
        if (e.key === "Enter") {
            handleSearch();
        }
    }
</script>

<div class="search-bar">
    <div class="search-input-wrapper">
        <svg
            class="search-icon"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <circle
                cx="11"
                cy="11"
                r="7"
                stroke="currentColor"
                stroke-width="2"
            />
            <path
                d="M16 16L20 20"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
            />
        </svg>
        <input
            type="text"
            bind:value={searchQuery}
            oninput={handleSearch}
            onkeydown={handleKeydown}
            placeholder="Search cafes..."
            class="search-input"
        />
    </div>

    <div class="area-selector">
        <button class="area-button" onclick={() => (isAreaOpen = !isAreaOpen)}>
            <span class="area-label">{selectedArea}</span>
            <svg
                class="chevron"
                class:open={isAreaOpen}
                viewBox="0 0 24 24"
                fill="none"
            >
                <path
                    d="M6 9L12 15L18 9"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>
        </button>

        {#if isAreaOpen}
            <div class="area-dropdown">
                {#each areas as area}
                    <button
                        class="area-option"
                        class:selected={area === selectedArea}
                        onclick={() => handleAreaSelect(area)}
                    >
                        {area}
                    </button>
                {/each}
            </div>
        {/if}
    </div>
</div>

<style>
    .search-bar {
        position: absolute;
        top: 12px;
        left: 12px;
        right: 12px;
        z-index: 100;
        display: flex;
        align-items: center;
        gap: 6px;
        background: white;
        border-radius: 28px;
        padding: 6px 10px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);
    }

    .search-input-wrapper {
        flex: 1;
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
    }

    .search-icon {
        width: 18px;
        height: 18px;
        color: #10b981;
        flex-shrink: 0;
    }

    .search-input {
        flex: 1;
        min-width: 0;
        border: none;
        outline: none;
        font-size: 14px;
        color: #374151;
        background: transparent;
        font-family: "Inter", sans-serif;
    }

    .search-input::placeholder {
        color: #9ca3af;
    }

    .area-selector {
        position: relative;
        flex-shrink: 0;
    }

    .area-button {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 6px 10px;
        background: #f3f4f6;
        border: none;
        border-radius: 16px;
        font-size: 12px;
        font-weight: 500;
        color: #374151;
        cursor: pointer;
        transition: background 0.2s ease;
        font-family: "Inter", sans-serif;
        white-space: nowrap;
    }

    .area-button:hover {
        background: #e5e7eb;
    }

    .area-label {
        max-width: 70px;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    .chevron {
        width: 14px;
        height: 14px;
        transition: transform 0.2s ease;
        flex-shrink: 0;
    }

    .chevron.open {
        transform: rotate(180deg);
    }

    .area-dropdown {
        position: absolute;
        top: calc(100% + 8px);
        right: 0;
        min-width: 130px;
        background: white;
        border-radius: 12px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        overflow: hidden;
        animation: fadeIn 0.15s ease;
    }

    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(-8px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .area-option {
        width: 100%;
        padding: 10px 14px;
        text-align: left;
        border: none;
        background: transparent;
        font-size: 13px;
        color: #374151;
        cursor: pointer;
        transition: background 0.15s ease;
        font-family: "Inter", sans-serif;
    }

    .area-option:hover {
        background: #f3f4f6;
    }

    .area-option.selected {
        background: #ecfdf5;
        color: #10b981;
        font-weight: 500;
    }

    /* Mobile responsiveness for very small screens */
    @media (max-width: 375px) {
        .search-bar {
            top: 8px;
            left: 8px;
            right: 8px;
            padding: 5px 8px;
            gap: 4px;
        }

        .search-icon {
            width: 16px;
            height: 16px;
        }

        .search-input {
            font-size: 13px;
        }

        .area-button {
            padding: 5px 8px;
            font-size: 11px;
            gap: 2px;
        }

        .area-label {
            max-width: 55px;
        }

        .chevron {
            width: 12px;
            height: 12px;
        }
    }
</style>
