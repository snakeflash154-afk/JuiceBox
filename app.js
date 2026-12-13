/* ============================================================
   JUICEBOX — Application logic
   Simulated playback only (no real audio streaming).
   ============================================================ */

/* =========================================================================
   1. ARTWORK GENERATOR (flat vector SVGs)
   ========================================================================= */
function generateArtworkSVG(art) {
  const { bg, fg, accent, motif } = art;
  let shapes = '';

  if (motif === 'kite') {
    shapes = `
      <rect width="160" height="160" fill="${bg}"/>
      <circle cx="118" cy="42" r="22" fill="${accent}" opacity="0.9"/>
      <polygon points="62,48 92,78 62,108 32,78" fill="${fg}"/>
      <path d="M62 108 Q68 128 54 146" stroke="${fg}" stroke-width="2.5" fill="none" opacity="0.7"/>`;
  } else if (motif === 'vinyl') {
    shapes = `
      <rect width="160" height="160" fill="${bg}"/>
      <circle cx="80" cy="80" r="52" fill="${fg}" opacity="0.12"/>
      <circle cx="80" cy="80" r="38" stroke="${fg}" stroke-width="2" fill="none" opacity="0.6"/>
      <circle cx="80" cy="80" r="18" fill="${accent}"/>
      <circle cx="80" cy="80" r="4" fill="${bg}"/>`;
  } else if (motif === 'rain') {
    shapes = `
      <rect width="160" height="160" fill="${bg}"/>
      <rect x="24" y="102" width="112" height="34" rx="4" fill="${fg}" opacity="0.16"/>
      <line x1="42" y1="28" x2="32" y2="62" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>
      <line x1="74" y1="22" x2="62" y2="68" stroke="${fg}" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
      <line x1="106" y1="34" x2="94" y2="78" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>
      <line x1="130" y1="24" x2="120" y2="58" stroke="${fg}" stroke-width="3" stroke-linecap="round" opacity="0.5"/>`;
  } else if (motif === 'bars') {
    shapes = `
      <rect width="160" height="160" fill="${bg}"/>
      <rect x="26" y="42" width="16" height="76" rx="3" fill="${accent}"/>
      <rect x="52" y="26" width="16" height="108" rx="3" fill="${fg}" opacity="0.9"/>
      <rect x="78" y="54" width="16" height="64" rx="3" fill="${fg}" opacity="0.45"/>
      <rect x="104" y="34" width="16" height="92" rx="3" fill="${accent}" opacity="0.8"/>
      <rect x="130" y="64" width="10" height="54" rx="3" fill="${fg}" opacity="0.3"/>`;
  } else if (motif === 'feather') {
    shapes = `
      <rect width="160" height="160" fill="${bg}"/>
      <path d="M38 124 C38 68 78 36 124 36 C124 84 92 124 38 124 Z" fill="${fg}" opacity="0.85"/>
      <line x1="36" y1="126" x2="120" y2="40" stroke="${bg}" stroke-width="2.5"/>
      <circle cx="48" cy="48" r="10" fill="${accent}"/>`;
  } else if (motif === 'duet') {
    shapes = `
      <rect width="160" height="160" fill="${bg}"/>
      <circle cx="62" cy="80" r="36" fill="${accent}" opacity="0.85"/>
      <circle cx="98" cy="80" r="36" fill="${fg}" opacity="0.75"/>`;
  } else if (motif === 'ghost') {
    shapes = `
      <rect width="160" height="160" fill="${bg}"/>
      <path d="M46 122 V74 A34 34 0 0 1 114 74 V122 L100 112 L86 122 L74 112 L60 122 Z" fill="${fg}" opacity="0.9"/>
      <circle cx="68" cy="74" r="4" fill="${bg}"/>
      <circle cx="92" cy="74" r="4" fill="${bg}"/>
      <circle cx="118" cy="42" r="8" fill="${accent}"/>`;
  } else {
    shapes = `
      <rect width="160" height="160" fill="${bg}"/>
      <path d="M24 116 Q80 56 136 116" stroke="${accent}" stroke-width="10" fill="none" stroke-linecap="round"/>
      <circle cx="80" cy="52" r="18" fill="${fg}" opacity="0.85"/>`;
  }

  return `<svg viewBox="0 0 160 160" class="h-full w-full block" xmlns="http://www.w3.org/2000/svg">${shapes}</svg>`;
}

/* =========================================================================
   2. DATA
   ========================================================================= */
