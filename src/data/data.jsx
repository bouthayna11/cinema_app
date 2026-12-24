export const HERO_SHOW = {
    id: "squid-game",
    title: "SQUID GAME",
    badge: "SERIES",
    type: "show",
    category: "hero",
    rating: "8.9 / 10",
    meta: "Show • Thriller • 2025 • 3 seasons • TV-MA",
    releaseInfo: "Streaming Now",
    description:
        "Hundreds of cash-strapped players accept a strange invitation to compete in children's games for a tempting prize — with deadly high stakes.",
    imageUrl: "https://static.tvmaze.com/uploads/images/original_untouched/549/1373097.jpg",
    posterUrl: "https://static.tvmaze.com/uploads/images/original_untouched/576/1440521.jpg",
};

export const NEXT_WATCH_SHOWS = [
    {
        id: "stranger-things",
        title: "Stranger Things",
        badge: "SERIES",
        type: "show",
        category: "next_watch",
        rating: "8.7 / 10",
        meta: "Show • Sci-Fi & Horror • 5 seasons • TV-14",
        description:
            "When a young boy vanishes in Hawkins, his friends, family, and local police uncover a secret government lab and supernatural forces.",
        imageUrl: "https://static.tvmaze.com/uploads/images/original_untouched/595/1489169.jpg",
    },
    {
        id: "wednesday",
        title: "Wednesday",
        badge: "SERIES",
        type: "show",
        category: "next_watch",
        rating: "8.1 / 10",
        meta: "Show • Mystery & Fantasy • 2 seasons • TV-14",
        description:
            "Wednesday Addams sharpens her psychic abilities while investigating a monster spree and a mystery tied to her parents at Nevermore Academy.",
        imageUrl: "https://static.tvmaze.com/uploads/images/original_untouched/657/1643958.jpg",
    },
    {
        id: "breaking-bad",
        title: "Breaking Bad",
        badge: "SERIES",
        type: "show",
        category: "next_watch",
        rating: "9.5 / 10",
        meta: "Show • Crime & Drama • 5 seasons • TV-MA",
        description:
            "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine to secure his family's future.",
        imageUrl: "https://static.tvmaze.com/uploads/images/original_untouched/501/1253519.jpg",
    },
    {
        id: "money-heist",
        title: "Money Heist",
        badge: "SERIES",
        type: "show",
        category: "next_watch",
        rating: "8.2 / 10",
        meta: "Show • Crime & Thriller • 5 parts • TV-MA",
        description:
            "A criminal mastermind who goes by The Professor plans the biggest heist in recorded history in Spain.",
        imageUrl: "https://static.tvmaze.com/uploads/images/original_untouched/376/940830.jpg",
    },
];

export const MOVIES_SHOWS = [
    {
        id: "dune-part-two",
        title: "Dune: Part Two",
        badge: "MOVIE",
        type: "movie",
        category: "movie",
        rating: "8.5 / 10",
        meta: "Movie • Sci-Fi & Adventure • 2024 • 2h 46m",
        description:
            "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/en/5/52/Dune_Part_Two_poster.jpeg",
    },
    {
        id: "inception",
        title: "Inception",
        badge: "MOVIE",
        type: "movie",
        category: "movie",
        rating: "8.8 / 10",
        meta: "Movie • Sci-Fi & Thriller • 2010 • 2h 28m",
        description:
            "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg",
    },
    {
        id: "interstellar",
        title: "Interstellar",
        badge: "MOVIE",
        type: "movie",
        category: "movie",
        rating: "8.7 / 10",
        meta: "Movie • Sci-Fi & Drama • 2014 • 2h 49m",
        description:
            "A team of explorers travels through a wormhole in space in an attempt to ensure humanity's survival.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg",
    },
    {
        id: "the-dark-knight",
        title: "The Dark Knight",
        badge: "MOVIE",
        type: "movie",
        category: "movie",
        rating: "9.0 / 10",
        meta: "Movie • Action & Crime • 2008 • 2h 32m",
        description:
            "Batman raises the stakes in his war on crime as the Joker plunges Gotham City into anarchy.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/en/1/1c/The_Dark_Knight_%282008_film%29.jpg",
    },
];

export const COMING_SHOWS = [
    {
        id: "avatar-fire-and-ash",
        title: "Avatar: Fire and Ash",
        badge: "MOVIE",
        type: "movie",
        category: "coming",
        releaseInfo: "Coming Soon",
        meta: "Movie • Sci-Fi & Adventure",
        description:
            "Jake Sully and Neytiri confront a new Na'vi faction on Pandora in the next chapter of the Avatar saga.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/en/9/95/Avatar_Fire_and_Ash_poster.jpeg",
    },
    {
        id: "the-last-of-us-s3",
        title: "The Last of Us",
        badge: "SERIES",
        type: "show",
        category: "coming",
        releaseInfo: "Coming Soon",
        meta: "Show • Drama & Survival",
        description:
            "New chapters unfold in a post-apocalyptic world where survival tests every bond.",
        imageUrl: "https://static.tvmaze.com/uploads/images/original_untouched/563/1409008.jpg",
    },
    {
        id: "black-mirror-s8",
        title: "Black Mirror",
        badge: "SERIES",
        type: "show",
        category: "coming",
        releaseInfo: "Coming Soon",
        meta: "Show • Sci-Fi & Anthology",
        description:
            "Standalone twisted tales exploring modern technology, media, and human nature.",
        imageUrl: "https://static.tvmaze.com/uploads/images/original_untouched/564/1411764.jpg",
    },
    {
        id: "the-batman-part-ii",
        title: "The Batman Part II",
        badge: "MOVIE",
        type: "movie",
        category: "coming",
        releaseInfo: "Coming Soon",
        meta: "Movie • Action & Crime",
        description:
            "Bruce Wayne returns to confront rising threats in a corrupt Gotham City.",
        imageUrl: "https://upload.wikimedia.org/wikipedia/en/f/ff/The_Batman_%28film%29_poster.jpg",
    },
];

export const ALL_CATALOG = [
    HERO_SHOW,
    ...NEXT_WATCH_SHOWS,
    ...MOVIES_SHOWS,
    ...COMING_SHOWS,
];
