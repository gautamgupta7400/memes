const defaultMemes = [
  { img: "https://i.pinimg.com/736x/e7/67/ca/e767ca21ca16b2691794297e67b2290f.jpg", caption: "OUCH!!" },
  { img: "https://i.pinimg.com/736x/a7/73/09/a77309b32b1f0fe20a19818e1cb989d4.jpg", caption: "DEAD!!😅" },
  { img: "https://i.pinimg.com/736x/fb/99/12/fb9912151cd96c9f27bba1d944dda6ca.jpg", caption: "Ab kya karu?" },
];

let memes = JSON.parse(localStorage.getItem("uploadedMemes")) || [...defaultMemes];
let likedMemes = JSON.parse(localStorage.getItem("likedMemes")) || [];
let savedMemes = JSON.parse(localStorage.getItem("savedMemes")) || [];

const gallery = document.getElementById("memeGallery");
const likedGallery = document.getElementById("likedMemesGallery");
const savedGallery = document.getElementById("savedMemesGallery");

function displayMemes(target, data, sectionType = "") {
  target.innerHTML = "";

  data.forEach((meme, index) => {
    const memeDiv = document.createElement("div");
    memeDiv.classList.add("meme");
    memeDiv.innerHTML = `
      <img src="${meme.img}" alt="meme" />
      <p class="caption">${meme.caption}</p>
      <button class="like-btn ${likedMemes.some(m=>m.img===meme.img)?'liked':''}">❤️</button>
      <button class="save-btn ${savedMemes.some(m=>m.img===meme.img)?'saved':''}">💾</button>
      ${meme.img.startsWith("data:image") ? `<button class="delete-btn">🗑️</button>` : ""}
    `;

    memeDiv.querySelector(".like-btn").addEventListener("click", () => toggleLike(meme, sectionType));
    memeDiv.querySelector(".save-btn").addEventListener("click", () => toggleSave(meme, sectionType));

    const deleteBtn = memeDiv.querySelector(".delete-btn");
    if (deleteBtn) {
      deleteBtn.addEventListener("click", () => {
        memes.splice(index, 1);
        localStorage.setItem("uploadedMemes", JSON.stringify(memes));
        displayMemes(gallery, memes);
      });
    }

    target.appendChild(memeDiv);
  });
}

function toggleLike(meme, sectionType) {
  const exists = likedMemes.find(m => m.img === meme.img);
  if (exists) likedMemes = likedMemes.filter(m => m.img !== meme.img);
  else likedMemes.push(meme);
  localStorage.setItem("likedMemes", JSON.stringify(likedMemes));
  displayMemes(gallery, memes);
  if (sectionType === "liked") displayMemes(likedGallery, likedMemes, "liked");
}

function toggleSave(meme, sectionType) {
  const exists = savedMemes.find(m => m.img === meme.img);
  if (exists) savedMemes = savedMemes.filter(m => m.img !== meme.img);
  else savedMemes.push(meme);
  localStorage.setItem("savedMemes", JSON.stringify(savedMemes));
  displayMemes(gallery, memes);
  if (sectionType === "saved") displayMemes(savedGallery, savedMemes, "saved");
}

document.getElementById("likedMemesBtn").addEventListener("click", () => displayMemes(likedGallery, likedMemes, "liked"));
document.getElementById("savedMemesBtn").addEventListener("click", () => displayMemes(savedGallery, savedMemes, "saved"));

// Upload Meme
document.getElementById("uploadBtn").addEventListener("click", () => {
  const fileInput = document.getElementById("memeFile");
  const captionInput = document.getElementById("memeCaption");

  if (!fileInput.files.length) return alert("Please select an image!");

  const file = fileInput.files[0];
  const reader = new FileReader();
  reader.onload = e => {
    const newMeme = { img: e.target.result, caption: captionInput.value || "Untitled Meme" };
    memes.unshift(newMeme);
    localStorage.setItem("uploadedMemes", JSON.stringify(memes));
    displayMemes(gallery, memes);
    fileInput.value = "";
    captionInput.value = "";
  };
  reader.readAsDataURL(file);
});

document.getElementById("themeToggle").addEventListener("click", () => document.body.classList.toggle("dark-mode"));
document.getElementById("uploadToggle").addEventListener("click", () => document.getElementById("uploadPortal").classList.toggle("hidden"));
displayMemes(gallery, memes);
