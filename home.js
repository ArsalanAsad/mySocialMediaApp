let user = JSON.parse(localStorage.getItem("loggedInUser"));
if (!user) window.location.href = "login.html";

document.getElementById("welcomeText").innerText = `Welcome, ${user.username}!`;


let darkToggle = document.getElementById("darkToggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    darkToggle.checked = true;
}

darkToggle.addEventListener("change", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});


let posts = JSON.parse(localStorage.getItem("posts")) || [];


document.querySelector(".emoji-bar").addEventListener("click", e => {
    if (e.target.innerText) {
        document.getElementById("postText").value += e.target.innerText;
    }
});


function createPost() {
    let text = document.getElementById("postText").value.trim();
    let file = document.getElementById("imageUpload").files[0];
    let url = document.getElementById("imageURL").value.trim();

    if (!text && !file && !url) return alert("Write something first!");

    let imageSrc = "";

    if (file) {
        let reader = new FileReader();
        reader.onload = () => {
            addPost(text, reader.result);
        };
        reader.readAsDataURL(file);
    } else {
        addPost(text, url);
    }

    document.getElementById("postText").value = "";
    document.getElementById("imageUpload").value = "";
    document.getElementById("imageURL").value = "";
}

function addPost(text, image) {
    let post = {
        id: Date.now(),
        user: user.username,
        text,
        image,
        likes: 0,
        reactions: {
            "❤️": 0,
            "😂": 0,
            "👍": 0,
            "😢": 0,
            "🔥": 0
        },
        date: new Date().toLocaleString()
    };

    posts.unshift(post);
    savePosts();
    renderPosts();
}


function renderPosts() {
    let feed = document.getElementById("postFeed");
    feed.innerHTML = "";

    let filtered = filterPosts();
    let sorted = sortPosts(filtered);

    sorted.forEach(post => {
        let html = `
            <div class="card p-3 mb-3 post-card">
                <div class="d-flex justify-content-between">
                    <strong>${post.user}</strong>
                    <small>${post.date}</small>
                </div>

                <p class="mt-2">${post.text}</p>

                ${post.image ? `<img src="${post.image}" class="mt-2">` : ""}

                <div class="d-flex gap-3 mt-3">
                    <span class="reaction-btn" onclick="toggleLike(${post.id})">
                        ❤️ ${post.likes}
                    </span>

                    ${Object.keys(post.reactions)
                        .map(r => `<span onclick="react(${post.id}, '${r}')" class="reaction-btn">${r} ${post.reactions[r]}</span>`)
                        .join("")}
                </div>

                <div class="mt-3 d-flex gap-2">
                    <button class="btn btn-warning btn-sm" onclick="editPost(${post.id})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deletePost(${post.id})">Delete</button>
                </div>
            </div>
        `;
        feed.innerHTML += html;
    });
}


function toggleLike(id) {
    let post = posts.find(p => p.id === id);

    if (!post.likedBy) post.likedBy = [];
    if (post.likedBy.includes(user.username)) {
        post.likedBy = post.likedBy.filter(u => u !== user.username);
        post.likes--;
    } else {
        post.likedBy.push(user.username);
        post.likes++;
    }

    savePosts();
    renderPosts();
}


function react(id, emoji) {
    let post = posts.find(p => p.id === id);
    post.reactions[emoji]++;
    savePosts();
    renderPosts();
}


function editPost(id) {
    let post = posts.find(p => p.id === id);

    let newText = prompt("Edit your post:", post.text);
    if (newText !== null) {
        post.text = newText;
        savePosts();
        renderPosts();
    }
}


function deletePost(id) {
    if (!confirm("Are you sure you want to delete this post?")) return;

    posts = posts.filter(p => p.id !== id);
    savePosts();
    renderPosts();
}


document.getElementById("searchBar").addEventListener("input", renderPosts);

function filterPosts() {
    let q = document.getElementById("searchBar").value.toLowerCase();
    return posts.filter(p => p.text.toLowerCase().includes(q));
}


document.getElementById("sortOptions").addEventListener("change", renderPosts);

function sortPosts(list) {
    let v = document.getElementById("sortOptions").value;

    if (v === "latest") return list;
    if (v === "oldest") return [...list].reverse();
    if (v === "liked") return [...list].sort((a, b) => b.likes - a.likes);
}


function savePosts() {
    localStorage.setItem("posts", JSON.stringify(posts));
}


function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
}

renderPosts();
