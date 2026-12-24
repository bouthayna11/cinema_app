# Clap — Netflix-Style Streaming Web App

**Clap** is a React and Redux Toolkit web application inspired by streaming platforms. It features a dark-themed interface, full catalog browsing with posters, search and category filtering, show/movie detail views, *My Netflix* (liked items & reminders), a profile & management dashboard, and complete authentication and password recovery flows.

## Key Features

- **Home & Hero Showcase:** Featured *Squid Game* hero banner with *Play* access, *Streaming Now* badge, *Add New Movie* / *Add New Show* shortcuts, and categorized rows (*Your Next Watch*, *Movies*, *Coming Soon*).
- **Catalog Pages (`Shows` & `Movies`):** Dedicated grids with real poster artwork, `SERIES` / `MOVIE` corner badges, *Play* / *Play Trailer* buttons, and add-new actions.
- **Search & Filter:** Real-time title search paired with filter pills (*All*, *Shows*, *Movies*, *Coming Soon*) and a live results count.
- **Show & Movie Details:** Dedicated detail page (`/show/:id`) displaying the poster, rating, metadata, synopsis, video player toggle, and actions (*Play*, *Like*, *Remind Me*, *Modify*, *Delete*).
- **My Netflix & Reminders:** Saved liked titles and reminded upcoming/favorite shows in one place.
- **Profile & Management Dashboard:** User account details (*Edit Profile*, *Logout*) plus a *Manage Shows & Movies* panel to quickly add, modify, or delete catalog items.
- **Catalog Management Modal:** Reusable modal for both creating and editing movies or shows.
- **Authentication & Account Recovery:** Complete flows for *Sign Up* (with security question and answer), *Login*, *Forgot Password* (email lookup + security question verification), and *Reset Password*.

---

## Screenshots & Descriptions

### 1. Home Page (`/#/`)
Displays the authenticated navbar (`bouthaynaa_113` badge and *Logout* button), the *Squid Game* hero banner with *Play* and *Streaming Now* tag, *Add New Movie* / *Add New Show* buttons, and the *Your Next Watch* row with series posters.

![Home Page](screenshots/image%20copy%204.png)

### 2. Shows Catalog (`/#/shows`)
Lists all 7 series (*Squid Game*, *Stranger Things*, *Wednesday*, *Breaking Bad*, *Money Heist*, *The Last of Us*, *Black Mirror*) with `SERIES` badges, *Play* / *Play Trailer* buttons, and an *Add New Show* button.

![Shows Catalog](screenshots/image%20copy%206.png)

### 3. Movies Catalog (`/#/movies`)
Lists all 6 movies (*Dune: Part Two*, *Inception*, *Interstellar*, *The Dark Knight*, *Avatar: Fire and Ash*, *The Batman Part II*) with `MOVIE` badges, *Play* / *Play Trailer* buttons, and an *Add New Movie* button.

![Movies Catalog](screenshots/image%20copy%207.png)

### 4. Search & Explore Titles (`/#/search`)
Displays the *Explore Titles* header, search input (*Search movies and shows...*), filter pills (*All*, *Shows*, *Movies*, *Coming Soon*), and the *Discover* grid showing all 13 matching titles.

![Search Page](screenshots/image%20copy%205.png)

### 5. Show Detail Page (`/#/show/breaking-bad`)
Shows the *Back to Home* button, *Breaking Bad* poster, `9.5 / 10` rating, metadata (*Show • Crime & Drama • 5 seasons • TV-MA*), synopsis, and action buttons (*Play*, *Like*, *Remind Me*, *Modify*, *Delete*).

![Show Detail Page](screenshots/image%20copy%208.png)

### 6. My Netflix / My List (`/#/my-list`)
Displays the user's liked titles and the *Reminders* section showing items marked with *✓ Reminded*.

![My Netflix Page](screenshots/image%20copy%2011.png)

### 7. Profile & Manage Shows / Movies (`/#/profile`)
Displays user info (username, full name, email), *Edit Profile* and *Logout* buttons, and the *Manage Shows & Movies* dashboard with quick *Add*, *Modify*, and *Delete* controls for all shows (7) and movies (6).

![Profile Page](screenshots/image%20copy%2012.png)

### 8. Add New Item Modal (Over Home)
Modal overlay for adding a new movie or show with fields for *Title*, *Type* (*Movie* / *Show*), *Info / Genre*, *Rating*, *Release Info*, *Poster Image URL*, and *Description*, plus *Add Item* and *Cancel* buttons.

![Add New Item Modal](screenshots/image%20copy%2010.png)

### 9. Edit Item Modal (Over Detail Page)
Pre-filled modal for updating an existing item (*Breaking Bad*), including its current poster image URL, rating, metadata, and description, with *Save Changes* and *Cancel* buttons.

![Edit Item Modal](screenshots/image%20copy%209.png)

### 10. Sign Up Page (`/#/register`)
Registration form with *Last Name*, *First Name*, *Username*, *Email*, *Password*, *Confirm Password*, *Security Question* dropdown, *Security Answer*, *Sign Up* button, and *Log In* link.

![Sign Up Page](screenshots/image.png)

### 11. Login Page (`/#/login`)
Centered dark card with *Email*, *Password*, a *Reset* link for forgotten passwords, a red *Login* button, and a *Sign up* link.

![Login Page](screenshots/image%20copy.png)

### 12. Forgot Password — Step 1 (`/#/forgot-password`)
Prompts the user to enter their account email and click *Continue* to start account recovery.

![Forgot Password — Step 1](screenshots/image%20copy%202.png)

### 13. Forgot Password — Step 2 (`/#/forgot-password`)
Displays the account's security question (*"What is your favorite book?"*) with an answer input, *Verify Answer* button, and inline error feedback (*"Incorrect answer. Please try again."*).

![Forgot Password — Step 2](screenshots/image%20copy%203.png)

---

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript, React, React Router (`HashRouter`)
- **State Management:** Redux & Redux Toolkit (`react-redux`)
- **Styling:** Custom CSS (`Figtree` and `Bricolage Grotesque` typography)
- **Build Tool:** Vite

## Getting Started

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```