const tracks = [
  { id: 't1', title: 'Saranggola', artist: 'Ben&Ben', rawYoutubeTitle: 'Ben&Ben - Saranggola (Official Music Video HD 4K)', duration: 268, format: 'both', plays: 98, liked: true, bpm: 84, art: { bg: '#1F242D', fg: '#E4E4E7', accent: '#F97316', motif: 'kite' },
    lyrics: [
      { t: 0, text: 'Sa bawat hangin na dumadaan' },
      { t: 28, text: 'Ikaw pa rin ang laging natatanaw' },
      { t: 60, text: 'Tulad ng saranggola sa kalangitan' },
      { t: 95, text: 'Mataas man ang lipad, hawak ang pisi' },
      { t: 132, text: 'Hindi bibitaw kahit umulan' },
      { t: 175, text: 'Uwi ka na sa tahanang tahimik' },
      { t: 215, text: 'Dito lang ako, naghihintay sa ’yo' }
    ]
  },
  { id: 't2', title: 'Ang Huling El Bimbo', artist: 'Eraserheads', rawYoutubeTitle: 'Eraserheads - Ang Huling El Bimbo [Official Remastered MV]', duration: 449, format: 'both', plays: 99, liked: true, bpm: 78, art: { bg: '#261E1D', fg: '#F4F4F5', accent: '#E07A5F', motif: 'vinyl' },
    lyrics: [
      { t: 0, text: 'Kamukha mo si Paraluman nung tayo ay bata pa' },
      { t: 45, text: 'At ang galing-galing mong sumayaw' },
      { t: 95, text: 'Mapa-boogie man o cha-cha' },
      { t: 155, text: 'Magkahawak ang ating kamay at walang kamalay-malay' },
      { t: 225, text: 'Na tinuruan mo ang puso ko na umibig na tunay' },
      { t: 310, text: 'La la la la, la la, la la la la...' }
    ]
  },
  { id: 't3', title: 'Raining in Manila', artist: 'Lola Amour', rawYoutubeTitle: 'Lola Amour - Raining in Manila (Official Lyric Video)', duration: 282, format: 'mp3', plays: 95, liked: false, bpm: 92, art: { bg: '#18222C', fg: '#CBD5E1', accent: '#38BDF8', motif: 'rain' },
    lyrics: [
      { t: 0, text: 'It’s been raining in Manila, hindi ka ba nilalamig?' },
      { t: 36, text: 'And if it’s getting colder, isipin mo na lang ako' },
      { t: 78, text: 'Mahirap bang maging masaya diyan?' },
      { t: 122, text: 'Buti na lang, may kape pa sa tabi' },
      { t: 170, text: 'It’s been raining in Manila, hindi ka ba nilalamig?' },
      { t: 220, text: 'Kahit malayo ka na, nandito pa rin ako' }
    ]
  },
  { id: 't4', title: 'Blinding Lights', artist: 'The Weeknd', rawYoutubeTitle: 'The Weeknd - Blinding Lights (Official Video) [4K]', duration: 200, format: 'both', plays: 97, liked: false, bpm: 102, art: { bg: '#24171A', fg: '#F4F4F5', accent: '#EF4444', motif: 'bars' },
    lyrics: [
      { t: 0, text: 'I’ve been tryna call, I’ve been on my own for long enough' },
      { t: 34, text: 'Maybe you can show me how to love, maybe' },
      { t: 72, text: 'I said, ooh, I’m blinded by the lights' },
      { t: 112, text: 'No, I can’t sleep until I feel your touch' },
      { t: 155, text: 'I’m running out of time, ’cause I can see the sun light up the sky' }
    ]
  },
  { id: 't5', title: 'Birds of a Feather', artist: 'Billie Eilish', rawYoutubeTitle: 'Billie Eilish - BIRDS OF A FEATHER (Official Music Video)', duration: 210, format: 'both', plays: 96, liked: true, bpm: 80, art: { bg: '#192420', fg: '#D1FAE5', accent: '#34D399', motif: 'feather' },
    lyrics: [
      { t: 0, text: 'I want you to stay ’til I’m in the grave' },
      { t: 35, text: '’Til I rot away, dead and buried' },
      { t: 74, text: 'Birds of a feather, we should stick together' },
      { t: 118, text: 'I said I’d never think I wasn’t better alone' },
      { t: 162, text: 'And I don’t know what I’m crying for' }
    ]
  },
  { id: 't6', title: 'Die With A Smile', artist: 'Lady Gaga & Bruno Mars', rawYoutubeTitle: 'Lady Gaga, Bruno Mars - Die With A Smile (Official Music Video)', duration: 251, format: 'mp4', plays: 99, liked: false, bpm: 76, art: { bg: '#231D29', fg: '#F4F4F5', accent: '#F59E0B', motif: 'duet' },
    lyrics: [
      { t: 0, text: 'Ooh, I just woke up from a dream' },
      { t: 42, text: 'Where you and I had to say goodbye' },
      { t: 88, text: 'If the world was ending, I’d wanna be next to you' },
      { t: 140, text: 'If the party was over and our time on Earth was through' },
      { t: 192, text: 'I’d wanna hold you just for a while and die with a smile' }
    ]
  },
  { id: 't7', title: 'Multo', artist: 'Cup of Joe', rawYoutubeTitle: 'Cup of Joe - Multo (Official Music Video) 1080p', duration: 236, format: 'both', plays: 94, liked: true, bpm: 82, art: { bg: '#1D1D24', fg: '#E4E4E7', accent: '#A78BFA', motif: 'ghost' },
    lyrics: [
      { t: 0, text: 'Humingang malalim, pumikit na muna' },
      { t: 40, text: 'At baka sakaling maibalik ang kahapon' },
      { t: 84, text: 'Hindi na makalaya, dinadalaw mo ’ko bawat gabi' },
      { t: 132, text: 'Wala mang nakikita, haplos mo’y ramdam pa rin' },
      { t: 184, text: 'Minumulto na ’ko ng damdamin ko' }
    ]
  },
  { id: 't8', title: 'Snooze', artist: 'SZA', rawYoutubeTitle: 'SZA - Snooze (Official Audio / Visual)', duration: 202, format: 'mp3', plays: 92, liked: false, bpm: 86, art: { bg: '#211F1B', fg: '#FDE68A', accent: '#F97316', motif: 'horizon' },
    lyrics: [
      { t: 0, text: 'I’ll touch that fire for you, I do that three, four times again' },
      { t: 44, text: 'How can I snooze and miss the moment?' },
      { t: 92, text: 'You just too important, nobody do body like you do' },
      { t: 144, text: 'I can’t lose when I’m with you' }
    ]
  }
];

let mixtapes = [
  { id: 'm1', name: 'Late Night Commute', trackIds: ['t1', 't3', 't7', 't8'] },
  { id: 'm2', name: 'OPM Essentials', trackIds: ['t1', 't2', 't3', 't7'] },
  { id: 'm3', name: 'Study Beats', trackIds: ['t5', 't8', 't3'] }
];

let downloadHistory = [
  { id: 'd1', title: 'Saranggola', artist: 'Ben&Ben', format: 'MP3', quality: '320kbps', size: '10.2 MB', savedAt: '10 mins ago' },
  { id: 'd2', title: 'Die With A Smile', artist: 'Lady Gaga & Bruno Mars', format: 'MP4', quality: '1080p', size: '45.2 MB', savedAt: '1 hour ago' },
  { id: 'd3', title: 'Multo', artist: 'Cup of Joe', format: 'MP3', quality: '192kbps', size: '5.8 MB', savedAt: 'Yesterday' }
];

let batchItems = [
  { id: 'b1', title: 'Saranggola', artist: 'Ben&Ben', duration: 268, selected: true },
  { id: 'b2', title: 'Raining in Manila', artist: 'Lola Amour', duration: 282, selected: true },
  { id: 'b3', title: 'Multo', artist: 'Cup of Joe', duration: 236, selected: true },
  { id: 'b4', title: 'Snooze', artist: 'SZA', duration: 202, selected: false }
];

const faqs = [
  { q: 'How does YouTube search work on Juicebox?', a: 'Type any song title, artist name, or paste a direct YouTube URL into the top search bar. Juicebox fetches clean results without pop-ups, redirects, or fake download buttons.' },
  { q: 'Can I download both MP3 (Audio) and MP4 (Video)?', a: 'Yes. Every card and the persistent bottom player include one-click MP3 and MP4 buttons. You can also choose custom bitrates (128kbps–320kbps) or resolutions (360p–1080p) inside the Trim & Download modal.' },
  { q: 'What is Smart Auto-Tagging?', a: 'YouTube video titles are often cluttered with tags like "(Official Music Video HD 4K)". Juicebox automatically strips that noise and embeds clean song titles, artist names, and cover art into your file metadata.' },
  { q: 'How does the Intro/Outro Trimmer work?', a: 'Click the scissors icon on any track card to open the Trim & Download modal. Drag the start and end handles across the waveform to cut out long cinematic intros or talking skits before saving.' }
];

/* =========================================================================
   3. STATE
   ========================================================================= */
const state = {
  view: 'home',
  libraryTab: 'mixtapes',
  searchQuery: '',
  formatFilter: 'all',
  activeMixtapeId: null,
  activeMixtapeQueue: null,
  currentTrackIndex: 0,
  currentTime: 0,
  isPlaying: false,
  volume: 0.8,
  shuffle: false,
  repeat: false,
  videoMode: false,
  rightPanel: null,
  fx: { slowed: false, bass: false },
  sleepTimerMinutes: 0,
  sleepRemainingSec: 0,
  trimTrackId: null,
  addMixtapeTrackId: null,
  modalFormat: 'MP3',
  trimStartPct: 0,
  trimEndPct: 100
};

let playbackTimer = null;
let lastTickTime = 0;
let sleepTimerInterval = null;

/* =========================================================================
   4. HELPERS
   ========================================================================= */
