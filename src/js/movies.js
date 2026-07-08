/* MOVIES DATA & RENDER*/

const movies = [
    {
        id: 1,
        title: "John Wick",
        year: 2014,
        rating: 7.9,
        category: "action",
        poster: "assets/images/John Wick.jpg",
        trailer: "https://www.youtube.com/embed/6r0s41Ju5XA",
        description: "An ex-hitman comes out of retirement to track down the gangsters that killed his dog and took everything from him."
    },
    {
        id: 2,
        title: "Inception",
        year: 2010,
        rating: 8.8,
        category: "sci-fi",
        poster: "assets/images/Inception.jpg",
        trailer: "https://www.youtube.com/embed/Jvurpf91omw",
        description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O."
    },
    {
        id: 3,
        title: "Gladiator",
        year: 2000,
        rating: 8.5,
        category: "action",
        poster: "assets/images/Gladiator.jpg",
        trailer: "https://www.youtube.com/embed/P5ieIbInFpg",
        description: "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery."
    },
    {
        id: 4,
        title: "Blade Runner 2049",
        year: 2017,
        rating: 8.0,
        category: "sci-fi",
        poster: "assets/images/Blade Runner 2049.jpg",
        trailer: "https://www.youtube.com/embed/gCcx85zbxz4",
        description: "Young Blade Runner K's discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard, who's been missing for thirty years."
    },
    {
        id: 5,
        title: "The Dark Knight",
        year: 2008,
        rating: 9.0,
        category: "action",
        poster: "assets/images/The Dark Knight.jpg",
        trailer: "https://www.youtube.com/embed/EXeTwQWrcwY",
        description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests."
    },
    {
        id: 6,
        title: "Forrest Gump",
        year: 1994,
        rating: 8.8,
        category: "drama",
        poster: "assets/images/Forrest Gump.jpg",
        trailer: "https://www.youtube.com/embed/Mj9IA9tTfio",
        description: "The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man."
    },
    {
        id: 7,
        title: "The Godfather",
        year: 1972,
        rating: 9.2,
        category: "drama",
        poster: "assets/images/The Godfather.jpg",
        trailer: "https://www.youtube.com/embed/AlBu7t_2okw",
        description: "The aging patriarch of an organized crime dynasty in postwar New York City transfers control of his clandestine empire to his reluctant youngest son."
    },
    {
        id: 8,
        title: "Superbad",
        year: 2007,
        rating: 7.6,
        category: "comedy",
        poster: "assets/images/Superbad.jpg",
        trailer: "https://www.youtube.com/embed/FqNTjs4b4_c",
        description: "Two co-dependent high school seniors are forced to deal with separation anxiety after their plan to stage a booze-soaked party goes awry."
    },
    {
        id: 9,
        title: "Gone Girl",
        year: 2014,
        rating: 8.1,
        category: "thriller",
        poster: "assets/images/Gone Girl.jpg",
        trailer: "https://www.youtube.com/embed/73YtCmuNpxg",
        description: "With his wife's disappearance having become the focus of an intense media circus, a man sees the spotlight turned on him when it's suspected that he may not be innocent."
    },
    {
        id: 10,
        title: "Parasite",
        year: 2019,
        rating: 8.5,
        category: "thriller",
        poster: "assets/images/Parasite.jpg",
        trailer: "https://www.youtube.com/embed/PhPROyE0OaM",
        description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan."
    },
    {
        id: 11,
        title: "Interstellar",
        year: 2014,
        rating: 8.6,
        category: "sci-fi",
        poster: "assets/images/Interstellar.jpg",
        trailer: "https://www.youtube.com/embed/Lm8p5rlrSkY",
        description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival."
    },
    {
        id: 12,
        title: "Pulp Fiction",
        year: 1994,
        rating: 8.9,
        category: "drama",
        poster: "assets/images/Pulp Fiction.jpg",
        trailer: "https://www.youtube.com/embed/s7kH1WYp_j8",
        description: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption."
    },
    {
        id: 13,
        title: "The Matrix",
        year: 1999,
        rating: 8.7,
        category: "sci-fi",
        poster: "assets/images/The Matrix.jpg",
        trailer: "https://www.youtube.com/embed/mctdeCb9Dro",
        description: "When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth--the life he knows is the elaborate deception."
    },
    {
        id: 14,
        title: "Fight Club",
        year: 1999,
        rating: 8.8,
        category: "drama",
        poster: "assets/images/Fight Club.jpg",
        trailer: "https://www.youtube.com/embed/O1nDozs-LxI",
        description: "An insomniac office worker and a devil-may-care soapmaker form an underground fight club that evolves into something much, much more."
    },
    {
        id: 15,
        title: "The Shawshank Redemption",
        year: 1994,
        rating: 9.3,
        category: "drama",
        poster: "assets/images/The Shawshank Redemption.jpg",
        trailer: "https://www.youtube.com/embed/P9mwtI82k6E",
        description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency."
    },
    {
        id: 16,
        title: "Avengers: Endgame",
        year: 2019,
        rating: 8.4,
        category: "action",
        poster: "assets/images/Avengers Endgame.jpg",
        trailer: "https://www.youtube.com/embed/hA6hldpSTF8",
        description: "After the devastating events of Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more."
    },
    {
        id: 17,
        title: "The Hangover",
        year: 2009,
        rating: 7.7,
        category: "comedy",
        poster: "assets/images/The Hangover.jpg",
        trailer: "https://www.youtube.com/embed/TZc39afdeXU",
        description: "Three buddies wake up from a bachelor party in Las Vegas, with no memory of the previous night and the bachelor missing."
    },
    {
        id: 18,
        title: "Se7en",
        year: 1995,
        rating: 8.6,
        category: "thriller",
        poster: "assets/images/Se7en.jpg",
        trailer: "https://www.youtube.com/embed/u5pP9dWGCu8",
        description: "Two detectives, a rookie and a veteran, hunt a serial killer who uses the seven deadly sins as his motives."
    },
    {
        id: 19,
        title: "Mad Max: Fury Road",
        year: 2015,
        rating: 8.1,
        category: "action",
        poster: "assets/images/Mad Max Fury Road.jpg",
        trailer: "https://www.youtube.com/embed/YWNWi-ZWL3c",
        description: "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search for her homeland with the aid of a group of female prisoners."
    },
    {
        id: 20,
        title: "The Grand Budapest Hotel",
        year: 2014,
        rating: 8.1,
        category: "comedy",
        poster: "assets/images/The Grand Budapest Hotel.jpg",
        trailer: "https://www.youtube.com/embed/KVyf-fzv-mA",
        description: "A writer encounters the owner of an aging high-class hotel, who tells him of his early years serving as a lobby boy."
    },
    {
        id: 21,
        title: "Oppenheimer",
        year: 2023,
        rating: 8.4,
        category: "drama",
        poster: "assets/images/Oppenheimer.jpg",
        trailer: "https://www.youtube.com/embed/uYPbbksJxIg",
        description: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II."
    },
    {
        id: 22,
        title: "Barbie",
        year: 2023,
        rating: 7.0,
        category: "comedy",
        poster: "assets/images/Barbie.jpg",
        trailer: "https://www.youtube.com/embed/sz5O4too0ss",
        description: "Barbie suffers a crisis that leads her to question her world and her existence, and sets off on a journey of self-discovery to the real world."
    },
    {
        id: 23,
        title: "Spider-Man: Across the Spider-Verse",
        year: 2023,
        rating: 8.7,
        category: "action",
        poster: "assets/images/Spider-Man Across the Spider-Verse.jpg",
        trailer: "https://www.youtube.com/embed/g4Hbz2jLxvQ",
        description: "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence."
    },
    {
        id: 24,
        title: "Dune",
        year: 2021,
        rating: 8.0,
        category: "sci-fi",
        poster: "assets/images/Dune.jpg",
        trailer: "https://www.youtube.com/embed/w0KyEhJ-0S0",
        description: "A noble family becomes embroiled in a war for control over the galaxy's most valuable asset while its heir becomes troubled by visions of a dark future."
    },
    {
        id: 25,
        title: "Avatar",
        year: 2009,
        rating: 7.9,
        category: "sci-fi",
        poster: "assets/images/Avatar.jpg",
        trailer: "https://www.youtube.com/embed/d9MyW72ELq0",
        description: "A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following his orders and protecting the world he feels is his home."
    }
];

