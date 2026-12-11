
"use strict";

// ======================================
// BEAR MOVIES - ĐỌC DỮ LIỆU TỪ JSON
// ======================================

let movies = [];

// Lấy các thành phần trên website
const movieList = document.getElementById("movie-list");
const searchInput = document.getElementById("search-input");

// ======================================
// 1. TẢI DANH SÁCH PHIM TỪ JSON
// ======================================

async function loadMovies() {
  try {
    const response = await fetch("data/movies.json");

    if (!response.ok) {
      throw new Error("Không thể tải dữ liệu phim.");
    }

    movies = await response.json();

    if (!Array.isArray(movies)) {
      throw new Error("Dữ liệu JSON không đúng định dạng.");
    }

    displayMovies(movies);

  } catch (error) {
    console.error("Lỗi:", error);

    if (movieList) {
      movieList.textContent =
        "Không thể tải danh sách phim. Vui lòng thử lại sau.";
    }
  }
}

// ======================================
// 2. HIỂN THỊ DANH SÁCH PHIM
// ======================================

function displayMovies(list) {
  if (!movieList) return;

  movieList.innerHTML = "";

  if (list.length === 0) {
    movieList.textContent = "Chưa tìm thấy phim nào.";
    return;
  }

  list.forEach((movie) => {
    const card = document.createElement("div");
    card.className = "movie-card";

    // Ảnh poster
    const image = document.createElement("img");
    image.src = movie.poster;
    image.alt = movie.title || "Poster phim";
    image.loading = "lazy";

    image.onerror = () => {
      image.alt = "Không tải được ảnh poster";
    };

    // Tên phim
    const title = document.createElement("h3");
    title.textContent = movie.title || "Chưa có tên phim";

    // Mô tả
    const description = document.createElement("p");
    description.textContent =
      movie.description || "Chưa có mô tả.";

    // Thông tin phim
    const info = document.createElement("p");

    const details = [];

    if (movie.year) {
      details.push(movie.year);
    }

    if (movie.category) {
      details.push(movie.category);
    }

    info.textContent = details.join(" | ");

    // Nút xem phim YouTube
    card.append(image, title, description, info);

    if (movie.youtube) {
      const watchButton = document.createElement("a");

      watchButton.className = "watch-button";
      watchButton.textContent = "Xem phim";
      watchButton.href = movie.youtube;
      watchButton.target = "_blank";
      watchButton.rel = "noopener noreferrer";

      card.appendChild(watchButton);
    }

    movieList.appendChild(card);
  });
}

// ======================================
// 3. TÌM KIẾM PHIM
// ======================================

function searchMovies() {
  if (!searchInput) return;

  const keyword = searchInput.value
    .trim()
    .toLowerCase();

  const results = movies.filter((movie) => {
    const title = (movie.title || "").toLowerCase();
    const category = (movie.category || "").toLowerCase();

    return (
      title.includes(keyword) ||
      category.includes(keyword)
    );
  });

  displayMovies(results);
}

// ======================================
// 4. KHỞI ĐỘNG WEBSITE
// ======================================

document.addEventListener("DOMContentLoaded", () => {
  loadMovies();

  if (searchInput) {
    searchInput.addEventListener(
      "input",
      searchMovies
    );
  }
});