function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r < 10 ? '0' : ''}${r}`;
}

function showToast(message, sub = '') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'pointer-events-auto flex items-center gap-3 rounded-lg border border-border bg-elevated px-4 py-3 text-[13px] text-textPrimary shadow-xl transition-all duration-200 translate-y-[-6px] opacity-0';
  toast.innerHTML = `
    <span class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
      <svg class="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
    </span>
    <div class="min-w-0">
      <p class="font-medium leading-tight">${message}</p>
      ${sub ? `<p class="mt-0.5 text-[11.5px] text-textMuted">${sub}</p>` : ''}
    </div>`;
  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.remove('translate-y-[-6px]', 'opacity-0'));
  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-[-6px]');
    setTimeout(() => toast.remove(), 220);
  }, 3000);
}

/* =========================================================================
   5. SIMULATED PLAYBACK ENGINE
   ========================================================================= */
function startPlaybackTimer() {
  stopPlaybackTimer();
  lastTickTime = performance.now();
  playbackTimer = setInterval(tickPlayback, 200);
}

function stopPlaybackTimer() {
  if (playbackTimer) {
    clearInterval(playbackTimer);
    playbackTimer = null;
  }
}

function tickPlayback() {
  if (!state.isPlaying) return;
  const now = performance.now();
  const delta = (now - lastTickTime) / 1000;
  lastTickTime = now;

  const track = tracks[state.currentTrackIndex];
  if (!track) return;

  state.currentTime += delta;

  if (state.currentTime >= track.duration) {
    if (state.repeat) {
      state.currentTime = 0;
    } else {
      nextTrack(true);
      return;
    }
  }
  updateProgressUI();
}

function updateProgressUI() {
  const track = tracks[state.currentTrackIndex];
  if (!track) return;
  const currentEl = document.getElementById('currentTimeEl');
  const slider = document.getElementById('progressSlider');
  if (currentEl) currentEl.textContent = formatTime(state.currentTime);
  if (slider) slider.value = state.currentTime;
  if (state.rightPanel === 'lyrics') updateActiveLyricLine();
}

/* =========================================================================
   6. PLAYER CONTROLS
   ========================================================================= */
function togglePlay() {
  state.isPlaying = !state.isPlaying;
  if (state.isPlaying) {
    startPlaybackTimer();
  } else {
    stopPlaybackTimer();
  }
  updatePlayerUI();
  renderTrackGrid();
}

function playTrackById(id) {
  const idx = tracks.findIndex(t => t.id === id);
  if (idx === -1) return;
  state.currentTrackIndex = idx;
  state.currentTime = 0;
  state.isPlaying = true;
  state.activeMixtapeQueue = null;
  startPlaybackTimer();
  updatePlayerUI();
  renderTrackGrid();
  if (state.rightPanel === 'queue') renderQueue();
}

function nextTrack(auto = false) {
  let nextIdx;
  if (state.shuffle) {
    do { nextIdx = Math.floor(Math.random() * tracks.length); }
    while (nextIdx === state.currentTrackIndex && tracks.length > 1);
  } else if (state.activeMixtapeQueue && state.activeMixtapeQueue.length > 0) {
    const currentId = tracks[state.currentTrackIndex].id;
    const qIdx = state.activeMixtapeQueue.indexOf(currentId);
    const nextId = state.activeMixtapeQueue[qIdx + 1];
    if (nextId) {
      nextIdx = tracks.findIndex(t => t.id === nextId);
    } else {
      nextIdx = (state.currentTrackIndex + 1) % tracks.length;
    }
  } else {
    nextIdx = (state.currentTrackIndex + 1) % tracks.length;
  }

  state.currentTrackIndex = nextIdx;
  state.currentTime = 0;
  state.isPlaying = true;
  startPlaybackTimer();
  updatePlayerUI();
  renderTrackGrid();
  if (state.rightPanel === 'queue') renderQueue();
}

function prevTrack() {
  let prevIdx;
  if (state.currentTime > 3) {
    state.currentTime = 0;
    updateProgressUI();
    return;
  }
  prevIdx = (state.currentTrackIndex - 1 + tracks.length) % tracks.length;
  state.currentTrackIndex = prevIdx;
  state.currentTime = 0;
  state.isPlaying = true;
  startPlaybackTimer();
  updatePlayerUI();
  renderTrackGrid();
  if (state.rightPanel === 'queue') renderQueue();
}

function seekTrack(val) {
  const track = tracks[state.currentTrackIndex];
  if (!track) return;
  state.currentTime = Math.max(0, Math.min(Number(val) || 0, track.duration));
  updateProgressUI();
}

function setVolume(val) {
  state.volume = Math.max(0, Math.min(1, val / 100));
}

function toggleShuffle() {
  state.shuffle = !state.shuffle;
  document.getElementById('shuffleBtn').classList.toggle('text-accent', state.shuffle);
  showToast(state.shuffle ? 'Shuffle ON' : 'Shuffle OFF');
}

function toggleRepeat() {
  state.repeat = !state.repeat;
  document.getElementById('repeatBtn').classList.toggle('text-accent', state.repeat);
  showToast(state.repeat ? 'Repeat ON' : 'Repeat OFF');
}

function toggleLikeCurrent() {
  const track = tracks[state.currentTrackIndex];
  if (!track) return;
  track.liked = !track.liked;
  updatePlayerUI();
  renderTrackGrid();
  showToast(track.liked ? 'Liked track' : 'Unliked track', track.title);
}

function toggleVideoMode(force) {
  state.videoMode = typeof force === 'boolean' ? force : !state.videoMode;
  document.getElementById('videoModeBtn').classList.toggle('text-accent', state.videoMode);
  updatePlayerUI();
}

/* =========================================================================
   7. PLAYER UI SYNC
   ========================================================================= */
function updatePlayerUI() {
  const track = tracks[state.currentTrackIndex];
  if (!track) return;

  // Left: track info
  document.getElementById('playerTitle').textContent = track.title;
  document.getElementById('playerArtist').textContent = track.artist;
  document.getElementById('playerArt').innerHTML = generateArtworkSVG(track.art);

  // Like button
  const likeBtn = document.getElementById('likeBtn');
  likeBtn.classList.toggle('text-accent', track.liked);
  likeBtn.innerHTML = `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="${track.liked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;

  // Play/pause icons
  const playSVG = '<polygon points="6 4 20 12 6 20 6 4"/>';
  const pauseSVG = '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>';
  document.getElementById('playPauseIcon').innerHTML = state.isPlaying ? pauseSVG : playSVG;

  // Times & slider
  document.getElementById('currentTimeEl').textContent = formatTime(state.currentTime);
  document.getElementById('totalTimeEl').textContent = formatTime(track.duration);
  const slider = document.getElementById('progressSlider');
  slider.max = track.duration;
  slider.value = state.currentTime;

  // Shuffle/repeat active states
  document.getElementById('shuffleBtn').classList.toggle('text-accent', state.shuffle);
  document.getElementById('repeatBtn').classList.toggle('text-accent', state.repeat);

  // PiP
  const pip = document.getElementById('pipPlayer');
  pip.classList.toggle('hidden', !state.videoMode);
  if (state.videoMode) {
    document.getElementById('pipTitle').textContent = track.title;
    document.getElementById('pipArtist').textContent = track.artist;
    document.getElementById('pipInnerArt').innerHTML = generateArtworkSVG(track.art);
    document.getElementById('pipPlayIcon').innerHTML = state.isPlaying ? pauseSVG : playSVG;
    document.getElementById('pipDisc').classList.toggle('pip-paused', !state.isPlaying);

    const backdrop = document.getElementById('pipArtworkBackdrop');
    backdrop.style.background = `radial-gradient(circle at center, ${track.art.accent}55, ${track.art.bg})`;
  }
}

/* =========================================================================
   8. NAVIGATION
   ========================================================================= */
function toggleMobileSidebar(open) {
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('mobileBackdrop');
  sidebar.classList.toggle('-translate-x-full', !open);
  backdrop.classList.toggle('hidden', !open);
}

