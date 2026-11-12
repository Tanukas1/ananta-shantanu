"use client";

import React, { useRef, useState, useEffect } from "react";
import { Volume2Icon, VolumeXIcon } from "@/components/ui/Icons";

interface EnvelopeProps {
  stage: "cover" | "playing" | "invitation";
  setStage: (stage: "cover" | "playing" | "invitation") => void;
  isFading: boolean;
  setIsFading: (fading: boolean) => void;
}

export default function Envelope({
  stage,
  setStage,
  isFading,
  setIsFading,
}: EnvelopeProps) {
  const [hasStartedPlaying, setHasStartedPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (stage !== "playing" || hasStartedPlaying) return;
    const timeout = window.setTimeout(() => setStage("invitation"), 3500);
    return () => window.clearTimeout(timeout);
  }, [stage, hasStartedPlaying, setStage]);

  const handleSealClick = async () => {
    const video = videoRef.current;
    const audio = audioRef.current;
    if (!video || stage !== "cover") return;

    // 1. Opening video is completely muted
    video.muted = true;

    // 2. Start background song (Mangal Rang) on seal click
    if (audio) {
      audio.muted = false;
      setIsMuted(false);
      audio.play().catch((err) => {
        console.warn("Audio autoplay blocked:", err);
      });
    }

    setStage("playing");
    try {
      await video.play();
    } catch {
      setStage("invitation");
    }
  };

  const toggleSound = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.play().catch(() => {});
      audio.muted = false;
      setIsMuted(false);
    } else {
      audio.muted = !audio.muted;
      setIsMuted(audio.muted);
    }
  };

  return (
    <>
      {/* Background Audio (Mangal Rang) - Plays continuously & loops */}
      <audio ref={audioRef} loop preload="auto">
        <source src="/audio/mangal-rang.mp3" type="audio/mpeg" />
        <source src="/audio/mangal-rang.m4a" type="audio/mp4" />
      </audio>

      {/* Opening Envelope Stage with Wax Seal */}
      <section
        className={`opening-stage ${stage === "invitation" || (hasStartedPlaying && stage !== "cover") ? "opening-stage-hidden" : ""}`}
        aria-label="Open the wedding invitation"
      >
        <img
          className="cover-image"
          src="/images/envelope/seal-cover.webp"
          alt="Burgundy wedding envelope with a wax seal"
        />
        {stage === "cover" && (
          <>
            <button
              type="button"
              className="seal-hit rounded-full bg-transparent shadow-none focus-visible:ring-primary cursor-pointer"
              onClick={handleSealClick}
              aria-label="Tap on seal to open invitation"
              title="Open invitation"
            />
            <div className="cover-instruction" aria-hidden="true">
              <span>TAP ON SEAL</span>
              <span className="instruction-rule" /> <span>TO OPEN THE INVITATION</span>
            </div>
          </>
        )}
      </section>

      {/* Opening Animation Video (Muted) */}
      <video
        ref={videoRef}
        muted
        className={`opening-video ${hasStartedPlaying && stage === "playing" && !isFading ? "video-visible" : ""} ${isFading ? "video-fading" : ""}`}
        poster="/images/envelope/seal-cover.webp"
        playsInline
        preload="auto"
        onError={() => {
          if (stage === "playing") setStage("invitation");
        }}
        onPlaying={() => setHasStartedPlaying(true)}
        onTimeUpdate={(e) => {
          const t = e.currentTarget;
          if (t.duration && t.currentTime >= t.duration - 2 && !isFading) {
            setIsFading(true);
          }
        }}
        onEnded={() => setStage("invitation")}
        aria-hidden="true"
      >
        <source src="/images/envelope/opening-mobile.mp4" type="video/mp4" media="(max-width: 600px)" />
        <source src="/images/envelope/opening-browser.webm" type="video/webm" />
      </video>

      {/* Sound Toggle Button - Available during opening and throughout invitation scrolling */}
      {(stage === "playing" || stage === "invitation") && (
        <button
          type="button"
          className="sound-toggle rounded-full border border-primary-foreground/50 bg-primary/40 text-primary-foreground hover:bg-primary/60 inline-flex items-center justify-center cursor-pointer transition-colors"
          aria-label={isMuted ? "Unmute background music" : "Mute background music"}
          onClick={toggleSound}
        >
          {isMuted ? <VolumeXIcon size={18} /> : <Volume2Icon size={18} />}
        </button>
      )}
    </>
  );
}
