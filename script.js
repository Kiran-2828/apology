const collage = document.getElementById("collage");
const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");

/* 📸 ADD ALL YOUR PHOTOS HERE */
const photos = [
  "photos/pic1.jpg",
  "photos/pic2.jpg",
  "photos/pic3.jpg",
  "photos/pic4.jpg",
  "photos/pic5.jpg",
  "photos/pic6.jpg",
  "photos/pic7.jpg"
];

/* 🧹 clear collage */
collage.innerHTML = "";

/* 🎲 create random collage */
photos.forEach(photo => {
  const div = document.createElement("div");
  div.className = "bg-img";
  div.style.backgroundImage = `url(${photo})`;

  div.style.width = Math.random() * 28 + 28 + "%";
  div.style.height = Math.random() * 28 + 28 + "%";
  div.style.top = Math.random() * 75 + "%";
  div.style.left = Math.random() * 75 + "%";

  collage.appendChild(div);
});

/* 👀 nooooo disappears & peeks elsewhere */
noBtn.addEventListener("mouseenter", () => {
  noBtn.style.opacity = "0";
  noBtn.style.pointerEvents = "none";

  setTimeout(() => {
    const x = Math.random() * (window.innerWidth - 220);
    const y = Math.random() * (window.innerHeight - 120);

    noBtn.style.position = "fixed";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;

    noBtn.style.opacity = "1";
    noBtn.style.pointerEvents = "auto";
  }, 300);
});

/* 💔 clicking nooooo */
noBtn.addEventListener("click", () => {
  document.body.innerHTML = `
    <div style="
      height:100vh;
      display:flex;
      align-items:center;
      justify-content:center;
      text-align:center;
      padding:40px;
      background:linear-gradient(135deg,#ff9a9e,#fad0c4);
      color:white;
      font-family:'Pacifico', cursive;">
      <div>
        <h1 style="font-size:42px; margin-bottom:20px;">
          I really want to spend my life with you 💔
        </h1>
        <p style="font-size:26px;">
          Please don’t leave me alone Sushuuu 🥺
        </p>
      </div>
    </div>
  `;
});

/* 🥹 clicking okieee */
yesBtn.addEventListener("click", () => {
  document.body.innerHTML = `
    <div style="
      height:100vh;
      display:flex;
      align-items:center;
      justify-content:center;
      text-align:center;
      background:linear-gradient(135deg,#ff9a9e,#fad0c4);
      color:white;
      font-family:'Pacifico', cursive;">
      <div>
        <h1 style="font-size:54px;">I love you sushuuu, Always 🥹💖</h1>
        <p style="font-size:28px;">I want to do life with you and hug you forever dummu</p>
        <p style="font-size:28px;">I'm really sorrriiii love 🥹</p>
      </div>
    </div>
  `;
});
