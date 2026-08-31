# 🌹 3D Interactive Website Pitch for Rose Cafe Delhi

A modern, high-converting, 3D interactive website designed to pitch to the owner/management of **Rose Cafe (Saket, New Delhi)**.

---

## ⚖️ Legal & Trademark Compliance for Freelancers

> [!IMPORTANT]
> **Why Safe Demo Mode Exists:**
> When pitching speculatively to an existing brand without a signed contract, hosting or publishing a site using their exact trademarked name or logo can risk copyright/trademark infringement.
> 
> **How This Template Solves It:**
> 1. **Default Safe Mode:** The site loads under a generic luxury name: **"La Rose Cottage Cafe"**.
> 2. **Pitch Control Bar:** A sticky control bar at the very top of the page features a **1-Click Brand Toggle**:
>    - Click **"Switch to Client Brand (Rose Cafe)"** during your live presentation to instantly rebrand all headings, addresses, phone numbers, and badges to **Rose Cafe Delhi**.
>    - Click **"Switch to Safe Demo Brand"** when hosting publicly on your personal portfolio.

---

## 🚀 How to Run the Website Demo Locally

You can open `index.html` directly in any web browser or run a lightweight HTTP server:

```bash
# Option 1: Run via Node.js serve
npx serve /Users/milanjyotiray/rose-cafe-3d-pitch-website

# Option 2: Run via Python 3
python3 -m http.server 8000 --directory /Users/milanjyotiray/rose-cafe-3d-pitch-website
```

Then visit: `http://localhost:8000`

---

## 🎨 Pitch Strategy & Key Selling Points for Rose Cafe

When presenting to the client, highlight these modern features:

1. **Interactive 3D Three.js Visuals:**
   - Procedural 3D ceramic coffee cup with rising steam particles and floating 3D rose petals responding to cursor movement & scroll dynamics.
   - Shows the cafe is tech-forward, premium, and visually stunning.

2. **Pet-Friendly Showcase (🐾):**
   - Highlights Rose Cafe's popular pet-friendly garden courtyard, featuring special pet reservation requests (water bowl/treat check-box).

3. **Interactive Filterable Menu & Bestseller Badges:**
   - Customers can filter by Coffee & Teas, Italian Mains, Belgian Waffles, and Signature Espresso Cakes with price tags and dietary badges.

4. **1-Click Table Reservation Modal:**
   - Instant table booking form allowing guests to specify indoor vs outdoor garden patio, date, time, and guest count.

5. **Day / Night Aesthetic Vibe Switcher:**
   - Toggle between **Sunlit Garden Mode** (for brunch) and **Romantic Candlelit Evening Mode** (for dates/dinner).

---

## 🛠️ Stack & Technical Architecture

- **Frontend:** HTML5, Tailwind CSS (via CDN), JavaScript (ES6+)
- **3D Graphics:** **Three.js** (WebGL renderer, particle systems, procedural shaders)
- **Icons & Fonts:** Lucide Icons, Playfair Display & Plus Jakarta Sans Google Fonts
- **Config:** `config.js` controls all brand details, menu items, gallery images, and reviews.
