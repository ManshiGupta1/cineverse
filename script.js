

const signupBtn = document.getElementById("signupBtn");
const signupForm = document.getElementById("signupForm");
const closeBtn = document.querySelector(".close-btn");




signupBtn.addEventListener("click", () => {

    signupForm.classList.add("active");

});



closeBtn.addEventListener("click", () => {

    signupForm.classList.remove("active");

});



window.addEventListener("click", (e) => {

    if (e.target === signupForm) {

        signupForm.classList.remove("active");

    }

});


const API_KEY = "2c4afc9e6e9e6741a30caf16f18fd101";

const movieImages = document.querySelectorAll(".movie-img");

const popup = document.getElementById("moviePopup");

const popupTitle = document.getElementById("popupTitle");

const popupRating = document.getElementById("popupRating");

const popupDescription = document.getElementById("popupDescription");

const popupPoster = document.getElementById("popupPoster");

const closePopup = document.querySelector(".close-popup");



movieImages.forEach((image) => {

    image.addEventListener("click", async () => {

        const movieId = image.dataset.id;

        const type = image.dataset.type;

        try {

            const response = await fetch(
                `https://api.themoviedb.org/3/${type}/${movieId}?api_key=${API_KEY}`
            );

            const data = await response.json();

            // TITLE

            popupTitle.innerText = data.title || data.name;

            // RATING

            popupRating.innerText =
                "⭐ Rating: " + data.vote_average;

            // DESCRIPTION

            popupDescription.innerText = data.overview;

            // POSTER

            popupPoster.src =
                `https://image.tmdb.org/t/p/w500${data.poster_path}`;

        
            popup.classList.add("active");

        } catch (error) {

            console.log("Error fetching movie data:", error);

        }

    });

});



closePopup.addEventListener("click", () => {

    popup.classList.remove("active");

});




window.addEventListener("click", (e) => {

    if (e.target === popup) {

        popup.classList.remove("active");

    }

});
