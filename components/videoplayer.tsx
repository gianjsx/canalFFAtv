"use client";

import { useEffect, useRef } from "react";
import Hls from "hls.js";

const STREAM_URL = "https://streamgdev.xyz/hls/stream1.m3u8";

export default function VideoPlayer() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hlsRef = useRef<Hls | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const streamUrl = `${STREAM_URL}?t=${Date.now()}`;

    const initPlayer = async () => {
      const HlsLib = (await import("hls.js")).default;

      if (HlsLib.isSupported()) {
        const hls = new HlsLib({
          enableWorker: true,
          lowLatencyMode: true,
        });

        hlsRef.current = hls;

        hls.loadSource(streamUrl);
        hls.attachMedia(video);

        hls.on(HlsLib.Events.MANIFEST_PARSED, () => {
          video.play().catch(() => {});
        });

        hls.on(HlsLib.Events.ERROR, (_, data) => {
          if (data.fatal) {
            hls.destroy();
            hlsRef.current = null;
          }
        });
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = streamUrl;
        video.addEventListener("loadedmetadata", () => {
          video.play().catch(() => {});
        });
      }
    };

    initPlayer();

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className="shadow-2xl md:w-full md:h-[503] h-[243] w-full"
      controls
      playsInline
      autoPlay
      muted
    />
  );
}
