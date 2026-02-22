# Mobile.bg Dark Theme — Browser Extension

A dark theme extension for [mobile.bg](https://www.mobile.bg) designed for **Brave** (and other Chromium-based browsers). Replaces the default light UI with a deep indigo/purple dark palette for comfortable browsing.

## Features

- **Full dark theme** covering all mobile.bg pages: search, search results, listing details, homepage, and more
- **Toggle on/off** via the extension popup with a single click
- **Persistent preference** — your choice is saved across sessions via `chrome.storage.local`
- **No white flash** — instant dark background injection before content renders
- **Manifest V3** compatible

## Installation

1. Open **Brave** (or Chrome/Edge) and navigate to `brave://extensions` (or `chrome://extensions`)
2. Enable **Developer mode** (toggle in the top-right corner)
3. Click **Load unpacked**
4. Select the `mobilebgblack` folder
5. The extension icon (moon crescent) will appear in the toolbar

## Usage

- Click the extension icon in the toolbar to open the popup
- Use the **toggle switch** to enable or disable the dark theme
- The preference is saved automatically

## Files

| File | Purpose |
|------|---------|
| `manifest.json` | Extension manifest (Manifest V3) |
| `content.js` | Content script — dynamically injects/removes the dark theme CSS |
| `darktheme.css` | All dark theme CSS rules (~1600+ lines, 50+ sections) |
| `popup.html` | Popup UI with toggle switch |
| `popup.js` | Popup logic — communicates with content script |
| `icons/` | Extension icons (16px, 48px, 128px) |

## Color Palette

| Variable | Color | Usage |
|----------|-------|-------|
| `--bg-base` | `#1a1a2e` | Deepest background |
| `--bg-card` | `#1e1e36` | Cards / boxes |
| `--bg-alt` | `#22223e` | Alternating rows |
| `--bg-input` | `#252547` | Inputs / interactive elements |
| `--bg-header` | `#16162b` | Header / footer |
| `--border` | `#2e2e50` | Borders |
| `--text` | `#e0e0e0` | Primary text |
| `--text-dim` | `#a0a0c0` | Secondary text |
| `--accent` | `#5c6bc0` | Primary accent |
| `--link` | `#64b5f6` | Links |
| `--price` | `#66bb6a` | Prices |
| `--title` | `#ce93d8` | Headings |

## Covered Pages & Elements

- **Header & navigation** menu
- **Search form** (advanced search with all dropdowns, custom brand/model selectors, fuel type radio buttons, feature checkboxes)
- **Search results** (listing cards, pagination, result info box)
- **Listing detail** (gallery, car params, tech data, extras, contact info, inquiry form, notes/ratings)
- **Homepage** (categories, brand list, news)
- **Forms & inputs** (all native selects, text inputs, textareas, buttons)
- **Custom dropdown overlays** (brand/model pickers with section headers and scrollable lists)
- **Footer, breadcrumbs, SEO links**
- **Popups & modals**

## License

MIT
