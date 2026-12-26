<div align="center">

<!-- Header Banner (SVG works natively in GitHub READMEs) -->
<svg width="100%" height="180" viewBox="0 0 900 180" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="crtGlow" cx="72%" cy="45%" r="65%">
      <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.45"/>
      <stop offset="45%" stop-color="#34d399" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#0d0f12" stop-opacity="1"/>
    </radialGradient>
    <pattern id="dotMatrix" width="12" height="12" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="3" r="1.5" fill="#34d399" fill-opacity="0.45"/>
      <circle cx="9" cy="3" r="1.5" fill="#a78bfa" fill-opacity="0.45"/>
      <circle cx="6" cy="9" r="1.5" fill="#fb7185" fill-opacity="0.40"/>
    </pattern>
    <linearGradient id="borderGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#34d399"/>
      <stop offset="50%" stop-color="#a78bfa"/>
      <stop offset="100%" stop-color="#fb7185"/>
    </linearGradient>
  </defs>
  <rect width="900" height="180" rx="14" fill="#0d0f12"/>
  <rect width="900" height="180" rx="14" fill="url(#crtGlow)"/>
  <rect width="900" height="180" rx="14" fill="url(#dotMatrix)"/>
  <rect x="1" y="1" width="898" height="178" rx="13" fill="none" stroke="url(#borderGrad)" stroke-opacity="0.65" stroke-width="1.5"/>
  <text x="40" y="78" fill="#f3f4f6" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="700">
    Web Project Setup Guide
  </text>
  <text x="40" y="114" fill="#cbd5e1" font-family="system-ui, -apple-system, sans-serif" font-size="16">
    A small browser-based setup guide for contributors starting a web project or joining an existing one.
  </text>
  <rect x="40" y="132" width="132" height="28" rx="6" fill="#14181f" stroke="#34d399" stroke-opacity="0.7"/>
  <text x="106" y="151" text-anchor="middle" fill="#6ee7b7" font-family="ui-monospace, monospace" font-size="12" font-weight="600">
    MANUAL CHECKS
  </text>
  <rect x="184" y="132" width="136" height="28" rx="6" fill="#14181f" stroke="#a78bfa" stroke-opacity="0.7"/>
  <text x="252" y="151" text-anchor="middle" fill="#c4b5fd" font-family="ui-monospace, monospace" font-size="12" font-weight="600">
    ZERO BUILD STEP
  </text>
</svg>

<br/>

[![JavaScript](https://img.shields.io/badge/JavaScript-73.4%25-facc15?style=for-the-badge&logo=javascript&logoColor=111827)](.)
[![HTML](https://img.shields.io/badge/HTML-15.1%25-fb7185?style=for-the-badge&logo=html5&logoColor=111827)](.)
[![CSS](https://img.shields.io/badge/CSS-11.5%25-a78bfa?style=for-the-badge&logo=css3&logoColor=111827)](.)
[![Live Server](https://img.shields.io/badge/Run-index.html-34d399?style=for-the-badge&logo=googlechrome&logoColor=111827)](.)

</div>

---

## What it does

> [!TIP]
> **Contributor Checklist** — Built for speed with no bundler required.

| Feature | Status | Details |
| :--- | :---: | :--- |
| **Project Checklists** | `HTML/CSS/JS` & `JS/TS` | Offers a checklist for a basic HTML, CSS, and JavaScript site or a JavaScript/TypeScript app. |
| **Tool Selection** | `Editor + Browser` | Lets you choose a code editor and browser, then mark required tools as installed or uninstalled. |
| **Guided Help** | `Contextual` | Shows help text for tools marked uninstalled. |
| **Setup Flow** | `Ordered` | Provides an ordered guide for starting your own project or joining an existing project. |

> [!NOTE]
> Tool checks are manual in this first version. The page does not inspect software installed on your computer.

---

## Run locally

1. Open `index.html` in a browser.
2. Or open the folder in **Visual Studio Code** and use the **Live Server** extension.

> [!IMPORTANT]
> No package installation or build step is required.