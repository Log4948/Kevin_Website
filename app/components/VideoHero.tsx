"use client";
import { useEffect, useRef, useState } from "react";

// Minimal YouTube IFrame API types
interface YTPlayer {
  playVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  destroy(): void;
}
interface YTPlayerConstructor {
  new (el: HTMLDivElement, opts: object): YTPlayer;
}
declare global {
  interface Window {
    YT: { Player: YTPlayerConstructor; PlayerState: { ENDED: number; PLAYING: number } };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface Props {
  videoId: string;
  startSeconds: number;
  endSeconds: number;
  fallbackImage: string;
  children: React.ReactNode;
}

export default function VideoHero({ videoId, startSeconds, endSeconds, fallbackImage, children }: Props) {
  const divRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const [videoPlaying, setVideoPlaying] = useState(false);

  useEffect(() => {
    function initPlayer() {
      if (!divRef.current) return;
      playerRef.current = new window.YT.Player(divRef.current, {
        videoId,
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          rel: 0,
          modestbranding: 1,
          iv_load_policy: 3,
          disablekb: 1,
          fs: 0,
          playsinline: 1,
          start: startSeconds,
          end: endSeconds,
        },
        events: {
          onReady: (e: { target: YTPlayer }) => e.target.playVideo(),
          onStateChange: (e: { data: number }) => {
            if (e.data === window.YT.PlayerState.PLAYING) {
              setVideoPlaying(true);
            }
            if (e.data === window.YT.PlayerState.ENDED) {
              playerRef.current?.seekTo(startSeconds, true);
              playerRef.current?.playVideo();
            }
          },
        },
      });
    }

    if (window.YT?.Player) {
      initPlayer();
    } else {
      window.onYouTubeIframeAPIReady = initPlayer;
      if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
        const s = document.createElement("script");
        s.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(s);
      }
    }

    return () => {
      playerRef.current?.destroy();
    };
  }, [videoId, startSeconds, endSeconds]);

  return (
    <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Fallback image — visible until video starts playing */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          backgroundImage: `url(${fallbackImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: videoPlaying ? 0 : 1,
        }}
      />

      {/* YouTube player div — API replaces this with an iframe */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          ref={divRef}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "max(100vw, calc(100vh * 16 / 9))",
            height: "max(100vh, calc(100vw * 9 / 16))",
          }}
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D1B2A]/60 via-[#0D1B2A]/50 to-[#0D1B2A]/85" />

      {children}
    </section>
  );
}
