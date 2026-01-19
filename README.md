Ini adalah cetak biru (blueprint) lengkap untuk project "WFC Maps". Project ini dirancang dengan prinsip static-first untuk performa maksimal dan biaya mendekati nol.

## Project Overview: WFC Map (Open Source)

Platform pemetaan coffee shop yang dikurasi khusus untuk kebutuhan remote worker. Fokus utama bukan pada rasa kopi, melainkan pada produktivitas (kenyamanan meja, stabilitas internet, dan ketersediaan daya).

Core Features:

Map-Centric UI: Pencarian berbasis lokasi dan pergerakan peta.
WFC Attributes: Filter berdasarkan kecepatan WiFi, ukuran meja, dan tipe outdoor.
Crowdsourced Data: Kontribusi via GitHub/Git-CMS (Decap).
District-Based Loading: Data diunduh per kecamatan untuk menghemat kuota user.

## The "WFC-Map" Full Tech Stack

LayerTeknologiPeranRuntimeBunEksekusi script, manajemen paket, dan runner yang super cepat.FrameworkAstroStatic Site Generator (SSG) utama. Mengirimkan 0KB JS secara default.UI LibrarySvelte 5Interaktivitas peta dan filter dengan state management yang reaktif.StylingTailwind CSSStyling berbasis utility untuk desain responsif yang cepat.ComponentsShadcn-SvelteKomponen UI (dropdown, dialog, input) yang aksesibel dan estetik.Map EngineMapLibre GL JSRendering peta berbasis vektor yang ringan dan open source.Data LayerStatic JSONDatabase flat-file yang dibagi per wilayah (Kecamatan).CMSDecap / SveltiaDashboard admin berbasis Git. No Database, No SQL.DeploymentCloudflare PagesHosting statis gratis dengan CDN global (lebih baik dari VPS $5).📂 Directory Structure (Monorepo-ready)

```
Plaintex


├── src/

│   ├── components/

│   │   ├── ui/             <-- Shadcn-Svelte components

│   │   ├── Map.svelte      <-- Core MapLibre component

│   │   └── Sidebar.svelte  <-- Coffee shop details & Filter

│   ├── layouts/

│   │   └── Layout.astro

│   ├── pages/

│   │   └── index.astro     <-- Main Page

│   ├── lib/

│   │   └── utils.ts        <-- Helper functions

│   └── store/

│       └── mapStore.ts     <-- Global state (Svelte runes)

├── public/

│   └── data/

│       └── surabaya/

│           ├── gubeng.json

│           └── mulyorejo.json

├── content/                <-- Managed by Decap CMS

│   └── coffee-shops/

│       └── sub-gubeng-001.md

├── astro.config.mjs

└── tailwind.config.cjs
```