function switchView(viewName) {
  state.view = viewName;
  if (viewName !== 'home') {
    state.activeMixtapeId = null;
    state.activeMixtapeQueue = null;
  }

  document.querySelectorAll('.nav-btn').forEach(btn => {
    const active = btn.dataset.nav === viewName;
    btn.className = `nav-btn flex w-full items-center gap-3 rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors ${
      active ? 'bg-elevated text-textPrimary' : 'text-textMuted hover:bg-elevated/60 hover:text-textPrimary'
    }`;
  });

  const homeSec = document.getElementById('view-home');
  const libSec = document.getElementById('view-library');
  const faqSec = document.getElementById('view-faq');
  [homeSec, libSec, faqSec].forEach(el => el.classList.add('hidden'));

  if (viewName === 'home' || viewName === 'trending') {
    homeSec.classList.remove('hidden');
    homeSec.classList.add('view-enter');
    document.getElementById('homeHeading').textContent =
      viewName === 'trending' ? 'Trending YouTube Downloads' : 'YouTube Results & Trending';
    document.getElementById('homeSubheading').textContent =
      viewName === 'trending'
        ? 'Most streamed and saved music videos across Juicebox today.'
        : 'Clean, ad-free streaming with instant MP3/MP4 saving and Smart Auto-Tagging.';
    renderTrackGrid();
    renderSidebarMixtapes();
    setTimeout(() => homeSec.classList.remove('view-enter'), 200);
  } else if (viewName === 'library') {
    libSec.classList.remove('hidden');
    switchLibraryTab(state.libraryTab);
  } else if (viewName === 'faq') {
    faqSec.classList.remove('hidden');
    renderFAQ();
  }

  toggleMobileSidebar(false);
}

function switchLibraryTab(tab) {
  state.libraryTab = tab;
  document.querySelectorAll('.lib-tab').forEach(btn => {
    const active = btn.dataset.libtab === tab;
    btn.className = `lib-tab rounded-md px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
      active ? 'bg-elevated text-textPrimary' : 'text-textMuted hover:text-textPrimary'
    }`;
  });
  document.getElementById('lib-mixtapes').classList.toggle('hidden', tab !== 'mixtapes');
  document.getElementById('lib-history').classList.toggle('hidden', tab !== 'history');
  document.getElementById('lib-batch').classList.toggle('hidden', tab !== 'batch');

  if (tab === 'mixtapes') renderLibraryMixtapes();
  if (tab === 'history') renderDownloadHistory();
  if (tab === 'batch') renderBatchItems();
}

function openBatchDownloader() {
  state.libraryTab = 'batch';
  switchView('library');
}

/* =========================================================================
   9. SEARCH & FILTER
   ========================================================================= */
function handleSearch(val) {
  state.searchQuery = val.trim();
  document.getElementById('clearSearchBtn').classList.toggle('hidden', !state.searchQuery);
  const isYT = /youtube\.com|youtu\.be/i.test(state.searchQuery);
  const banner = document.getElementById('urlDetectBanner');
  if (isYT) {
    banner.classList.remove('hidden');
    document.getElementById('urlDetectText').textContent = state.searchQuery;
  } else {
    banner.classList.add('hidden');
  }
  if (state.view !== 'home' && state.view !== 'trending') {
    switchView('home');
  } else {
    renderTrackGrid();
  }
}

function clearSearch() {
  document.getElementById('globalSearch').value = '';
  handleSearch('');
}

function setFormatFilter(fmt) {
  state.formatFilter = fmt;
  document.querySelectorAll('.fmt-pill').forEach(btn => {
    const active = btn.dataset.format === fmt;
    btn.className = `fmt-pill rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors ${
      active ? 'bg-elevated text-textPrimary' : 'text-textMuted hover:text-textPrimary'
    }`;
  });
  renderTrackGrid();
}

function quickDownloadByUrl(format) {
  const quality = format === 'MP3' ? '320kbps' : '1080p';
  const size = format === 'MP3' ? '8.4 MB' : '42.1 MB';
  triggerRealFileDownload({
    title: 'Custom YouTube Track',
    artist: 'Auto-Tagged from Link',
    format, quality, sizeLabel: size
  });
  showToast(`Saved ${format} (${quality})`, 'Added to Download History');
  clearSearch();
}

/* =========================================================================
   10. TRACK GRID
   ========================================================================= */
