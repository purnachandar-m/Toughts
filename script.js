// Dark mode toggle
const toggleBtn = document.getElementById("toggleMode");
if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("darkMode", document.body.classList.contains("dark"));
  });
  if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark");
  }
}

// Add Thought Logic
const saveBtn = document.getElementById("saveThought");
if (saveBtn) {
  saveBtn.addEventListener("click", () => {
    const text = document.getElementById("thoughtInput").value.trim();
    const category = document.getElementById("categorySelect").value;
    if (!text) return alert("Please write something!");

    const thought = {
      id: Date.now(),
      text,
      category,
      date: new Date().toLocaleString(),
    };

    const thoughts = JSON.parse(localStorage.getItem("thoughts")) || [];
    thoughts.unshift(thought);
    localStorage.setItem("thoughts", JSON.stringify(thoughts));

    alert("Thought saved successfully!");
    window.location.href = "index.html";
  });
}

// Display Thoughts
const thoughtList = document.getElementById("thoughtList");
if (thoughtList) {
  const thoughts = JSON.parse(localStorage.getItem("thoughts")) || [];
  renderThoughts(thoughts);

  const searchInput = document.getElementById("searchInput");
  const filterCategory = document.getElementById("filterCategory");

  searchInput.addEventListener("input", () => filterThoughts());
  filterCategory.addEventListener("change", () => filterThoughts());

  function filterThoughts() {
    const query = searchInput.value.toLowerCase();
    const category = filterCategory.value;
    const filtered = thoughts.filter((t) => {
      const matchesText = t.text.toLowerCase().includes(query);
      const matchesCat = category === "all" || t.category === category;
      return matchesText && matchesCat;
    });
    renderThoughts(filtered);
  }
}

// Render function
function renderThoughts(data) {
  thoughtList.innerHTML = "";
  if (data.length === 0) {
    thoughtList.innerHTML = `<p style="text-align:center;">No thoughts yet. Add one!</p>`;
    return;
  }

  data.forEach((t) => {
    const card = document.createElement("div");
    card.className = "thought-card";
    card.innerHTML = `
      <h3>${t.category}</h3>
      <p>${t.text}</p>
      <div class="timestamp">${t.date}</div>
      <button onclick="shareThought('${encodeURIComponent(
        t.text
      )}')">Share</button>
    `;
    thoughtList.appendChild(card);
  });
}

// Share Thought
function shareThought(text) {
  if (navigator.share) {
    navigator.share({
      title: "My Thought",
      text: decodeURIComponent(text),
    });
  } else {
    alert("Sharing not supported on this browser!");
  }
}
