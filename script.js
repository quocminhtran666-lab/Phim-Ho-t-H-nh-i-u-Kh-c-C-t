

"use strict";

// ======================================
// HOẠT HÌNH ĐIÊU KHẮC CÁT
// CINEMATIC EDITION
// ======================================

let movies = [];

const movieList = document.getElementById("movie-list");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const sortFilter = document.getElementById("sort-filter");
const movieCount = document.getElementById("movie-count");

// Danh sách thể loại cố định
const categories = [
    "Tu tiên",
    "Đô thị",
    "Linh dị",
    "Tình cảm",
    "Huyền huyễn",
    "Đời thường",
    "Hệ thống"
];

// Chuyển thể loại thành mảng
// Hỗ trợ cả dữ liệu cũ dạng chuỗi và dữ liệu mới dạng mảng
function getCategories(movie) {
    if (Array.isArray(movie.category)) {
        return movie.category;
    }

    if (typeof movie.category === "string" && movie.category) {
        return [movie.category];
    }

    return [];
}

// ======================================
// 1. TẢI DỮ LIỆU PHIM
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

        setupFilters();
        filterMovies();

    } catch (error) {
        console.error("Lỗi:", error);

        movieList.innerHTML =
            '<p class="empty-message">Không thể tải danh sách phim. Vui lòng thử lại sau.</p>';

        movieCount.textContent = "Không tải được phim";
    }
}

// ======================================
// 2. TẠO BỘ LỌC THỂ LOẠI
// ======================================

function setupFilters() {
    categoryFilter.innerHTML =
        '<option value="">Tất cả thể loại</option>';

    categories.forEach(category => {
        const option = document.createElement("option");

        option.value = category;
        option.textContent = category;

        categoryFilter.appendChild(option);
    });
}

// ======================================
// 3. HIỂN THỊ PHIM
// ======================================

function displayMovies(list) {
    movieList.innerHTML = "";

    movieCount.textContent =
        "Tìm thấy " + list.length + " bộ phim";

    if (list.length === 0) {
        movieList.innerHTML =
            '<div class="empty-message">Không tìm thấy bộ phim phù hợp.</div>';
        return;
    }

    list.forEach(movie => {
        const card = document.createElement("article");
        card.className = "movie-card";

        // Poster
        const image = document.createElement("img");

        image.src = movie.poster || "";
        image.alt = movie.title || "Poster phim";
        image.loading = "lazy";

        image.onerror = () => {
            image.alt = "Không tải được ảnh poster";
        };

        // Nội dung
        const content = document.createElement("div");
        content.className = "movie-card-content";

        // Tên phim
        const title = document.createElement("h3");
        title.textContent = movie.title || "Chưa có tên phim";

        // Mô tả
        const description = document.createElement("p");
        description.className = "description";
        description.textContent =
            movie.description || "Chưa có mô tả.";

        // Thông tin phim
        const info = document.createElement("p");
        info.className = "movie-info";

        const details = [];

        if (movie.year) {
            details.push(movie.year);
        }

        const movieCategories = getCategories(movie);

        if (movieCategories.length > 0) {
            details.push(movieCategories.join(", "));
        }

        info.textContent = details.join(" • ");

        content.append(title, description, info);

        // Nút xem phim
        if (movie.youtube) {
            const watchButton = document.createElement("a");

            watchButton.className = "watch-button";
            watchButton.textContent = "▶ XEM PHIM";
            watchButton.href = movie.youtube;
            watchButton.target = "_blank";
            watchButton.rel = "noopener noreferrer";

            content.appendChild(watchButton);
        }

        card.append(image, content);
        movieList.appendChild(card);
    });
}

// ======================================
// 4. TÌM KIẾM VÀ LỌC PHIM
// ======================================

function filterMovies() {
    const keyword = searchInput.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;
    const sortType = sortFilter.value;

    let results = movies.filter(movie => {
        const title = (movie.title || "").toLowerCase();
        const description = (movie.description || "").toLowerCase();

        const movieCategories = getCategories(movie);

        const categoryText = movieCategories.join(" ").toLowerCase();

        const matchKeyword =
            title.includes(keyword) ||
            categoryText.includes(keyword) ||
            description.includes(keyword);

        const matchCategory =
            !selectedCategory ||
            movieCategories.includes(selectedCategory);

        return matchKeyword && matchCategory;
    });

    // Sắp xếp phim
    if (sortType === "newest") {
        results.sort((a, b) =>
            Number(b.year || 0) - Number(a.year || 0)
        );
    }

    if (sortType === "oldest") {
        results.sort((a, b) =>
            Number(a.year || 0) - Number(b.year || 0)
        );
    }

    if (sortType === "az") {
        results.sort((a, b) =>
            (a.title || "").localeCompare(
                b.title || "",
                "vi"
            )
        );
    }

    displayMovies(results);
}

// ======================================
// 5. KHỞI ĐỘNG WEBSITE
// ======================================

document.addEventListener("DOMContentLoaded", () => {
    loadMovies();

    searchInput.addEventListener("input", filterMovies);
    categoryFilter.addEventListener("change", filterMovies);
    sortFilter.addEventListener("change", filterMovies);
});
