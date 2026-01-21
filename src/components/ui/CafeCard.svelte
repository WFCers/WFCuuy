<script lang="ts">
    import type { Cafe } from "../../lib/utils";
    import {
        calculateProductivityScore,
        getOutletLabel,
        getNoiseLabel,
    } from "../../lib/utils";

    interface Props {
        cafe: Cafe;
        onClose: () => void;
    }

    let { cafe, onClose }: Props = $props();

    let productivityScore = $derived(calculateProductivityScore(cafe));
    let isExpanded = $state(false);

    function handleDragStart(e: TouchEvent | MouseEvent) {
        // Simple close on swipe down logic
    }
</script>

<div
    class="card-overlay"
    onclick={onClose}
    role="button"
    tabindex="0"
    onkeydown={(e) => e.key === "Escape" && onClose()}
>
    <div
        class="cafe-card"
        class:expanded={isExpanded}
        onclick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
    >
        <div class="drag-handle"></div>

        <div class="card-image">
            <div
                class="image-placeholder"
                style="background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%);"
            >
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M17 8H19C20.1046 8 21 8.89543 21 10V10C21 11.1046 20.1046 12 19 12H17"
                        stroke="#10b981"
                        stroke-width="1.5"
                    />
                    <path
                        d="M3 8H17V14C17 16.2091 15.2091 18 13 18H7C4.79086 18 3 16.2091 3 14V8Z"
                        stroke="#10b981"
                        stroke-width="1.5"
                    />
                    <path
                        d="M6 8V6C6 4.89543 6.89543 4 8 4H12C13.1046 4 14 4.89543 14 6V8"
                        stroke="#10b981"
                        stroke-width="1.5"
                    />
                    <path
                        d="M5 21H15"
                        stroke="#10b981"
                        stroke-width="1.5"
                        stroke-linecap="round"
                    />
                </svg>
            </div>

            {#if cafe.isOpenNow}
                <div class="open-badge">
                    <span class="open-dot"></span>
                    Open Now
                </div>
            {/if}

            <button class="favorite-btn" aria-label="Add to favorites">
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M12 21C12 21 3 13.5 3 8.5C3 5.5 5.5 3 8.5 3C10.04 3 11.54 3.99 12 5C12.46 3.99 13.96 3 15.5 3C18.5 3 21 5.5 21 8.5C21 13.5 12 21 12 21Z"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                </svg>
            </button>
        </div>

        <div class="card-content">
            <div class="card-header">
                <div class="cafe-info">
                    <h2 class="cafe-name">{cafe.name}</h2>
                    <p class="cafe-location">
                        {cafe.district} • {cafe.address}
                    </p>
                </div>
                <div class="score-badge">
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                            fill="currentColor"
                        />
                    </svg>
                    <span>{productivityScore.toFixed(1)}</span>
                </div>
            </div>

            <div class="metrics-row">
                <div class="metric">
                    <div class="metric-icon speed">
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M12 3C7.03 3 3 7.03 3 12C3 16.97 7.03 21 12 21C16.97 21 21 16.97 21 12"
                                stroke="currentColor"
                                stroke-width="1.5"
                                stroke-linecap="round"
                            />
                            <path
                                d="M12 12L16 8"
                                stroke="currentColor"
                                stroke-width="1.5"
                                stroke-linecap="round"
                            />
                            <circle cx="12" cy="12" r="2" fill="currentColor" />
                            <path
                                d="M18 3L21 6"
                                stroke="currentColor"
                                stroke-width="1.5"
                                stroke-linecap="round"
                            />
                            <path
                                d="M21 3L18 6"
                                stroke="currentColor"
                                stroke-width="1.5"
                                stroke-linecap="round"
                            />
                        </svg>
                    </div>
                    <span class="metric-label">SPEED</span>
                    <span class="metric-value">{cafe.wifiSpeed} Mbps</span>
                </div>

                <div class="metric">
                    <div class="metric-icon plugs">
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M9 2V8"
                                stroke="currentColor"
                                stroke-width="1.5"
                                stroke-linecap="round"
                            />
                            <path
                                d="M15 2V8"
                                stroke="currentColor"
                                stroke-width="1.5"
                                stroke-linecap="round"
                            />
                            <path
                                d="M5 8H19V12C19 15.866 15.866 19 12 19C8.13401 19 5 15.866 5 12V8Z"
                                stroke="currentColor"
                                stroke-width="1.5"
                            />
                            <path
                                d="M12 19V22"
                                stroke="currentColor"
                                stroke-width="1.5"
                                stroke-linecap="round"
                            />
                        </svg>
                    </div>
                    <span class="metric-label">PLUGS</span>
                    <span class="metric-value"
                        >{getOutletLabel(cafe.powerOutlets)}</span
                    >
                </div>

                <div class="metric">
                    <div class="metric-icon noise">
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M11 5L6 9H2V15H6L11 19V5Z"
                                stroke="currentColor"
                                stroke-width="1.5"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            />
                            {#if cafe.noiseLevel === "quiet"}
                                <path
                                    d="M15.54 8.46C16.4774 9.39764 17.0039 10.6692 17.0039 11.995C17.0039 13.3208 16.4774 14.5924 15.54 15.53"
                                    stroke="currentColor"
                                    stroke-width="1.5"
                                    stroke-linecap="round"
                                />
                            {:else if cafe.noiseLevel === "moderate"}
                                <path
                                    d="M15.54 8.46C16.4774 9.39764 17.0039 10.6692 17.0039 11.995C17.0039 13.3208 16.4774 14.5924 15.54 15.53"
                                    stroke="currentColor"
                                    stroke-width="1.5"
                                    stroke-linecap="round"
                                />
                                <path
                                    d="M19.07 4.93C20.9447 6.80528 21.9979 9.34836 21.9979 12C21.9979 14.6516 20.9447 17.1947 19.07 19.07"
                                    stroke="currentColor"
                                    stroke-width="1.5"
                                    stroke-linecap="round"
                                />
                            {:else}
                                <path
                                    d="M15.54 8.46C16.4774 9.39764 17.0039 10.6692 17.0039 11.995C17.0039 13.3208 16.4774 14.5924 15.54 15.53"
                                    stroke="currentColor"
                                    stroke-width="1.5"
                                    stroke-linecap="round"
                                />
                                <path
                                    d="M19.07 4.93C20.9447 6.80528 21.9979 9.34836 21.9979 12C21.9979 14.6516 20.9447 17.1947 19.07 19.07"
                                    stroke="currentColor"
                                    stroke-width="1.5"
                                    stroke-linecap="round"
                                />
                            {/if}
                        </svg>
                    </div>
                    <span class="metric-label">NOISE</span>
                    <span class="metric-value"
                        >{getNoiseLabel(cafe.noiseLevel)}</span
                    >
                </div>
            </div>

            <div class="card-actions">
                <button class="view-details-btn">
                    View Details
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M5 12H19M19 12L12 5M19 12L12 19"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                    </svg>
                </button>
                <button class="directions-btn" aria-label="Get directions">
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M3 11L22 2L13 21L11 13L3 11Z"
                            stroke="currentColor"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                    </svg>
                </button>
            </div>
        </div>
    </div>
</div>

<style>
    .card-overlay {
        position: fixed;
        inset: 0;
        z-index: 200;
        display: flex;
        align-items: flex-end;
        background: rgba(0, 0, 0, 0.2);
        animation: fadeIn 0.2s ease;
    }

    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }

    .cafe-card {
        width: 100%;
        background: white;
        border-radius: 24px 24px 0 0;
        box-shadow: 0 -4px 30px rgba(0, 0, 0, 0.15);
        animation: slideUp 0.3s ease;
        max-height: 80vh;
        overflow: hidden;
    }

    @keyframes slideUp {
        from {
            transform: translateY(100%);
        }
        to {
            transform: translateY(0);
        }
    }

    .drag-handle {
        width: 40px;
        height: 4px;
        background: #d1d5db;
        border-radius: 2px;
        margin: 12px auto;
    }

    .card-image {
        position: relative;
        height: 160px;
        margin: 0 16px;
        border-radius: 16px;
        overflow: hidden;
    }

    .image-placeholder {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .image-placeholder svg {
        width: 48px;
        height: 48px;
    }

    .open-badge {
        position: absolute;
        top: 12px;
        left: 12px;
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 6px 12px;
        background: white;
        border-radius: 20px;
        font-size: 12px;
        font-weight: 600;
        color: #111827;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .open-dot {
        width: 8px;
        height: 8px;
        background: #10b981;
        border-radius: 50%;
    }

    .favorite-btn {
        position: absolute;
        top: 12px;
        right: 12px;
        width: 36px;
        height: 36px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(255, 255, 255, 0.9);
        border: none;
        border-radius: 50%;
        cursor: pointer;
        backdrop-filter: blur(8px);
        transition:
            transform 0.2s ease,
            background 0.2s ease;
    }

    .favorite-btn:hover {
        transform: scale(1.1);
        background: white;
    }

    .favorite-btn svg {
        width: 18px;
        height: 18px;
        color: #9ca3af;
    }

    .card-content {
        padding: 16px 20px 24px;
    }

    .card-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 16px;
    }

    .cafe-info {
        flex: 1;
    }

    .cafe-name {
        font-size: 20px;
        font-weight: 700;
        color: #111827;
        margin: 0 0 4px;
        font-family: "Inter", sans-serif;
    }

    .cafe-location {
        font-size: 13px;
        color: #6b7280;
        margin: 0;
        font-family: "Inter", sans-serif;
    }

    .score-badge {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 6px 10px;
        background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
        border-radius: 12px;
        font-size: 14px;
        font-weight: 700;
        color: #92400e;
    }

    .score-badge svg {
        width: 14px;
        height: 14px;
        color: #f59e0b;
    }

    .metrics-row {
        display: flex;
        gap: 12px;
        margin-bottom: 20px;
    }

    .metric {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 12px 8px;
        background: #f9fafb;
        border-radius: 16px;
    }

    .metric-icon {
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 12px;
        margin-bottom: 8px;
    }

    .metric-icon.speed {
        background: #dbeafe;
    }

    .metric-icon.speed svg {
        color: #3b82f6;
    }

    .metric-icon.plugs {
        background: #fef3c7;
    }

    .metric-icon.plugs svg {
        color: #f59e0b;
    }

    .metric-icon.noise {
        background: #ede9fe;
    }

    .metric-icon.noise svg {
        color: #8b5cf6;
    }

    .metric-icon svg {
        width: 20px;
        height: 20px;
    }

    .metric-label {
        font-size: 10px;
        font-weight: 600;
        color: #9ca3af;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        margin-bottom: 2px;
    }

    .metric-value {
        font-size: 13px;
        font-weight: 600;
        color: #374151;
    }

    .card-actions {
        display: flex;
        gap: 12px;
    }

    .view-details-btn {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 14px 24px;
        background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        border: none;
        border-radius: 16px;
        font-size: 15px;
        font-weight: 600;
        color: white;
        cursor: pointer;
        transition:
            transform 0.2s ease,
            box-shadow 0.2s ease;
        font-family: "Inter", sans-serif;
    }

    .view-details-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 16px rgba(16, 185, 129, 0.4);
    }

    .view-details-btn svg {
        width: 18px;
        height: 18px;
    }

    .directions-btn {
        width: 52px;
        height: 52px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #f3f4f6;
        border: none;
        border-radius: 16px;
        cursor: pointer;
        transition: background 0.2s ease;
    }

    .directions-btn:hover {
        background: #e5e7eb;
    }

    .directions-btn svg {
        width: 22px;
        height: 22px;
        color: #374151;
    }
</style>
