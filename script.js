

// ==================================
// BEAR MOVIES - QUẢN LÝ DANH SÁCH PHIM
// ==================================

// 1. DANH SÁCH PHIM
// Anh tự thêm phim vào khu vực này.

const movies = [

{
    id: 1,
    title: "Tiệm Net Khởi Nguyên",
    poster: "https://link-anh-poster.jpg",
    description: "Giới thiệu nội dung phim...",
    year: "2026",
    category: "Điêu khắc cát",
    trailer: "https://www.youtube.com/watch?v=...",
    video: ""
},

    /*
    MẪU THÊM PHIM:

    {
        id: 1,
        title: "Tên phim",
        poster: "Đường dẫn ảnh poster",
        description: "Mô tả nội dung phim",
        year: "2026",
        category: "Hoạt hình",
        trailer: "Đường dẫn trailer YouTube",
        video: ""
    },

    */

];


// 2. HIỂN THỊ DANH SÁCH PHIM

function displayMovies(list = movies) {

    const movieList = document.getElementById("movie-list");

    if (!movieList) return;

    movieList.innerHTML = "";

    if (list.length === 0) {
        movieList.innerHTML =
            "<p>Chưa có phim nào. Hãy cập nhật phim mới!</p>";
        return;
    }

    list.forEach(movie => {

        const card = document.createElement("div");
        card.className = "movie-card";

        const image = document.createElement("img");
        image.src = movie.poster;
        image.alt = movie.title;
        image.loading = "lazy";

        const title = document.createElement("h3");
        title.textContent = movie.title;

        const description = document.createElement("p");
        description.textContent = movie.description;

        const info = document.createElement("p");
        info.textContent =
            movie.year + " | " + movie.category;

        card.append(image, title, description, info);

        movieList.appendChild(card);

    });

}


// 3. TÌM KIẾM PHIM

function searchMovies() {

    const keyword =
        document.getElementById("search-input").value
        .toLowerCase();

    const results = movies.filter(movie =>
        movie.title.toLowerCase().includes(keyword)
    );

    displayMovies(results);

}


// 4. KHỞI ĐỘNG WEBSITE

document.addEventListener("DOMContentLoaded", () => {

    displayMovies();

});