function renderTrackGrid() {
  const grid = document.getElementById('trackGrid');
  if (!grid) return;
  const sortVal = document.getElementById('sortSelect').value;
  const mixtapeBar = document.getElementById('activeMixtapeBar');

  let list = [...tracks];

  if (state.activeMixtapeId) {
    const m = mixtapes.find(x => x.id === state.activeMixtapeId);
    if (m) {
      list = list.filter(t => m.trackIds.includes(t.id));
      mixtapeBar.classList.remove('hidden');
      mixtapeBar.classList.add('flex');
      document.getElementById('activeMixtapeName').textContent = m.name;
    }
  } else {
    mixtapeBar.classList.add('hidden');
    mixtapeBar.classList.remove('flex');
  }

  if (state.formatFilter === 'mp3') list = list.filter(t => t.format === 'both' || t.format === 'mp3');
  else if (state.formatFilter === 'mp4') list = list.filter(t => t.format === 'both' || t.format === 'mp4');

  if (state.searchQuery && !/youtube\.com|youtu\.be/i.test(state.searchQuery)) {
    const q = state.searchQuery.toLowerCase();
    list = list.filter(t => t.title.toLowerCase().includes(q) || t.artist.toLowerCase().includes(q));
  }

  if (sortVal === 'title') list.sort((a, b) => a.title.localeCompare(b.title));
  else if (sortVal === 'duration') list.sort((a, b) => a.duration - b.duration);
  else list.sort((a, b) => b.plays - a.plays);

  document.getElementById('resultsCount').textContent = `${list.length} ${list.length === 1 ? 'track' : 'tracks'}`;

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full rounded-xl border border-border bg-surface py-12 text-center">
        <p class="text-[14px] font-medium text-textPrimary">No matching YouTube tracks found</p>
        <p class="mt-1 text-[12.5px] text-textMuted">Try another song title, artist, or paste a direct YouTube link above.</p>
      </div>`;
    return;
  }

  const activeTrack = tracks[state.currentTrackIndex];

  grid.innerHTML = list.map(track => {
    const isCurrent = activeTrack.id === track.id;
    const isPlayingThis = isCurrent && state.isPlaying;
    return `
      <article class="group flex flex-col rounded-xl border ${isCurrent ? 'border-accent/50' : 'border-border'} bg-surface p-3 transition-colors hover:bg-elevated/80">
        <div onclick="playTrackById('${track.id}')" class="relative aspect-square w-full cursor-pointer overflow-hidden rounded-lg border border-border/60 bg-bg">
          ${generateArtworkSVG(track.art)}
          <span class="absolute left-2 top-2 inline-flex items-center gap-1 rounded bg-bg/85 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-textMuted border border-border/70">
            <span class="h-1.5 w-1.5 rounded-full bg-red-500"></span>YT
          </span>
          <button onclick="event.stopPropagation(); openAddToMixtapeModal('${track.id}')" title="Add to Mixtape" class="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-md border border-border/80 bg-bg/85 text-textMuted opacity-90 sm:opacity-0 sm:group-hover:opacity-100 hover:border-accent/60 hover:text-accent transition-all">
            <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </button>
          <span class="absolute bottom-2 right-2 rounded bg-bg/85 px-1.5 py-0.5 text-[11px] font-medium text-textPrimary tabular-nums border border-border/60">${formatTime(track.duration)}</span>
          <button aria-label="Play ${track.title}" class="absolute bottom-2.5 left-2.5 flex h-10 w-10 items-center justify-center rounded-full bg-accent text-bg shadow-lg transition-all duration-150 ${isCurrent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0'} hover:bg-accentHover">
            ${isPlayingThis
              ? `<div class="flex items-end gap-[2.5px] h-3.5">
                   <span class="eq-bar-1 w-[2.5px] bg-bg rounded-full"></span>
                   <span class="eq-bar-2 w-[2.5px] bg-bg rounded-full"></span>
                   <span class="eq-bar-3 w-[2.5px] bg-bg rounded-full"></span>
                 </div>`
              : `<svg class="h-4 w-4 translate-x-[1px]" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>`}
          </button>
        </div>
        <div class="mt-3 flex-1 min-w-0">
          <h3 onclick="playTrackById('${track.id}')" class="cursor-pointer truncate text-[14px] font-semibold ${isCurrent ? 'text-accent' : 'text-textPrimary'} hover:underline">${track.title}</h3>
          <p class="mt-0.5 truncate text-[12.5px] text-textMuted">${track.artist}</p>
        </div>
        <div class="mt-3 flex items-center gap-1.5 border-t border-border/70 pt-2.5">
          <button onclick="quickSaveTrack('${track.id}', 'MP3')" class="flex-1 rounded-md border border-border bg-elevated py-1.5 text-[11.5px] font-medium text-textPrimary hover:border-accent/60 hover:text-accent transition-colors">MP3</button>
          <button onclick="quickSaveTrack('${track.id}', 'MP4')" class="flex-1 rounded-md border border-border bg-elevated py-1.5 text-[11.5px] font-medium text-textMuted hover:border-textSubtle hover:text-textPrimary transition-colors">MP4</button>
          <button onclick="openTrimModal('${track.id}')" title="Trim & Download" class="flex h-[30px] w-[32px] shrink-0 items-center justify-center rounded-md border border-border bg-elevated text-textMuted hover:border-accent/60 hover:text-accent transition-colors">
            <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>
          </button>
        </div>
      </article>`;
  }).join('');
}

/* =========================================================================
   11. MIXTAPES
   ========================================================================= */
function renderSidebarMixtapes() {
  const el = document.getElementById('sidebarMixtapes');
  if (!el) return;
  el.innerHTML = mixtapes.map(m => {
    const active = state.activeMixtapeId === m.id && state.view === 'home';
    return `
      <div class="group flex items-center justify-between rounded-lg px-2 py-1 text-[13px] transition-colors ${
        active ? 'bg-elevated text-textPrimary font-medium' : 'text-textMuted hover:bg-elevated/60 hover:text-textPrimary'
      }">
        <button onclick="selectMixtape('${m.id}')" class="flex-1 truncate text-left py-0.5 px-1">${m.name}</button>
        <div class="flex items-center gap-1">
          <button onclick="event.stopPropagation(); playMixtape('${m.id}')" title="Play Mixtape" class="rounded p-1 text-textSubtle hover:bg-hover hover:text-accent transition-colors">
            <svg class="h-3 w-3" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
          </button>
          <span class="text-[11px] text-textSubtle tabular-nums pr-0.5">${m.trackIds.length}</span>
        </div>
      </div>`;
  }).join('');
}

function selectMixtape(id) {
  state.activeMixtapeId = id;
  switchView('home');
  renderSidebarMixtapes();
}

function clearMixtapeFilter() {
  state.activeMixtapeId = null;
  state.activeMixtapeQueue = null;
  renderTrackGrid();
  renderSidebarMixtapes();
}

function playMixtape(mixtapeId) {
  const m = mixtapes.find(x => x.id === mixtapeId);
  if (!m || !m.trackIds.length) {
    showToast('Mixtape is empty', 'Add tracks using the + button on any card');
    return;
  }
  state.activeMixtapeQueue = [...m.trackIds];
  const idx = tracks.findIndex(t => t.id === m.trackIds[0]);
  if (idx === -1) return;
  state.currentTrackIndex = idx;
  state.currentTime = 0;
  state.isPlaying = true;
  startPlaybackTimer();
  updatePlayerUI();
  renderTrackGrid();
  if (state.rightPanel === 'queue') renderQueue();
  showToast(`Playing "${m.name}"`, `${m.trackIds.length} tracks queued`);
}

function playCurrentFilteredMixtape() {
  if (state.activeMixtapeId) playMixtape(state.activeMixtapeId);
}

function removeTrackFromMixtape(mixtapeId, trackId) {
  const m = mixtapes.find(x => x.id === mixtapeId);
  if (!m) return;
  const track = tracks.find(t => t.id === trackId);
  m.trackIds = m.trackIds.filter(id => id !== trackId);
  renderSidebarMixtapes();
  if (state.view === 'library' && state.libraryTab === 'mixtapes') renderLibraryMixtapes();
  if (state.activeMixtapeId === mixtapeId && state.view === 'home') renderTrackGrid();
  showToast(`Removed "${track ? track.title : 'Track'}"`, `From ${m.name}`);
}

function renderLibraryMixtapes() {
  const grid = document.getElementById('libraryMixtapesGrid');
  if (mixtapes.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full rounded-xl border border-dashed border-border bg-surface py-12 text-center">
        <p class="text-[14px] font-medium text-textPrimary">No mixtapes yet</p>
        <p class="mt-1 text-[12.5px] text-textMuted">Create your first mixtape to start organizing tracks.</p>
      </div>`;
    return;
  }
  grid.innerHTML = mixtapes.map(m => `
    <div class="rounded-xl border border-border bg-surface p-4 space-y-3 hover:border-border/80 transition-colors">
      <div class="flex items-start justify-between gap-2">
        <div class="min-w-0">
          <h3 class="truncate text-[14px] font-semibold text-textPrimary">${m.name}</h3>
          <p class="text-[11.5px] text-textMuted mt-0.5">${m.trackIds.length} tracks</p>
        </div>
        <button onclick="playMixtape('${m.id}')" class="shrink-0 rounded-md bg-accent px-2.5 py-1 text-[11.5px] font-semibold text-bg hover:bg-accentHover transition-colors">Play</button>
      </div>
      <div class="space-y-1.5">
        ${m.trackIds.length === 0
          ? '<p class="text-[12px] text-textSubtle italic py-2">Empty mixtape</p>'
          : m.trackIds.slice(0, 3).map(id => {
              const t = tracks.find(x => x.id === id);
              if (!t) return '';
              return `<div class="flex items-center justify-between gap-2 rounded-md bg-bg/60 px-2 py-1.5">
                <p class="truncate text-[12px] text-textPrimary">${t.title}</p>
                <button onclick="removeTrackFromMixtape('${m.id}', '${t.id}')" class="shrink-0 text-textSubtle hover:text-red-400 transition-colors" title="Remove">
                  <svg class="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
              </div>`;
            }).join('')}
        ${m.trackIds.length > 3 ? `<p class="text-[11px] text-textSubtle pl-2">+${m.trackIds.length - 3} more...</p>` : ''}
      </div>
    </div>`).join('');
}

function openNewMixtapeModal() {
  document.getElementById('newMixtapeInput').value = '';
  document.getElementById('mixtapeModal').classList.remove('hidden');
  setTimeout(() => document.getElementById('newMixtapeInput').focus(), 50);
}

function closeNewMixtapeModal() {
  document.getElementById('mixtapeModal').classList.add('hidden');
}

