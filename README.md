<<<<<<< HEAD

=======
# Clap — Netflix-Style Streaming Web App

**Clap** is a React and Redux web application inspired by streaming platforms, featuring a dark-themed interface, catalog browsing, search and category filtering, show/movie detail views, catalog item management, and user authentication flows[cite: 1, 2, 3, 4, 5, 6, 7, 8, 9].

## Key Features

- **Home & Hero Showcase:** Featured hero banner (such as *Squid Game*) with quick play access, catalog creation shortcuts (*Add New Movie*, *Add New Show*), and horizontal/grid rows like *Your Next Watch* and *Movies*[cite: 1, 7].
![home](image-1.png)
- **Search & Filter:** Real-time search bar paired with filter pills (*All*, *Shows*, *Movies*, *Coming Soon*) and results count[cite: 9].
![search](image-9.png)
- **Show & Movie Details:** Dedicated detail view (`/show/:id`) displaying rating, genre/release metadata, synopsis, poster, and actions (*Play*, *Like*, *Remind Me*, *Modify*, *Delete*)[cite: 8].
- **Catalog Management Modal:** Form modal to add new movies or shows with title, type, genre, rating, release info, poster image URL, and description[cite: 7].
![add show/movie](image-10.png)
- **Authentication & Account Recovery:** Complete flows for
**Login**, **Sign Up** (with security question and answer),
![alt](image-2.png)
 **Forgot Password** (email lookup + security question 
 verification), and **Reset Password**[cite: 2, 3, 4, 5, 6].
 ![alt text](image-11.png) ![alt text](image-5.png)![alt text](image-6.png)![alt text](image-4.png)![alt text](image-3.png)
- **Navbar & Session State:** Fixed top navigation bar with user avatar/badge, profile link, *Logout* action when signed in, and *Login / Sign Up* links when signed out, alongside *Search*, *Home*, *Shows*, *Movies*, and *My Netflix*[cite: 1, 7, 8, 9].

## Screens Overview (From Captures)

1. **Home Page (`/#/`) — Signed Out:** Shows the top navbar (*Login*, *Sign Up*, *Search*, *Home*, *Shows*, *Movies*, *My Netflix*, and brand `N`), the *Squid Game* hero section with a *Play* button and *Streaming Now* tag, *Add New Movie* / *Add New Show* buttons, and the *Your Next Watch* row (*Stranger Things*, *Wednesday*, *Breaking Bad*, *Money Heist*)[cite: 1].
2. **Login Page (`/#/login`):** Centered dark card with *Email*, *Password*, a *Reset* link for forgotten passwords, a red *Login* button, and a *Sign up* link[cite: 2].
3. **Sign Up Page (`/#/register`):** Registration form containing *Last Name*, *First Name*, *Username*, *Email*, *Password*, *Confirm Password*, *Security Question* dropdown, *Security Answer*, *Sign Up* button, and *Log In* link[cite: 3].
4. **Forgot Password — Step 1 (`/#/forgot-password`):** Prompt to enter the account email and click *Continue*[cite: 4].
5. **Forgot Password — Step 2 (`/#/forgot-password`):** Displays the account's security question (for example, *"What is your favorite book?"*) with an answer input and *Verify Answer* button[cite: 5].
6. **Reset Password Page (`/#/reset-password`):** Form with *New Password*, *Confirm New Password*, *Update Password* button, and a *Back to Login* link[cite: 6].
7. **Add New Item Modal (Over Home):** Modal overlay on top of the home page (with signed-in user badge and *Logout* in the navbar) offering fields for *Title*, *Type* (*Movie* / *Show*), *Info / Genre*, *Rating*, *Release Info*, *Poster Image URL*, and *Description*, plus *Add Item* and *Cancel* buttons[cite: 7].
8. **Show Detail Page (`/#/show/breaking-bad`):** Features a *Back to Home* button, poster area, `9.5 / 10` rating, *Breaking Bad* title and metadata, plot summary, and action buttons (*Play*, *Like*, *Remind Me*, *Modify*, *Delete*)[cite: 8].
9. **Search Page (`/#/search`):** Displays the *Explore Titles* header, *Search movies and shows...* input, filter pills (*All*, *Shows*, *Movies*, *Coming Soon*), and a *Discover* grid showing matching titles and result count[cite: 9].

## Tech Stack

- **Frontend:** React, React Router (`HashRouter`), Redux Toolkit (`react-redux`)
- **Styling:** Custom CSS (`Figtree` and `Bricolage Grotesque` typography)
- **Build Tool:** Vite
>>>>>>> 4f73151 (screen)