/* MOVIE MODAL*/

const movieModal = document.getElementById('movieModal');
const movieModalClose = document.getElementById('movieModalClose');
const modalVideo = document.getElementById('modalVideo');
const modalTitle = document.getElementById('modalTitle');
const modalMeta = document.getElementById('modalMeta');
const modalDescription = document.getElementById('modalDescription');

function openMovieModal(movie) {
    if (!movieModal) return;
    if (modalVideo) modalVideo.src = movie.trailer;
    if (modalTitle) modalTitle.innerText = movie.title;
    if (modalMeta) {
        modalMeta.innerHTML = `
            <span>${movie.year}</span> | 
            <span class="rating">★ ${movie.rating}</span> | 
            <span>${movie.category.toUpperCase()}</span>
        `;
    }
    if (modalDescription) modalDescription.innerText = movie.description;
    movieModal.classList.add('active');
}

function closeMovieModal() {
    if (movieModal) movieModal.classList.remove('active');
    setTimeout(() => {
        if (modalVideo) modalVideo.src = 'about:blank';
    }, 300);
}

if (movieModalClose) {
    movieModalClose.addEventListener('click', closeMovieModal);
}

if (movieModal) {
    movieModal.addEventListener('click', (e) => {
        if (e.target === movieModal) closeMovieModal();
    });
}

