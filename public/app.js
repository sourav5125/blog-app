const API_URL = "http://localhost:3000/posts";

async function loadPosts() {
  const res = await fetch(API_URL);
  const posts = await res.json();

  const postsDiv = document.getElementById("posts");

  postsDiv.innerHTML = posts.map(post => `
    <div class="post">
      <h2>${post.title}</h2>
      <p><strong>Author:</strong> ${post.author}</p>
      <p>${post.content.substring(0, 100)}...</p>

      <a href="post.html?id=${post.id}">
        <button>Read More</button>
      </a>

      <button onclick="deletePost(${post.id})">
        Delete
      </button>
    </div>
  `).join("");
}

async function loadSinglePost() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  const res = await fetch(`${API_URL}/${id}`);
  const post = await res.json();

  document.getElementById("postDetails").innerHTML = `
    <div class="post">
      <h1>${post.title}</h1>
      <p><strong>Author:</strong> ${post.author}</p>
      <p>${post.content}</p>
    </div>
  `;
}

const form = document.getElementById("postForm");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;

    if (!title.trim() || !content.trim()) {
      alert("Please fill all fields");
      return;
    }

    await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        content,
      }),
    });

    window.location.href = "index.html";
  });
}

async function deletePost(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  loadPosts();
}