

const AudioManager = {

  _current: null,

  _pending: null,

  _muted: false,


  init() {
    this._muted = localStorage.getItem(STORAGE.sound) === 'off';


    const unlock = () => {
      if (this._pending) {
        this.play(this._pending);
        this._pending = null;
      }
      document.removeEventListener('click',   unlock);
      document.removeEventListener('keydown', unlock);
    };
    document.addEventListener('click',   unlock);
    document.addEventListener('keydown', unlock);
  },

  /**
   * Démarre une piste (avec loop), en arrêtant la précédente.
   * @param {'menu'|'game'|'victory'} name
   */
  play(name) {
    if (this._muted) return;

    const paths = {
      menu:    'audio/menu.mp3',
      game:    'audio/jeux.mp3',
      victory: 'audio/victoir.mp3',
    };

    const path = paths[name];
    if (!path) return;

    // Arrêter la piste précédente
    if (this._current) {
      this._current.pause();
      this._current.currentTime = 0;
    }

    const audio = new Audio(path);
    audio.loop   = (name !== 'victory'); // la victoire ne boucle pas
    audio.volume = 0.5;

    const playPromise = audio.play();

    if (playPromise !== undefined) {
      playPromise
        .then(() => { this._current = audio; })
        .catch(() => {
          // Autoplay bloqué : on garde en attente jusqu'à l'interaction
          this._pending = name;
          this._current = audio;
        });
    } else {
      this._current = audio;
    }
  },

  /** Stoppe toute musique en cours. */
  stop() {
    if (this._current) {
      this._current.pause();
      this._current.currentTime = 0;
      this._current = null;
    }
    this._pending = null;
  },

  /**
   * Active ou désactive le son globalement et persiste le choix.
   * @param {boolean} muted
   */
  setMuted(muted) {
    this._muted = muted;
    localStorage.setItem(STORAGE.sound, muted ? 'off' : 'on');
    if (muted) {
      this.stop();
    }
  },

  /** @returns {boolean} */
  isMuted() { return this._muted; },
};
