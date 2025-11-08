"use client";

import { useEffect, useRef, useState } from "react";

export default function VideoPlayer({ src, poster }) {
  const wrapRef = useRef(null);
  const videoRef = useRef(null);

  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const fmt = (t) => {
    const s = Math.floor(t % 60)
      .toString()
      .padStart(2, "0");
    const m = Math.floor(t / 60).toString();
    return `${m}:${s}`;
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const onLoaded = () => {
    const v = videoRef.current;
    setDuration(v?.duration || 0);
    setIsReady(true);
  };

  const onTimeUpdate = () => {
    const v = videoRef.current;
    if (!v) return;
    setProgress((v.currentTime / (v.duration || 1)) * 100);
  };

  const onSeek = (e) => {
    const v = videoRef.current;
    if (!v) return;
    const p = Number(e.target.value);
    v.currentTime = (p / 100) * (v.duration || 0);
    setProgress(p);
  };

  const onVol = (e) => {
    const v = videoRef.current;
    if (!v) return;
    const val = Number(e.target.value);
    v.volume = val;
    setVolume(val);
    setMuted(val === 0);
    if (val > 0 && muted) setMuted(false);
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !muted;
    setMuted(!muted);
  };

  const goFull = async () => {
    const el = wrapRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await el.requestFullscreen();
    }
  };

  // کیبورد: Space (play/pause) | ←/→ (seek 5s) | M (mute) | F (full)
  useEffect(() => {
    const onKey = (e) => {
      if (!wrapRef.current?.contains(document.activeElement)) return;
      if (
        ["Space", "KeyM", "KeyF", "ArrowLeft", "ArrowRight"].includes(e.code)
      ) {
        e.preventDefault();
      }
      if (e.code === "Space") togglePlay();
      if (e.code === "KeyM") toggleMute();
      if (e.code === "KeyF") goFull();
      if (e.code === "ArrowLeft") {
        videoRef.current.currentTime = Math.max(
          0,
          videoRef.current.currentTime - 5
        );
      }
      if (e.code === "ArrowRight") {
        videoRef.current.currentTime = Math.min(
          duration,
          videoRef.current.currentTime + 5
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [duration, muted]);

  return (
    <div className="video-player" ref={wrapRef} tabIndex={0}>
      <div className="vp-screen" onClick={togglePlay}>
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          onLoadedMetadata={onLoaded}
          onTimeUpdate={onTimeUpdate}
          onEnded={() => setIsPlaying(false)}
        />
        {!isPlaying && (
          <button
            type="button"
            className="vp-bigplay"
            onClick={(e) => {
              e.stopPropagation();
              togglePlay();
            }}
            aria-label="Play"
          >
            {/* مثلث پلی */}
            <svg width="60" height="60" viewBox="0 0 60 60" aria-hidden="true">
              <circle
                cx="30"
                cy="30"
                r="30"
                fill="currentColor"
                opacity=".12"
              />
              <path d="M24 18 L24 42 L44 30 Z" fill="currentColor" />
            </svg>
          </button>
        )}
      </div>

      <div className="vp-controls">
        <button className="ctl" onClick={togglePlay} aria-label="Play/Pause">
          {isPlaying ? (
            // pause icon
            <svg width="20" height="20" viewBox="0 0 24 24">
              <rect x="6" y="4" width="4" height="16" rx="1" />
              <rect x="14" y="4" width="4" height="16" rx="1" />
            </svg>
          ) : (
            // play icon
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        <div className="time">
          {fmt((progress / 100) * (duration || 0))} / {fmt(duration || 0)}
        </div>

        <input
          className="seek"
          type="range"
          min="0"
          max="100"
          step="0.1"
          value={progress}
          onChange={onSeek}
          aria-label="Seek"
        />

        <button className="ctl" onClick={toggleMute} aria-label="Mute">
          {muted || volume === 0 ? (
            <svg width="22" height="22" viewBox="0 0 24 24">
              <path d="M5 9v6h4l5 4V5l-5 4H5zm14.5 3a5.5 5.5 0 0 0-3-4.9l-1 1.7a3.8 3.8 0 0 1 0 6.3l1 1.7a5.5 5.5 0 0 0 3-4.8z" />
              <line
                x1="3"
                y1="3"
                x2="21"
                y2="21"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          ) : (
            <svg style={{marginLeft:'.4rem' , marginTop:'.3rem'}}
              xmlns="http://www.w3.org/2000/svg"
              width="22px"
              height="22px"
              viewBox="0 0 512 512"
            >
              <path d="M276.914133,274.101547 L243.589973,247.442773 C283.38304,204.875093 283.38432,138.998827 243.588693,96.4311467 L276.912853,69.77216 C329.118507,127.992107 329.118507,215.880107 276.914133,274.101547 Z M191.749973,1.42108547e-14 L80.8957867,87.2292267 L7.10542736e-15,87.2292267 L7.10542736e-15,257.895893 L81.0208,257.895893 L191.749973,343.35424 L191.749973,1.42108547e-14 L191.749973,1.42108547e-14 Z"></path>
            </svg>
          )}
        </button>

        <input
          className="vol"
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={onVol}
          aria-label="Volume"
        />

        <button className="ctl" onClick={goFull} aria-label="Fullscreen">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20px"
            height="20px"
            viewBox="0 0 1024 1024"
          >
            <path d="m160 96.064 192 .192a32 32 0 0 1 0 64l-192-.192V352a32 32 0 0 1-64 0V96h64v.064zm0 831.872V928H96V672a32 32 0 1 1 64 0v191.936l192-.192a32 32 0 1 1 0 64l-192 .192zM864 96.064V96h64v256a32 32 0 1 1-64 0V160.064l-192 .192a32 32 0 1 1 0-64l192-.192zm0 831.872-192-.192a32 32 0 0 1 0-64l192 .192V672a32 32 0 1 1 64 0v256h-64v-.064z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
