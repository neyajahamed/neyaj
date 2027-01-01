(() => {
  const videoIds = ['McDnkgELK1I', 'asG7cwxi1sA'];
  const frame = document.getElementById('toolFrame');
  const logo = document.getElementById('backgroundMusicControl');
  const toggle = document.getElementById('backgroundMusicToggle');
  const status = document.getElementById('backgroundMusicStatus');
  const embeddedChild = !frame && window.parent !== window;

  const setStatus = message => {
    if (status) status.textContent = message;
  };

  const bindLogoControls = runAction => {
    if (!logo) return;

    let clickTimer = null;
    let firstPageClickSent = false;

    logo.addEventListener('click', () => {
      window.clearTimeout(clickTimer);
      clickTimer = window.setTimeout(() => {
        clickTimer = null;
        logo.setAttribute('aria-pressed', 'true');
        runAction('play');
      }, 250);
    });

    logo.addEventListener('dblclick', event => {
      event.preventDefault();
      window.clearTimeout(clickTimer);
      clickTimer = null;
      logo.setAttribute('aria-pressed', 'false');
      runAction('stop');
    });

    logo.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        logo.setAttribute('aria-pressed', 'true');
        runAction('play');
      }
    });

    document.addEventListener('click', event => {
      if (firstPageClickSent || logo.contains(event.target)) return;
      firstPageClickSent = true;
      runAction('enable');
    });
  };

  if (embeddedChild) {
    const sendAction = action => {
      const targetOrigin = window.location.protocol === 'file:' ? '*' : window.location.origin;
      window.parent.postMessage({ type: 'lumens-music-control', action }, targetOrigin);
    };

    if (logo) {
      bindLogoControls(sendAction);
    } else {
      const moon = document.getElementById('secret-moon-btn');
      let firstPageClickSent = false;
      document.addEventListener('click', event => {
        if (firstPageClickSent || (moon && moon.contains(event.target))) return;
        firstPageClickSent = true;
        sendAction('enable');
      });
    }

    window.lumensBackgroundMusic = {
      enable: () => sendAction('enable'),
      play: () => sendAction('play'),
      stop: () => sendAction('stop'),
      toggle: () => sendAction('toggle')
    };
    return;
  }

  let playerContainer = document.getElementById('backgroundMusicPlayer');
  if (!playerContainer) {
    playerContainer = document.createElement('div');
    playerContainer.id = 'backgroundMusicPlayer';
    playerContainer.className = 'background-music-player';
    playerContainer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(playerContainer);
  }

  let currentTrackIndex = 0;
  let player = null;
  let playerReady = false;
  let userEnabledMusic = false;
  let stopRequested = false;

  const updateToggle = () => {
    if (!toggle) return;
    toggle.textContent = stopRequested ? 'Play Music' : 'Stop Music';
    toggle.setAttribute('aria-label', stopRequested ? 'Play background music' : 'Stop background music');
    toggle.setAttribute('aria-pressed', String(!stopRequested));
  };

  const playMusic = () => {
    stopRequested = false;
    userEnabledMusic = true;
    updateToggle();
    setStatus('Background music playing.');
    if (!playerReady) return;

    player.unMute();
    player.setVolume(35);
    if (player.getPlayerState() === YT.PlayerState.ENDED) {
      player.loadVideoById(videoIds[currentTrackIndex]);
    } else {
      player.playVideo();
    }
  };

  const enableMusic = () => {
    if (stopRequested) return;
    userEnabledMusic = true;
    setStatus('Background music enabled.');
    if (!playerReady) return;
    player.unMute();
    player.setVolume(35);
    player.playVideo();
  };

  const stopMusic = () => {
    stopRequested = true;
    userEnabledMusic = false;
    updateToggle();
    setStatus('Background music stopped.');
    if (playerReady) player.pauseVideo();
  };

  const runAction = action => {
    if (action === 'play') playMusic();
    else if (action === 'enable') enableMusic();
    else if (action === 'stop') stopMusic();
    else if (action === 'toggle') {
      if (stopRequested) playMusic();
      else if (!userEnabledMusic) enableMusic();
      else stopMusic();
    }
  };

  window.lumensBackgroundMusic = {
    enable: enableMusic,
    play: playMusic,
    stop: stopMusic,
    toggle: () => runAction('toggle')
  };

  if (frame) {
    window.addEventListener('message', event => {
      const localFileOrigin = window.location.protocol === 'file:' && event.origin === 'null';
      if (event.source !== frame.contentWindow || (event.origin !== window.location.origin && !localFileOrigin)) return;
      if (!event.data || event.data.type !== 'lumens-music-control') return;
      runAction(event.data.action);
    });

    if (toggle) {
      toggle.addEventListener('click', () => {
        if (stopRequested) playMusic();
        else stopMusic();
      });
    }
  } else if (!logo) {
    const moon = document.getElementById('secret-moon-btn');
    let firstPageClickSent = false;
    document.addEventListener('click', event => {
      if (firstPageClickSent || (moon && moon.contains(event.target))) return;
      firstPageClickSent = true;
      enableMusic();
    });
  }

  if (logo) bindLogoControls(runAction);

  window.onYouTubeIframeAPIReady = () => {
    const playerVars = {
      autoplay: 0,
      controls: 0,
      playsinline: 1,
      rel: 0
    };
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      playerVars.origin = window.location.origin;
    }

    player = new YT.Player(playerContainer, {
      width: '200',
      height: '200',
      videoId: videoIds[currentTrackIndex],
      playerVars,
      events: {
        onReady: event => {
          playerReady = true;
          event.target.mute();
          if (stopRequested) {
            event.target.pauseVideo();
            return;
          }
          event.target.playVideo();
          if (userEnabledMusic) {
            event.target.unMute();
            event.target.setVolume(35);
          }
        },
        onStateChange: event => {
          if (event.data !== YT.PlayerState.ENDED || stopRequested) return;
          currentTrackIndex = (currentTrackIndex + 1) % videoIds.length;
          if (userEnabledMusic) {
            event.target.unMute();
            event.target.setVolume(35);
          } else {
            event.target.mute();
          }
          event.target.loadVideoById(videoIds[currentTrackIndex]);
        },
        onAutoplayBlocked: () => {
          setStatus('Music autoplay was blocked. Click the page or Play Music to start.');
        },
        onError: event => {
          setStatus('A YouTube music video could not be played.');
          console.error('YouTube background music error:', event.data);
        }
      }
    });
  };

  const apiScript = document.createElement('script');
  apiScript.src = 'https://www.youtube.com/iframe_api';
  apiScript.async = true;
  apiScript.onerror = () => {
    setStatus('The YouTube music player could not be loaded.');
    console.error('Could not load the YouTube IFrame API.');
  };
  document.head.appendChild(apiScript);
})();
