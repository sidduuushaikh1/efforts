document.addEventListener("DOMContentLoaded", () => {
  const envelope = document.getElementById("envelopeWrapper");
  if (envelope) {
    envelope.addEventListener("click", () => envelope.classList.toggle("opened"));
  }

  const audio = document.getElementById("foreverAudio");
  const playlistEl = document.getElementById("playlist");
  const titleEl = document.getElementById("songTitle");
  const artistEl = document.getElementById("songArtist");
  const statusEl = document.getElementById("audioStatus");
  const songs = window.MY_SONGS || [];
  if (!audio || !playlistEl || songs.length === 0) return;

  let activeIdx = 0;

  function renderPlaylist() {
    playlistEl.innerHTML = songs.map((s, i) => `
      <li class="${i === activeIdx ? "active" : ""}" data-idx="${i}">
        <span>🎵 ${s.title}</span>
        <small>${s.artist}</small>
      </li>
    `).join("");

    playlistEl.querySelectorAll("li").forEach((li) => {
      li.addEventListener("click", () => loadTrack(Number(li.dataset.idx), true));
    });
  }

  function loadTrack(idx, playNow) {
    activeIdx = idx;
    const s = songs[activeIdx];
    titleEl.textContent = s.title;
    artistEl.textContent = s.artist;
    audio.src = s.src;
    statusEl.textContent = "";
    renderPlaylist();

    if (playNow) {
      if (window.LoveAudio) window.LoveAudio.stop();
      audio.play().catch(() => {
        statusEl.textContent = "Tip: Is song ko sunne ke liye MP3 file 'assets/music/' folder mein add karein ❤️";
      });
    }
  }

  audio.addEventListener("ended", () => {
    loadTrack((activeIdx + 1) % songs.length, true);
  });

  loadTrack(0, false);
});