/* RENDER MOVIES*/

const moviesGrid = document.getElementById('moviesGrid');
const searchInput = document.getElementById('searchInput');
const categoryBtns = document.querySelectorAll('.category-btn');
let currentCategory = 'all';

function escapeHtml(text) {
    const div = document.createElement('div');
    div.innerText = text;
    return div.innerHTML;
}

function renderMovies(movieList) {
    if (!moviesGrid) return;
    moviesGrid.innerHTML = '';

    if (movieList.length === 0) {
        moviesGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #888;">No movies found.</p>';
        return;
    }

    movieList.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `
            <img class="movie-poster" src="${escapeHtml(movie.poster)}" alt="${escapeHtml(movie.title)} poster" loading="lazy">
            <div class="movie-info">
                <h3 class="movie-title">${escapeHtml(movie.title)}</h3>
                <div class="movie-meta">
                    <span>${escapeHtml(String(movie.year))}</span>
                    <span class="rating">★ ${escapeHtml(String(movie.rating))}</span>
                    <div>
                        <button class="sign-in view-btn">View</button>
                    </div>
                </div>
            </div>
        `;

        card.addEventListener('click', (e) => {
            if (e.target.classList.contains('view-btn')) return;
            if (typeof requireLogin === 'function' && requireLogin()) {
                openMovieModal(movie);
            }
        });

        const viewBtn = card.querySelector('.view-btn');
        if (viewBtn) {
            viewBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (typeof requireLogin === 'function' && requireLogin()) {
                    openMovieModal(movie);
                }
            });
        }

        moviesGrid.appendChild(card);
    });
}

function filterByCategory(category) {
    currentCategory = category;
    categoryBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.category === category) btn.classList.add('active');
    });

    if (category === 'all') {
        renderMovies(movies);
    } else {
        renderMovies(movies.filter(m => m.category === category));
    }
}

function searchMovies(query) {
    let filtered = movies;
    if (currentCategory !== 'all') {
        filtered = filtered.filter(m => m.category === currentCategory);
    }
    filtered = filtered.filter(m => m.title.toLowerCase().includes(query.toLowerCase()));
    renderMovies(filtered);
}

if (searchInput) {
    searchInput.addEventListener('input', (e) => searchMovies(e.target.value));
}

categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterByCategory(btn.dataset.category);
        if (searchInput) searchInput.value = '';
    });
});

if (moviesGrid) renderMovies(movies);

/* TOP RATED */

const topRatedGrid = document.getElementById('topRatedGrid');

function renderTopRated() {
    if (!topRatedGrid) return;

    const topMovies = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 10);
    topRatedGrid.innerHTML = '';

    topMovies.forEach((movie, index) => {
        const card = document.createElement('div');
        card.className = 'movie-card';

        card.innerHTML = `
            <div class="poster-container">
                <img class="movie-poster" src="${movie.poster}" alt="${movie.title}">
                <span class="rank-badge">#${index + 1}</span>
            </div>
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
                <div class="movie-meta">
                    <span>${movie.year}</span>
                    <span class="rating">★ ${movie.rating}</span>
                    <button class="sign-in view-btn">View</button>
                </div>
            </div>
        `;

        card.addEventListener('click', (e) => {
            if (e.target.classList.contains('view-btn')) return;
            if (typeof requireLogin === 'function' && requireLogin()) {
                openMovieModal(movie);
            }
        });

        const viewBtn = card.querySelector('.view-btn');
        if (viewBtn) {
            viewBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (typeof requireLogin === 'function' && requireLogin()) {
                    openMovieModal(movie);
                }
            });
        }

        topRatedGrid.appendChild(card);
    });
}

renderTopRated();