function createMixtape() {
  const name = document.getElementById('newMixtapeInput').value.trim();
  if (!name) {
    showToast('Please enter a mixtape name');
    return;
  }
  mixtapes.push({ id: 'm' + Date.now(), name, trackIds: [] });
  closeNewMixtapeModal();
  renderSidebarMixtapes();
  if (state.view === 'library' && state.libraryTab === 'mixtapes') renderLibraryMixtapes();
  showToast(`Created "${name}"`, 'Add tracks using the + button on any card');
}

function openAddToMixtapeModal(trackId) {
  const track = tracks.find(t => t.id === trackId);
  if (!track) return;
  state.addMixtapeTrackId = trackId;
  document.getElementById('addMixtapeTrackLabel').textContent = `${track.title} — ${track.artist}`;
  renderAddToMixtapeOptions();
  document.getElementById('addToMixtapeModal').classList.remove('hidden');
}

function closeAddToMixtapeModal() {
  state.addMixtapeTrackId = null;
  document.getElementById('addToMixtapeModal').classList.add('hidden');
}

function renderAddToMixtapeOptions() {
  const container = document.getElementById('addToMixtapeList');
  if (mixtapes.length === 0) {
    container.innerHTML = `<p class="text-[12px] text-textMuted text-center py-4">No mixtapes yet. Create one first.</p>`;
    return;
  }
  container.innerHTML = mixtapes.map(m => {
    const hasTrack = m.trackIds.includes(state.addMixtapeTrackId);
    return `
      <button onclick="addTrackToMixtape('${m.id}')" class="flex w-full items-center justify-between rounded-lg border border-border bg-bg px-3 py-2 text-left hover:border-accent/50 transition-colors">
        <div class="min-w-0">
          <p class="truncate text-[13px] font-medium text-textPrimary">${m.name}</p>
          <p class="text-[11px] text-textMuted">${m.trackIds.length} tracks</p>
        </div>
        ${hasTrack ? '<span class="shrink-0 text-[11px] font-medium text-emerald-400">✓ Added</span>'
                   : '<span class="shrink-0 text-[11px] font-medium text-accent">+ Add</span>'}
      </button>`;
  }).join('');
}

function addTrackToMixtape(mixtapeId) {
  const m = mixtapes.find(x => x.id === mixtapeId);
  if (!m || !state.addMixtapeTrackId) return;
  if (m.trackIds.includes(state.addMixtapeTrackId)) {
    showToast('Already in mixtape', m.name);
    return;
  }
  m.trackIds.push(state.addMixtapeTrackId);
  renderAddToMixtapeOptions();
  renderSidebarMixtapes();
  if (state.view === 'library' && state.libraryTab === 'mixtapes') renderLibraryMixtapes();
  const track = tracks.find(t => t.id === state.addMixtapeTrackId);
  showToast(`Added "${track.title}"`, `To ${m.name}`);
}

/* =========================================================================
   12. DOWNLOADS (simulated — creates a real receipt file blob)
   ========================================================================= */
