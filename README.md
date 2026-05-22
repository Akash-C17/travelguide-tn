# TamilNadu Guide — Temples, Monuments & Memorials

[![Live Site](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-ff7e01?style=for-the-badge)](https://akash-c17.github.io/travelguide-tn/)
[![React](https://img.shields.io/badge/React-18.2-61dafb?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.2-7952b3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)

A dedicated **Tamil Nadu Heritage & Tour Guiding** web application showcasing sacred Dravidian temples, UNESCO World Heritage stone monuments, and iconic coastal and literary memorials across Tamil Nadu.

**Live Website:** https://akash-c17.github.io/travelguide-tn/

---

## About the Project

**TamilNadu Guide** is designed as an interactive regional tour-guiding platform for travelers exploring Tamil Nadu's architectural and cultural heritage. Instead of generic destination listings, every tour card, itinerary overview, travel guide article, gallery frame, and FAQ entry focuses on real historical sites across Tamil Nadu—complete with visiting hours, best travel seasons, district metadata, INR (`₹`) guide pricing, and curated highlights.

The application runs **fully standalone out-of-the-box** using rich local datasets and authentic landmark photography, while still supporting an optional REST API backend via `REACT_APP_BASE_URL`.

---

## Covered Tamil Nadu Destinations

| # | Landmark / Tour | Category | City / District | Duration |
|---|---|---|---|---|
| 01 | Meenakshi Amman Temple Heritage Walk | Temple | Madurai | Half Day (5 hrs) |
| 02 | Brihadeeswarar Big Temple (UNESCO) Tour | Temple | Thanjavur | Full Day (7 hrs) |
| 03 | Mahabalipuram Shore Temple & Stone Monuments | Monument | Mamallapuram (Chengalpattu) | Full Day (8 hrs) |
| 04 | Vivekananda Rock Memorial & Triveni Sangam | Memorial | Kanyakumari | Full Day (8 hrs) |
| 05 | Ramanathaswamy Temple & Dhanushkodi Trail | Temple | Rameswaram (Ramanathapuram) | Full Day (9 hrs) |
| 06 | Pancha Rathas Monolithic Monuments Tour | Monument | Mamallapuram (Chengalpattu) | Half Day (4 hrs) |
| 07 | Valluvar Kottam Chariot Memorial Tour | Memorial | Chennai | Half Day (4 hrs) |
| 08 | Kapaleeshwarar Temple & Mylapore Cultural Walk | Temple | Chennai | Half Day (4 hrs) |
| 09 | Gingee Fort — The Troy of the East | Monument | Gingee (Villupuram) | Full Day (7 hrs) |
| 10 | Thiruvalluvar Statue & Kanyakumari Memorials | Memorial | Kanyakumari | Half Day (5 hrs) |
| 11 | Tiruchirappalli Rockfort & Srirangam Monument Trail | Monument | Tiruchirappalli | Full Day (8 hrs) |
| 12 | Thillai Nataraja Temple Cosmic Architecture Tour | Temple | Chidambaram (Cuddalore) | Half Day (5 hrs) |

---

## Key Features

- **Category Filtering:** Browse all sites or filter directly by **Temples**, **Monuments**, or **Memorials** on the Tours page.
- **Destination & Distance Search:** Search by city, district, landmark title, or category alongside maximum distance from Chennai and group size.
- **Rich Tour Guide Details:** Each tour page displays visiting hours, best season, district info, key architectural highlights, traveler reviews, and an interactive **₹ INR Booking Estimator** (with 5% heritage guide tax calculation).
- **Travel Guides (Blogs) & Comments:** 7 in-depth articles covering Madurai gopurams, Chola granite engineering, Pallava bas-reliefs, Kanyakumari memorials, Rameswaram corridors, Valluvar Kottam, and Chettinad mansions.
- **Masonry Photo Gallery:** Captioned gallery featuring 9 iconic Tamil Nadu temples, monuments, and memorials.
- **Tamil Nadu Travel FAQ & Inquiry Desk:** Answers on temple dress codes, seasonal timing (Oct–Mar), ASI passes, and Kanyakumari ferry schedules.
- **Offline-First Resilience:** Smart data hook (`useFetch`) and local fallbacks for search, booking, reviews, comments, and authentication when no backend server is attached.

---

## Project Structure

```text
travelguide-tn/
├── .github/workflows/deploy.yml   # CI/CD workflow for GitHub Pages (Node 20)
├── public/
│   ├── index.html                 # App metadata & title
│   ├── manifest.json              # PWA manifest
│   └── tour-images/               # Static tour landmark photos
└── src/
    ├── assets/
    │   ├── data/
    │   │   ├── tours.js           # 12 Tamil Nadu guided tours dataset
    │   │   ├── tours.json         # JSON export of tour listings
    │   │   └── blogs.js           # 7 Tamil Nadu heritage guide articles
    │   └── images/                # Landmark photography & brand logos
    ├── Components/
    │   ├── Booking/               # Interactive INR booking & tax calculator
    │   ├── FeaturedBlogs.jsx/     # Featured travel guides grid
    │   ├── FeaturedTours/         # Featured Tamil Nadu tours grid
    │   ├── Footer/                # Navigation & Chennai guide desk info
    │   ├── Header/                # Responsive sticky navbar & auth controls
    │   ├── Image-gallery/         # Captioned masonry gallery
    │   ├── Layout/                # Shared page shell
    │   └── Testimonials/          # Traveler reviews carousel
    ├── Pages/                     # Home, About, Tours, TourDetails, Gallery, Blogs, Contact, etc.
    ├── Router/                    # Application routes
    ├── Services/                  # Tour guiding service cards
    ├── Shared/                    # SearchBar, TourCard, BlogCard, FAQ, Newsletter
    ├── context/                   # AuthContext with localStorage persistence
    ├── hooks/                     # useFetch with automatic local dataset fallback
    └── utils/                     # Rating calculator, API config, scroll helper
```

---

## Tech Stack

- **Frontend:** React 18, React Router DOM (`HashRouter`), Bootstrap 5, Reactstrap
- **UI & Media:** Remix Icons, React Slick, Slick Carousel, React Responsive Masonry
- **Networking & Hosting:** Axios, Express static server (`server.js`), GitHub Pages (`gh-pages`)

---

## Getting Started

### Prerequisites

- Node.js 18+ or 20 LTS
- npm or yarn

### Run Locally

```bash
git clone https://github.com/Akash-C17/travelguide-tn.git
cd travelguide-tn
npm install
npm run serve
```

Open http://localhost:3000 in your browser.

### Optional Backend Configuration

Create a `.env` file (see `.env.example`) if connecting a custom backend API:

```env
REACT_APP_BASE_URL=http://localhost:4000/api/v1
```

### Build & Deploy to GitHub Pages

```bash
npm run build
npm run deploy
```

---

## Credits

- Base MERN frontend scaffold adapted from [shuence/TravelWorld](https://github.com/shuence/TravelWorld).
- Tamil Nadu temple, monument, and memorial photographs sourced via Wikimedia Commons / Wikipedia open media.
