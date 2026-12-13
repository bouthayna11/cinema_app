import squidGameImg from "../images/thumb-1920-1390815.jpg";
import squidPosterImg from "../images/imagessquid.jpeg";
import strangerThingsImg from "../images/stranger_things.jpg";
import wednesdayImg from "../images/wednesday.jpg";
import breakingBadImg from "../images/breaking_bad.jpeg";
import moneyHeistImg from "../images/casa_papel.jpg";
import duneImg from "../images/dune.jpeg";
import inceptionImg from "../images/inception.jpg";
import interstellarImg from "../images/interstellar.jpg";
import darkKnightImg from "../images/the_dark_knight.jpg";
import avatarFireAndAshImg from "../images/fire_and_ashe.jpeg";
import lastOfUsImg from "../images/the_last_of_us.jpeg";
import blackMirrorImg from "../images/black_mirror.jpeg";
import batmanPart2Img from "../images/the_batman_part_2.jpeg";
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
    imageUrl: squidGameImg,
    posterUrl: squidPosterImg,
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
        imageUrl: strangerThingsImg,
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
        imageUrl: wednesdayImg,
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
        imageUrl: breakingBadImg,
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
        imageUrl: moneyHeistImg,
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
        imageUrl: duneImg,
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
        imageUrl: inceptionImg,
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
        imageUrl: interstellarImg,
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
        imageUrl: darkKnightImg,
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
        imageUrl: avatarFireAndAshImg,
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
        imageUrl: lastOfUsImg,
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
        imageUrl: blackMirrorImg,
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
        imageUrl: batmanPart2Img,
    },
];

export const ALL_CATALOG = [
    HERO_SHOW,
    ...NEXT_WATCH_SHOWS,
    ...MOVIES_SHOWS,
    ...COMING_SHOWS,
];
