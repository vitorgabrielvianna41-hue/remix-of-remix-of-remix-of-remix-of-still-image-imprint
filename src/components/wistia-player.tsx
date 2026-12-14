import { useEffect, useRef, useState } from "react";
import { Maximize, Play, Volume2, VolumeX } from "lucide-react";
import { VSL_SOURCE } from "@/config";

type WistiaPlayerProps = {
  initialTime: number;
  onPlay: () => void;
  onEnded: () => void;
  onTimeUpdate: (seconds: number, duration: number) => void;
  onError: () => void;
};

function numberProperty(player: HTMLElement, key: string) {
  const value: unknown = Reflect.get(player, key);
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

export function WistiaPlayer({ initialTime, onPlay, onEnded, onTimeUpdate, onError }: WistiaPlayerProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<HTMLElement | null>(null);
  const callbacksRef = useRef({ onPlay, onEnded, onTimeUpdate, onError });
  const initialTimeRef = useRef(initialTime);
  const [ready, setReady] = useState(false);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    callbacksRef.current = { onPlay, onEnded, onTimeUpdate, onError };
  }, [onPlay, onEnded, onTimeUpdate, onError]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const player = document.createElement("wistia-player");
    playerRef.current = player;
    player.className = "wistia-element";
    player.setAttribute("media-id", VSL_SOURCE.mediaId);
    player.setAttribute("aspect", "0.5625");
    player.setAttribute("autoplay", "false");
    player.setAttribute("resumable", "false");
    player.setAttribute("preload", "metadata");
    player.setAttribute("poster", `https://fast.wistia.com/embed/medias/${VSL_SOURCE.mediaId}/swatch`);
    player.setAttribute("player-color", "#17365D");
    player.setAttribute("aria-label", "Mensagem da Madre Helena sobre as 49 Cartas de Oração");
    player.setAttribute("do-not-track", "true");
    for (const attribute of ["big-play-button", "controls-visible-on-load", "play-bar-control", "play-pause-control", "volume-control", "fullscreen-control", "settings-control", "playback-rate-control", "quality-control", "audio-description-control", "play-pause-notifier", "copy-link-and-thumbnail"]) {
      player.setAttribute(attribute, "false");
    }
    let ended = false;
    const syncProgress = () => {
      const duration = numberProperty(player, "duration");
      const seconds = numberProperty(player, "currentTime");
      setProgress(duration > 0 ? Math.max(0, Math.min(1, seconds / duration)) : 0);
      return seconds;
    };
    const hideNativeControls = () => {
      // Aurora exposes mounted control handles; disabling their UI does not remove caption tracks.
      if ("controls" in player && player.controls && typeof player.controls === "object" && "disableControl" in player && typeof player.disableControl === "function") {
        for (const handle of Object.keys(player.controls)) player.disableControl(handle);
      }
    };
    const handleReady = () => {
      hideNativeControls();
      if (initialTimeRef.current > 0 && "currentTime" in player) player.currentTime = initialTimeRef.current;
      syncProgress();
      setReady(true);
    };
    const handleMute = () => setMuted(Reflect.get(player, "muted") === true);
    const handlePlay = () => {
      hideNativeControls();
      setPlaying(true);
      handleMute();
      callbacksRef.current.onPlay();
    };
    const handlePause = () => { setPlaying(false); syncProgress(); };
    const handleTime = () => {
      if (ended || !("currentTime" in player)) return;
      const seconds = syncProgress();
      if (seconds >= 0) callbacksRef.current.onTimeUpdate(seconds, numberProperty(player, "duration"));
    };
    const handleEnded = () => {
      if (ended) return;
      ended = true;
      setPlaying(false);
      setProgress(1);
      callbacksRef.current.onEnded();
    };
    const handleError = () => callbacksRef.current.onError();
    const listeners: [string, () => void][] = [["api-ready", handleReady], ["loaded-metadata", syncProgress], ["play", handlePlay], ["pause", handlePause], ["time-update", handleTime], ["ended", handleEnded], ["mute-change", handleMute], ["error", handleError]];
    for (const [event, handler] of listeners) player.addEventListener(event, handler);
    container.appendChild(player);

    const scripts = ["https://fast.wistia.com/player.js", `https://fast.wistia.com/embed/${VSL_SOURCE.mediaId}.js`].map((src) => {
      const existing = Array.from(document.scripts).find((script) => script.src === src);
      const script = existing ?? document.createElement("script");
      script.addEventListener("error", handleError);
      if (!existing) {
        script.src = src;
        script.async = true;
        if (src.includes("/embed/")) script.type = "module";
        document.head.appendChild(script);
      }
      return script;
    });

    return () => {
      for (const [event, handler] of listeners) player.removeEventListener(event, handler);
      scripts.forEach((script) => script.removeEventListener("error", handleError));
      if ("pause" in player && typeof player.pause === "function") player.pause();
      playerRef.current = null;
      player.remove();
    };
  }, []);

  const play = () => {
    const player = playerRef.current;
    if (!player || !("play" in player) || typeof player.play !== "function") return;
    const result: unknown = player.play();
    if (result instanceof Promise) result.catch(() => { setPlaying(false); setStarted(false); });
  };
  const start = () => {
    const player = playerRef.current;
    if (!ready || !player) return;
    if (Reflect.get(player, "muted") === true && Reflect.get(player, "paused") === false) {
      Reflect.set(player, "currentTime", 0);
      setProgress(0);
    }
    Reflect.set(player, "muted", false);
    if (numberProperty(player, "volume") === 0) Reflect.set(player, "volume", 1);
    setMuted(false);
    setStarted(true);
    play();
  };
  const togglePlayback = () => {
    if (!started) { start(); return; }
    const player = playerRef.current;
    if (playing && player && "pause" in player && typeof player.pause === "function") player.pause();
    else play();
  };
  const toggleAudio = () => {
    const player = playerRef.current;
    if (!player) return;
    Reflect.set(player, "muted", !muted);
    if (muted && numberProperty(player, "volume") === 0) Reflect.set(player, "volume", 1);
    setMuted(!muted);
  };
  const fullscreen = () => {
    const frame = frameRef.current;
    const player = playerRef.current;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else if (frame?.requestFullscreen) frame.requestFullscreen().catch(() => {});
    else if (player && "requestFullscreen" in player && typeof player.requestFullscreen === "function") player.requestFullscreen().catch(() => {});
  };

  return (
    <div ref={frameRef} className={`vsl-frame vsl-minimal ${VSL_SOURCE.orientation}`} data-vsl-player data-playing={playing}>
      <div ref={containerRef} className="wistia-container" />
      <button className="vsl-touch-surface" type="button" disabled={!ready} aria-label={playing ? "Pausar mensagem" : "Reproduzir mensagem"} onClick={togglePlayback} onKeyDown={(event) => {
        if (event.key.toLowerCase() === "m") { event.preventDefault(); toggleAudio(); }
        if (event.key.toLowerCase() === "f") { event.preventDefault(); fullscreen(); }
      }} />
      {!started ? <button className="vsl-listen-button" type="button" disabled={!ready} onClick={start}>
        <Volume2 size={27} aria-hidden="true" />
        <strong>Toque para ouvir</strong>
        <span>A mensagem da Madre Helena</span>
      </button> : !playing && <button className="vsl-resume-button" type="button" aria-label="Retomar mensagem" onClick={play}><Play size={25} fill="currentColor" aria-hidden="true" /></button>}
      <div className="vsl-accessible-controls" role="group" aria-label="Controles da mensagem">
        <button type="button" onClick={toggleAudio} aria-label={muted ? "Ativar áudio" : "Silenciar áudio"}>{muted ? <VolumeX size={19} /> : <Volume2 size={19} />}</button>
        <button type="button" onClick={fullscreen} aria-label="Alternar tela cheia"><Maximize size={19} /></button>
      </div>
      <div className="vsl-progress" role="progressbar" aria-label="Progresso da mensagem" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
        <div className="vsl-progress-fill" style={{ transform: `scaleX(${progress})` }} />
      </div>
    </div>
  );
}