function triggerRealFileDownload({ title, artist, format, quality, sizeLabel, trimNote = '' }) {
  const cleanName = `${artist} - ${title} [${quality}]`.replace(/[\\/:*?"<>|]/g, '');
  const ext = format.toLowerCase();
  const fileContent = [
    'JUICEBOX AD-FREE MEDIA EXPORT RECEIPT',
    '-----------------------------------',
    `Clean Title : ${title}`,
    `Artist      : ${artist}`,
    `Format      : ${format} (${quality})`,
    `Est. Size   : ${sizeLabel}`,
    trimNote ? `Trim Range  : ${trimNote}` : 'Trim Range  : Full Track',
    `Exported At : ${new Date().toLocaleString()}`
  ].join('\n');

  try {
    const mime = format === 'MP3' ? 'audio/mpeg' : 'video/mp4';
    const blob = new Blob([fileContent], { type: `${mime};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${cleanName}.${ext}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (_) {}

  downloadHistory.unshift({
    id: 'd' + Date.now() + Math.random().toString(36).slice(2, 5),
    title, artist, format, quality, size: sizeLabel, savedAt: 'Just now'
  });

  if (state.view === 'library' && state.libraryTab === 'history') renderDownloadHistory();
}

function quickSaveTrack(trackId, format) {
  const track = tracks.find(t => t.id === trackId);
  if (!track) return;
  const quality = format === 'MP3' ? '320kbps' : '1080p';
  const sizeLabel = format === 'MP3' ? '10.2 MB' : '45.2 MB';
  triggerRealFileDownload({ title: track.title, artist: track.artist, format, quality, sizeLabel });
  showToast(`Saved ${track.title}`, `${format} • ${quality}`);
}

function quickSaveCurrent(format) {
  const track = tracks[state.currentTrackIndex];
  if (!track) return;
  quickSaveTrack(track.id, format);
}

function renderDownloadHistory() {
  const body = document.getElementById('downloadHistoryBody');
  document.getElementById('historyCount').textContent = `${downloadHistory.length} files`;
  if (downloadHistory.length === 0) {
    body.innerHTML = `<tr><td colspan="6" class="px-4 py-8 text-center text-[12.5px] text-textMuted">No downloads yet</td></tr>`;
    return;
  }
  body.innerHTML = downloadHistory.map(d => `
    <tr class="hover:bg-elevated/40 transition-colors">
      <td class="px-4 py-3">
        <p class="text-[13px] font-medium text-textPrimary">${d.title}</p>
        <p class="text-[11.5px] text-textMuted">${d.artist}</p>
      </td>
      <td class="px-4 py-3"><span class="rounded bg-elevated px-2 py-0.5 text-[11px] font-medium text-textPrimary">${d.format}</span></td>
      <td class="px-4 py-3 text-[12px] text-textMuted">${d.quality}</td>
      <td class="px-4 py-3 text-[12px] text-textMuted tabular-nums">${d.size}</td>
      <td class="px-4 py-3 text-[12px] text-textMuted">${d.savedAt}</td>
      <td class="px-4 py-3 text-right">
        <button onclick="showToast('Re-download queued', '${d.title}')" class="text-[12px] font-medium text-accent hover:underline">Re-save</button>
      </td>
    </tr>`).join('');
}

/* =========================================================================
   13. BATCH DOWNLOADER
   ========================================================================= */
function renderBatchItems() {
  const container = document.getElementById('batchItemsList');
  if (!container) return;
  if (batchItems.length === 0) {
    container.innerHTML = '<div class="p-6 text-center text-[12px] text-textMuted">Enter a playlist URL above to load items</div>';
    return;
  }
  container.innerHTML = batchItems.map(item => `
    <label class="flex items-center gap-3 p-3 cursor-pointer hover:bg-elevated/40 transition-colors">
      <input type="checkbox" ${item.selected ? 'checked' : ''} onchange="toggleBatchItem('${item.id}', this.checked)" class="h-4 w-4 accent-accent" />
      <div class="min-w-0 flex-1">
        <p class="truncate text-[13px] font-medium text-textPrimary">${item.title}</p>
        <p class="truncate text-[11.5px] text-textMuted">${item.artist}</p>
      </div>
      <span class="text-[11.5px] text-textSubtle tabular-nums">${formatTime(item.duration)}</span>
    </label>`).join('');
}

function toggleBatchItem(id, checked) {
  const item = batchItems.find(b => b.id === id);
  if (item) item.selected = checked;
}

function fetchBatchPlaylist() {
  const url = document.getElementById('batchUrlInput').value.trim();
  if (!url) {
    showToast('Enter a playlist URL');
    return;
  }
  showToast('Loading playlist...', 'Fetching tracks');
  setTimeout(() => {
    renderBatchItems();
    showToast('Playlist loaded', `${batchItems.length} tracks found`);
  }, 500);
}

function downloadBatchSelected() {
  const selected = batchItems.filter(b => b.selected);
  if (selected.length === 0) {
    showToast('No tracks selected');
    return;
  }
  const [format, quality] = document.getElementById('batchFormatSelect').value.split('|');
  selected.forEach(item => {
    triggerRealFileDownload({
      title: item.title,
      artist: item.artist,
      format, quality,
      sizeLabel: format === 'MP3' ? '8.4 MB' : '42 MB'
    });
  });
  showToast(`Queued ${selected.length} downloads`, `${format} • ${quality}`);
}

/* =========================================================================
   14. TRIM MODAL
   ========================================================================= */
function openTrimModal(trackId) {
  const track = tracks.find(t => t.id === trackId);
  if (!track) return;
  state.trimTrackId = trackId;
  state.trimStartPct = 0;
  state.trimEndPct = 100;

  document.getElementById('trimRawSource').textContent = track.rawYoutubeTitle;
  document.getElementById('tagTitleInput').value = track.title;
  document.getElementById('tagArtistInput').value = track.artist;
  document.getElementById('trimStartInput').value = 0;
  document.getElementById('trimEndInput').value = 100;

  renderTrimWaveform();
  setModalFormat('MP3');
  updateTrimRange();

  document.getElementById('trimModal').classList.remove('hidden');
}

function closeTrimModal() {
  document.getElementById('trimModal').classList.add('hidden');
  state.trimTrackId = null;
}

function renderTrimWaveform() {
  const container = document.getElementById('trimWaveform');
  const bars = [];
  for (let i = 0; i < 60; i++) {
    const h = 20 + Math.random() * 80;
    bars.push(`<div class="flex-1 rounded-full bg-textSubtle/30" style="height: ${h}%"></div>`);
  }
  container.innerHTML = bars.join('');
}

function updateTrimRange(which) {
  const startEl = document.getElementById('trimStartInput');
  const endEl = document.getElementById('trimEndInput');
  let start = parseInt(startEl.value, 10);
  let end = parseInt(endEl.value, 10);

  if (which === 'start' && start > end - 2) { start = end - 2; startEl.value = start; }
  if (which === 'end' && end < start + 2) { end = start + 2; endEl.value = end; }

  state.trimStartPct = start;
  state.trimEndPct = end;

  const track = tracks.find(t => t.id === state.trimTrackId);
  if (!track) return;

  const startSec = Math.floor(track.duration * start / 100);
  const endSec = Math.ceil(track.duration * end / 100);
  document.getElementById('trimRangeLabel').textContent =
    `${formatTime(startSec)} — ${formatTime(endSec)} (${formatTime(endSec - startSec)})`;

  const highlight = document.getElementById('trimHighlight');
  highlight.style.left = start + '%';
  highlight.style.right = (100 - end) + '%';

  document.querySelectorAll('#trimWaveform > div').forEach((bar, i, arr) => {
    const pct = (i / arr.length) * 100;
    bar.className = pct >= start && pct <= end
      ? 'flex-1 rounded-full bg-accent/70'
      : 'flex-1 rounded-full bg-textSubtle/30';
  });
}

function setModalFormat(format) {
  state.modalFormat = format;
  document.getElementById('modalFmtMp3').className = `rounded-md py-1.5 text-[12px] font-semibold transition-colors ${format === 'MP3' ? 'bg-elevated text-textPrimary' : 'text-textMuted hover:text-textPrimary'}`;
  document.getElementById('modalFmtMp4').className = `rounded-md py-1.5 text-[12px] font-semibold transition-colors ${format === 'MP4' ? 'bg-elevated text-textPrimary' : 'text-textMuted hover:text-textPrimary'}`;

  const qualitySelect = document.getElementById('modalQualitySelect');
  if (format === 'MP3') {
    qualitySelect.innerHTML = `
      <option value="320kbps">320 kbps (Best)</option>
      <option value="256kbps">256 kbps</option>
      <option value="192kbps">192 kbps</option>
      <option value="128kbps">128 kbps</option>`;
  } else {
    qualitySelect.innerHTML = `
      <option value="1080p">1080p (Full HD)</option>
      <option value="720p">720p (HD)</option>
      <option value="480p">480p</option>
      <option value="360p">360p</option>`;
  }
}

function confirmModalDownload() {
  const track = tracks.find(t => t.id === state.trimTrackId);
  if (!track) return;

  const title = document.getElementById('tagTitleInput').value.trim() || track.title;
  const artist = document.getElementById('tagArtistInput').value.trim() || track.artist;
  const quality = document.getElementById('modalQualitySelect').value;

  const startSec = Math.floor(track.duration * state.trimStartPct / 100);
  const endSec = Math.ceil(track.duration * state.trimEndPct / 100);
  const trimNote = `${formatTime(startSec)} → ${formatTime(endSec)}`;

  triggerRealFileDownload({
    title, artist,
    format: state.modalFormat,
    quality,
    sizeLabel: state.modalFormat === 'MP3' ? '10.5 MB' : '45.2 MB',
    trimNote
  });

  closeTrimModal();
  showToast(`Saved "${title}"`, `${state.modalFormat} • ${quality} • ${trimNote}`);
}

/* =========================================================================
   15. RIGHT PANELS (Lyrics / Queue)
   ========================================================================= */
function toggleRightPanel(panel) {
  state.rightPanel = state.rightPanel === panel ? null : panel;

  const lyrics = document.getElementById('lyricsPanel');
  const queue = document.getElementById('queuePanel');
  lyrics.classList.toggle('hidden', state.rightPanel !== 'lyrics');
  lyrics.classList.toggle('flex', state.rightPanel === 'lyrics');
  queue.classList.toggle('hidden', state.rightPanel !== 'queue');
  queue.classList.toggle('flex', state.rightPanel === 'queue');

  document.getElementById('lyricsBtn').classList.toggle('text-accent', state.rightPanel === 'lyrics');
  document.getElementById('queueBtn').classList.toggle('text-accent', state.rightPanel === 'queue');

  if (state.rightPanel === 'lyrics') renderLyrics();
  if (state.rightPanel === 'queue') renderQueue();
}

function renderLyrics() {
  const track = tracks[state.currentTrackIndex];
  if (!track || !track.lyrics) return;

  document.getElementById('lyricsTrackMeta').textContent = `${track.title} — ${track.artist}`;
  const container = document.getElementById('lyricsContent');
  container.innerHTML = track.lyrics.map((line, i) => `
    <p class="lyric-line text-[14px] leading-relaxed transition-colors cursor-pointer text-textMuted hover:text-textPrimary" onclick="seekTrack(${line.t})">${line.text}</p>
  `).join('');

  updateActiveLyricLine();
}

function updateActiveLyricLine() {
  const track = tracks[state.currentTrackIndex];
  if (!track || !track.lyrics) return;
  let activeIdx = 0;
  for (let i = 0; i < track.lyrics.length; i++) {
    if (state.currentTime >= track.lyrics[i].t) activeIdx = i;
  }
  document.querySelectorAll('#lyricsContent .lyric-line').forEach((el, i) => {
    el.className = i === activeIdx
      ? 'lyric-line text-[14px] leading-relaxed transition-colors cursor-pointer text-accent font-medium'
      : 'lyric-line text-[14px] leading-relaxed transition-colors cursor-pointer text-textMuted hover:text-textPrimary';
  });
}

function renderQueue() {
  const container = document.getElementById('queueContent');
  const current = tracks[state.currentTrackIndex];
  if (!current) { container.innerHTML = ''; return; }

  let upcoming = [];
  if (state.activeMixtapeQueue && state.activeMixtapeQueue.length > 0) {
    const idx = state.activeMixtapeQueue.indexOf(current.id);
    if (idx >= 0) {
      upcoming = state.activeMixtapeQueue.slice(idx + 1)
        .map(id => tracks.find(t => t.id === id))
        .filter(Boolean);
    }
  }
  if (upcoming.length === 0) {
    upcoming = tracks.slice(state.currentTrackIndex + 1, state.currentTrackIndex + 6);
    if (upcoming.length === 0) upcoming = tracks.slice(0, 5);
  }

  container.innerHTML = `
    <div>
      <p class="text-[11px] font-semibold uppercase tracking-wider text-textSubtle mb-2">Now Playing</p>
      <div class="flex items-center gap-2.5 rounded-lg border border-accent/30 bg-accent/5 p-2.5">
        <div class="h-10 w-10 shrink-0 overflow-hidden rounded-md bg-elevated">${generateArtworkSVG(current.art)}</div>
        <div class="min-w-0 flex-1">
          <p class="truncate text-[12.5px] font-semibold text-textPrimary">${current.title}</p>
          <p class="truncate text-[11.5px] text-textMuted">${current.artist}</p>
        </div>
      </div>
    </div>
    <div>
      <p class="text-[11px] font-semibold uppercase tracking-wider text-textSubtle mb-2">Up Next</p>
      <div class="space-y-1.5">
        ${upcoming.map(t => `
          <button onclick="playTrackById('${t.id}')" class="flex w-full items-center gap-2.5 rounded-lg p-2 text-left hover:bg-elevated transition-colors">
            <div class="h-9 w-9 shrink-0 overflow-hidden rounded-md bg-elevated">${generateArtworkSVG(t.art)}</div>
            <div class="min-w-0 flex-1">
              <p class="truncate text-[12px] font-medium text-textPrimary">${t.title}</p>
              <p class="truncate text-[11px] text-textMuted">${t.artist}</p>
            </div>
            <span class="shrink-0 text-[11px] text-textSubtle tabular-nums">${formatTime(t.duration)}</span>
          </button>`).join('')}
      </div>
    </div>`;
}

/* =========================================================================
   16. FX & SLEEP TIMER
   ========================================================================= */
function toggleFxPopover(force) {
  const pop = document.getElementById('fxPopover');
  const show = typeof force === 'boolean' ? force : pop.classList.contains('hidden');
  pop.classList.toggle('hidden', !show);
}

function toggleAudioFx(type) {
  state.fx[type] = !state.fx[type];
  const btn = type === 'slowed' ? document.getElementById('fxSlowedBtn') : document.getElementById('fxBassBtn');
  btn.classList.toggle('fx-on', state.fx[type]);
  btn.classList.toggle('bg-elevated', !state.fx[type]);
  btn.classList.toggle('bg-accent', state.fx[type]);
  showToast(`${type === 'slowed' ? 'Slowed + Reverb' : 'Bass Boost'} ${state.fx[type] ? 'ON' : 'OFF'}`);
}

function setSleepTimer(minutes) {
  state.sleepTimerMinutes = minutes;
  state.sleepRemainingSec = minutes * 60;

  if (sleepTimerInterval) {
    clearInterval(sleepTimerInterval);
    sleepTimerInterval = null;
  }

  if (minutes > 0) {
    sleepTimerInterval = setInterval(() => {
      state.sleepRemainingSec--;
      if (state.sleepRemainingSec <= 0) {
        clearInterval(sleepTimerInterval);
        sleepTimerInterval = null;
        state.sleepTimerMinutes = 0;
        state.sleepRemainingSec = 0;
        state.isPlaying = false;
        stopPlaybackTimer();
        updatePlayerUI();
        updateSleepTimerUI();
        renderTrackGrid();
        showToast('Sleep Timer', 'Playback paused');
      } else {
        updateSleepTimerUI();
      }
    }, 1000);
  }
  updateSleepTimerUI();
}

function updateSleepTimerUI() {
  const el = document.getElementById('sleepTimerStatus');
  el.textContent = state.sleepTimerMinutes === 0 ? 'Off' : formatTime(state.sleepRemainingSec);

  document.querySelectorAll('.sleep-btn').forEach(btn => {
    const mins = parseInt(btn.dataset.sleep, 10);
    const active = mins === state.sleepTimerMinutes;
    btn.className = `sleep-btn rounded-md border border-border py-1 text-[11.5px] font-medium ${
      active ? 'bg-elevated text-textPrimary' : 'bg-bg text-textMuted hover:text-textPrimary'
    }`;
  });
}

/* =========================================================================
   17. FAQ
   ========================================================================= */
function renderFAQ() {
  const container = document.getElementById('faqList');
  container.innerHTML = faqs.map((f, i) => `
    <details ${i === 0 ? 'open' : ''} class="group px-5 py-4 [&_summary::-webkit-details-marker]:hidden">
      <summary class="flex cursor-pointer items-center justify-between gap-3">
        <span class="text-[13.5px] font-semibold text-textPrimary">${f.q}</span>
        <svg class="h-4 w-4 shrink-0 text-textSubtle transition-transform group-open:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="6 9 12 15 18 9"/></svg>
      </summary>
      <p class="mt-2.5 text-[12.5px] leading-relaxed text-textMuted">${f.a}</p>
    </details>`).join('');
}

/* =========================================================================
   18. INIT
   ========================================================================= */
(function init() {
  renderTrackGrid();
  renderSidebarMixtapes();
  updatePlayerUI();
  renderFAQ();

  // Initial UI state for filter pills
  setFormatFilter('all');

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if (e.target.matches('input, textarea, select')) return;
    if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
    if (e.code === 'ArrowRight' && e.shiftKey) nextTrack();
    if (e.code === 'ArrowLeft' && e.shiftKey) prevTrack();
  });

  // Close FX popover on outside click
  document.addEventListener('click', e => {
    const pop = document.getElementById('fxPopover');
    const btn = document.getElementById('fxBtn');
    if (!pop.classList.contains('hidden') && !pop.contains(e.target) && !btn.contains(e.target)) {
      pop.classList.add('hidden');
    }
  });

  // Mobile PiP drag (simple vertical/horizontal)
  (function setupPipDrag() {
    const handle = document.getElementById('pipDragHandle');
    const pip = document.getElementById('pipPlayer');
    let dragging = false, sx = 0, sy = 0, ox = 0, oy = 0;

    handle.addEventListener('mousedown', e => {
      dragging = true;
      sx = e.clientX; sy = e.clientY;
      const rect = pip.getBoundingClientRect();
      ox = rect.left; oy = rect.top;
      pip.style.right = 'auto';
      pip.style.bottom = 'auto';
      pip.style.left = ox + 'px';
      pip.style.top = oy + 'px';
      e.preventDefault();
    });
    document.addEventListener('mousemove', e => {
      if (!dragging) return;
      pip.style.left = Math.max(0, ox + (e.clientX - sx)) + 'px';
      pip.style.top = Math.max(0, oy + (e.clientY - sy)) + 'px';
    });
    document.addEventListener('mouseup', () => { dragging = false; });
  })();
})();