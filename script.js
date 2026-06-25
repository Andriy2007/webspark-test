const posts = [
    {
        image: "https://picsum.photos/id/64/400/400",
        todayLikes: 128,
        todayComments: 31,
        date: "2016-08-09",
        dateLikes: 67,
        dateComments: 22,
        title: "Image upload",
        uploadDate: "2016-04-11",
    },
    {
        image: "https://picsum.photos/id/1015/400/400",
        todayLikes: 128,
        todayComments: 31,
        date: "2016-08-09",
        dateLikes: 67,
        dateComments: 22,
        title: "Image upload",
        uploadDate: "2016-04-11",
    },
    {
        image: "https://picsum.photos/id/1027/400/400",
        todayLikes: 128,
        todayComments: 31,
        date: "2016-08-09",
        dateLikes: 67,
        dateComments: 22,
        title: "Image upload",
        uploadDate: "2016-04-11",
    },
    {
        image: "https://picsum.photos/id/1020/400/400",
        todayLikes: 128,
        todayComments: 31,
        date: "2016-08-09",
        dateLikes: 67,
        dateComments: 22,
        title: "Image upload",
        uploadDate: "2016-04-11",
    },
    {
        image: "https://picsum.photos/id/1039/400/400",
        todayLikes: 128,
        todayComments: 31,
        date: "2016-08-09",
        dateLikes: 67,
        dateComments: 22,
        title: "Image upload",
        uploadDate: "2016-04-11",
    },
    {
        image: "https://picsum.photos/id/1043/400/400",
        todayLikes: 128,
        todayComments: 31,
        date: "2016-08-09",
        dateLikes: 67,
        dateComments: 22,
        title: "Image upload",
        uploadDate: "2016-04-11",
    },
    {
        image: "https://picsum.photos/id/1048/400/400",
        todayLikes: 128,
        todayComments: 31,
        date: "2016-08-09",
        dateLikes: 67,
        dateComments: 22,
        title: "Image upload",
        uploadDate: "2016-04-11",
    },
    {
        image: "https://picsum.photos/id/1050/400/400",
        todayLikes: 128,
        todayComments: 31,
        date: "2016-08-09",
        dateLikes: 67,
        dateComments: 22,
        title: "Image upload",
        uploadDate: "2016-04-11",
    },
    {
        image: "https://picsum.photos/id/1057/400/400",
        todayLikes: 128,
        todayComments: 31,
        date: "2016-08-10",
        dateLikes: 74,
        dateComments: 26,
        title: "Image upload",
        uploadDate: "2016-04-12",
    },
    {
        image: "https://picsum.photos/id/1067/400/400",
        todayLikes: 128,
        todayComments: 31,
        date: "2016-08-11",
        dateLikes: 81,
        dateComments: 19,
        title: "Image upload",
        uploadDate: "2016-04-13",
    },
    {
        image: "https://picsum.photos/id/1074/400/400",
        todayLikes: 128,
        todayComments: 31,
        date: "2016-08-12",
        dateLikes: 92,
        dateComments: 34,
        title: "Image upload",
        uploadDate: "2016-04-14",
    },
    {
        image: "https://picsum.photos/id/1084/400/400",
        todayLikes: 128,
        todayComments: 31,
        date: "2016-08-13",
        dateLikes: 56,
        dateComments: 17,
        title: "Image upload",
        uploadDate: "2016-04-15",
    },
];

const postsContainer = document.getElementById("posts");
const loadMoreBtn = document.getElementById("load-more");
const viewButtons = document.querySelectorAll(".view-btn");

let currentView = "grid";
let visibleCount = 8;
let fromDate = null;
let toDate = null;

function formatDate(dateString) {
    const date = new Date(dateString);

    const day = date.getDate();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
}

function createPostCard(post) {
    return `
    <article class="post-card">
      <div class="post-image">
        <img src="${post.image}" alt="${post.title}">
      </div>

      <div class="post-content">
        <div class="post-row">
          <span>Today</span>
          <div class="post-stats">
            <span class="post-stat">♥ ${post.todayLikes}</span>
            <span class="post-stat">■ ${post.todayComments}</span>
          </div>
        </div>

        <div class="post-row">
          <span>${formatDate(post.date)}</span>
          <div class="post-stats">
            <span class="post-stat">♥ ${post.dateLikes}</span>
            <span class="post-stat">■ ${post.dateComments}</span>
          </div>
        </div>

        <div class="post-title-row">
          <span>${post.title}</span>
          <span>${formatDate(post.uploadDate)}</span>
        </div>
      </div>
    </article>
  `;
}

function getFilteredPosts() {
    return posts.filter((post) => {
        const postDate = new Date(post.date);

        if (fromDate && postDate < fromDate) {
            return false;
        }

        if (toDate && postDate > toDate) {
            return false;
        }

        return true;
    });
}

function renderPosts() {
    const filteredPosts = getFilteredPosts();
    const visiblePosts = filteredPosts.slice(0, visibleCount);

    postsContainer.innerHTML = visiblePosts.map(createPostCard).join("");

    if (visibleCount >= filteredPosts.length) {
        loadMoreBtn.style.display = "none";
    } else {
        loadMoreBtn.style.display = "block";
    }

    if (filteredPosts.length === 0) {
        postsContainer.innerHTML = `<p class="empty-message">No posts found</p>`;
        loadMoreBtn.style.display = "none";
    }
}

function changeView(view) {
    currentView = view;

    postsContainer.classList.toggle("grid-view", view === "grid");
    postsContainer.classList.toggle("list-view", view === "list");

    viewButtons.forEach((button) => {
        button.classList.toggle("active", button.dataset.view === view);
    });
}

viewButtons.forEach((button) => {
    button.addEventListener("click", () => {
        changeView(button.dataset.view);
    });
});

loadMoreBtn.addEventListener("click", () => {
    visibleCount += 4;
    renderPosts();
});

flatpickr("#date-from", {
    dateFormat: "d.m.Y",
    allowInput: true,
    onChange: (selectedDates) => {
        fromDate = selectedDates[0] || null;
        visibleCount = 8;
        renderPosts();
    },
});

flatpickr("#date-to", {
    dateFormat: "d.m.Y",
    allowInput: true,
    onChange: (selectedDates) => {
        toDate = selectedDates[0] || null;
        visibleCount = 8;
        renderPosts();
    },
});

changeView(currentView);
renderPosts();