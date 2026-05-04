# SkillSphere 🎓

An online learning platform built with **Next.js 14 App Router**, **BetterAuth**, **MongoDB**, **Tailwind CSS**, **DaisyUI**, and **Swiper.js**.

---

## ✅ Features Implemented

### Core Pages
| Route | Description | Protected |
|-------|-------------|-----------|
| `/` | Home with Hero Slider, Popular Courses, Tips, Instructors, Trending | No |
| `/courses` | All Courses with search & filter | No |
| `/courses/[id]` | Course Details with curriculum | **Yes** |
| `/login` | Email/password + Google OAuth login | No |
| `/register` | User registration with photo URL | No |
| `/my-profile` | View profile, stats | **Yes** |
| `/my-profile/edit` | Update name & image URL | **Yes** |

### Features
- ✅ **Hero Slider** — Swiper.js with autoplay + fade effect
- ✅ **Popular Courses** — Top 3 by rating
- ✅ **All Courses** — 6 courses with search by title, category & level filters
- ✅ **Course Details** — Full info + curriculum list (protected)
- ✅ **BetterAuth** — Email/password + Google OAuth
- ✅ **My Profile** — View logged-in user data
- ✅ **Update Profile** — Name & image URL (BetterAuth `updateUser`)
- ✅ **Trending Courses** — Extra section on homepage
- ✅ **Toast Notifications** — react-hot-toast
- ✅ **Loading States** — Spinner on data fetch / auth check
- ✅ **Not Found Page** — Custom 404
- ✅ **Navbar** — Auth-aware with avatar + dropdown
- ✅ **Footer** — Contact, social, legal links
- ✅ **Middleware** — Redirects unauthenticated users to `/login`
- ✅ **MongoDB** — User/session storage via BetterAuth adapter

---

## 🚀 Getting Started

### 1. Clone & Install

```bash
git clone <your-repo>
cd skillsphere
npm install
```

### 2. Set Up Environment Variables

Copy the example file and fill in your values:

```bash
cp .env.local.example .env.local
```

You need:
- **MongoDB URI** — [MongoDB Atlas](https://cloud.mongodb.com) (free tier)
- **BetterAuth Secret** — Run `openssl rand -base64 32`
- **Google OAuth credentials** — [Google Cloud Console](https://console.cloud.google.com)

### 3. Set Up Google OAuth (for social login)

1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create a new project → Enable **Google+ API** / **OAuth consent screen**
3. Create **OAuth 2.0 Client ID** (Web application)
4. Add Authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
5. Copy Client ID + Secret to `.env.local`

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

---

## 📁 Project Structure

```
skillsphere/
├── app/
│   ├── layout.jsx              # Root layout (Navbar + Footer)
│   ├── page.js                # Home page
│   ├── not-found.jsx           # 404 page
│   ├── globals.css            # Tailwind + global styles
│   ├── courses/
│   │   ├── page.js            # All courses (with search)
│   │   └── [id]/page.js       # Course details (protected)
│   ├── login/page.js          # Login page
│   ├── register/page.js       # Register page
│   ├── my-profile/
│   │   ├── page.js            # Profile page (protected)
│   │   └── edit/page.js       # Update profile (protected)
│   └── api/auth/[...all]/
│       └── route.js           # BetterAuth API handler
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── courses/
│   │   └── CourseCard.jsx
│   └── home/
│       └── HeroSlider.jsx
├── data/
│   └── courses.json           # 6 course objects
├── lib/
│   ├── auth.js                # BetterAuth server config
│   └── auth-client.js         # BetterAuth client hooks
├── middleware.js              # Route protection
├── next.config.js
├── tailwind.config.js
└── package.json
```

---

## 🎨 Tech Stack

| Technology | Purpose |
|-----------|---------|
| Next.js 14 (App Router) | Framework |
| React 18 | UI Library |
| Tailwind CSS | Styling |
| DaisyUI | UI Component Library |
| BetterAuth | Authentication |
| MongoDB (+ Atlas) | Database |
| Swiper.js | Hero Slider |
| react-hot-toast | Toast Notifications |
| Framer Motion | Animations (optional enhancement) |
| Lucide React | Icons |

---

## 🔒 Protected Routes

The following routes redirect to `/login` if the user is not authenticated:
- `/courses/[id]` — Course details
- `/my-profile` — User profile
- `/my-profile/edit` — Update profile

After login, users are redirected back to the page they tried to access via the `?redirect=` query param.

---

## 💡 Challenges Implemented

1. **Search Functionality** — `/courses` page with real-time search by title
2. **My Profile** — Shows logged-in user's name, email, photo, learning stats
3. **Update Information** — `/my-profile/edit` uses BetterAuth's `updateUser` API
4. **Swiper.js** — Used for the hero slider with fade effect + autoplay

---

## 📝 Notes for Development

- Course data is stored in `data/courses.json` (static) — no DB needed for courses
- User/session data is stored in MongoDB via BetterAuth
- No email verification is implemented (by design — for ease of testing)
- The `photoURL` field on registration maps to BetterAuth's `image` field
