"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { videoPoster } from "@/lib/cloudinary";
import { lightboxBackdrop, lightboxCard } from "@/lib/animations";
import { cn } from "@/lib/utils";
import type { ProofItem } from "@/types";

/** Short-form items keep their phone-frame chrome in the lightbox too. */
const isShortform = (item: ProofItem) => item.category === "Short-form";

interface VideoLightboxProps {
    /** Item currently open, or null when the lightbox is closed. */
    item: ProofItem | null;
    onClose: () => void;
}

interface VideoControlsProps {
    isPlaying: boolean;
    onTogglePlay: () => void;
    isMuted: boolean;
    volume: number;
    onToggleMute: () => void;
    onVolumeChange: (value: number) => void;
}

/*
 * Bottom control bar: play/pause centered like a standard video player,
 * volume button pinned to the bottom-right corner with a vertical slider
 * that pops up on hover/focus. Sits on top of arbitrary video pixels (not
 * the page background), so it uses fixed black/white for contrast in both
 * themes — same reasoning as PhoneFrame's dynamic island.
 */
function VideoControls({
    isPlaying,
    onTogglePlay,
    isMuted,
    volume,
    onToggleMute,
    onVolumeChange,
}: VideoControlsProps) {
    return (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-center justify-center bg-gradient-to-t from-black/70 via-black/10 to-transparent px-4 pt-10 pb-4">
            <button
                type="button"
                onClick={onTogglePlay}
                aria-label={isPlaying ? "Pause" : "Play"}
                className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-black/40 text-white backdrop-blur-sm transition-colors duration-200 hover:bg-black/55"
            >
                {isPlaying ? (
                    <Pause className="h-5 w-5" strokeWidth={1.5} fill="currentColor" />
                ) : (
                    <Play className="ml-0.5 h-5 w-5" strokeWidth={1.5} fill="currentColor" />
                )}
            </button>

            <div className="group/volume pointer-events-auto absolute right-3 bottom-4">
                {/* Vertical slider popover — reveals on hover/focus of the volume control */}
                <div className="pointer-events-none absolute right-1/2 bottom-full mb-2 flex translate-x-1/2 justify-center opacity-0 transition-opacity duration-150 group-hover/volume:pointer-events-auto group-hover/volume:opacity-100 group-focus-within/volume:pointer-events-auto group-focus-within/volume:opacity-100">
                    <div className="flex h-24 w-9 items-center justify-center rounded-full border border-white/30 bg-black/50 backdrop-blur-sm">
                        <input
                            type="range"
                            min={0}
                            max={1}
                            step={0.05}
                            value={isMuted ? 0 : volume}
                            onChange={(e) => onVolumeChange(Number(e.target.value))}
                            onPointerUp={(e) => e.currentTarget.blur()}
                            aria-label="Volume"
                            className="h-1 w-16 -rotate-90 cursor-pointer accent-white"
                        />
                    </div>
                </div>

                <button
                    type="button"
                    onClick={(e) => {
                        onToggleMute();
                        e.currentTarget.blur(); {/* 👈 naya */ }
                    }}
                    aria-label={isMuted ? "Unmute" : "Mute"}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-black/40 text-white backdrop-blur-sm transition-colors duration-200 hover:bg-black/55"
                >
                    {isMuted || volume === 0 ? (
                        <VolumeX className="h-5 w-5" strokeWidth={1.5} />
                    ) : (
                        <Volume2 className="h-5 w-5" strokeWidth={1.5} />
                    )}
                </button>
            </div>
        </div>
    );
}

/*
 * Full-bleed portal lightbox for Proof videos. Click a thumbnail -> this
 * mounts over everything, locks scroll, blurs the page behind it (using
 * bg-background so it matches whichever theme is active), and swaps the
 * silent autoplay-loop video for a fresh one with sound plus custom
 * play/pause + volume controls. Closing reverses all of it and unmounts
 * cleanly.
 */
export function VideoLightbox({ item, onClose }: VideoLightboxProps) {
    const [mounted, setMounted] = useState(false);
    const [isPlaying, setIsPlaying] = useState(true);
    const [isMuted, setIsMuted] = useState(false);
    const [volume, setVolume] = useState(1);
    const videoRef = useRef<HTMLVideoElement>(null);
    const reduce = useReducedMotion();

    // Portals need a browser document; bail out on the server. This mount
    // flag is the standard SSR-safe pattern (client's first render must
    // match the server's null before flipping true post-mount).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    useEffect(() => setMounted(true), []);

    // Lock page scroll and wire up Escape-to-close while open.
    useEffect(() => {
        if (!item) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") handleClose();
        };
        window.addEventListener("keydown", handleKey);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKey);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [item]);

    // Play with sound the moment a new item opens, honoring whatever
    // volume/mute the person left set from a previous clip.
    useEffect(() => {
        if (!item) return;
        const video = videoRef.current;
        if (!video) return;
        video.volume = volume;
        video.muted = isMuted;
        video.currentTime = 0;
        void video.play().catch(() => setIsPlaying(false));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [item]);

    function handleClose() {
        // Pause before the exit animation starts so audio doesn't linger.
        videoRef.current?.pause();
        onClose();
    }

    function togglePlayback() {
        const video = videoRef.current;
        if (!video) return;
        if (video.paused) {
            void video.play();
        } else {
            video.pause();
        }
    }

    function toggleMute() {
        const video = videoRef.current;
        const nextMuted = !isMuted;
        setIsMuted(nextMuted);
        if (!video) return;
        video.muted = nextMuted;
        // Unmuting from a zero slider shouldn't come back silent.
        if (!nextMuted && volume === 0) {
            setVolume(0.5);
            video.volume = 0.5;
        }
    }

    function handleVolumeChange(next: number) {
        setVolume(next);
        setIsMuted(next === 0);
        const video = videoRef.current;
        if (!video) return;
        video.volume = next;
        video.muted = next === 0;
    }

    if (!mounted) return null;

    const shortform = item ? isShortform(item) : false;

    return createPortal(
        <AnimatePresence>
            {item && (
                <motion.div
                    key="proof-lightbox-backdrop"
                    className="fixed inset-0 z-50 flex items-center justify-center bg-background/85 p-6 backdrop-blur-md"
                    variants={reduce ? undefined : lightboxBackdrop}
                    initial={reduce ? undefined : "hidden"}
                    animate={reduce ? undefined : "visible"}
                    exit={reduce ? undefined : "hidden"}
                    onClick={handleClose}
                >
                    <button
                        type="button"
                        onClick={handleClose}
                        aria-label="Close"
                        className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-200 hover:border-accent hover:text-accent"
                    >
                        <X className="h-5 w-5" strokeWidth={1.5} />
                    </button>

                    <motion.div
                        key="proof-lightbox-card"
                        className={cn("relative", shortform ? "w-full max-w-[320px]" : "w-full max-w-3xl")}
                        variants={reduce ? undefined : lightboxCard}
                        initial={reduce ? undefined : "hidden"}
                        animate={reduce ? undefined : "visible"}
                        exit={reduce ? undefined : "exit"}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {shortform ? (
                            <PhoneFrame className="max-w-[320px]">
                                <video
                                    ref={videoRef}
                                    src={item?.src}
                                    poster={item?.src ? videoPoster(item.src) : undefined}
                                    loop
                                    playsInline
                                    className="h-full w-full object-cover"
                                    onPlay={() => setIsPlaying(true)}
                                    onPause={() => setIsPlaying(false)}
                                />
                                <VideoControls
                                    isPlaying={isPlaying}
                                    onTogglePlay={togglePlayback}
                                    isMuted={isMuted}
                                    volume={volume}
                                    onToggleMute={toggleMute}
                                    onVolumeChange={handleVolumeChange}
                                />
                            </PhoneFrame>
                        ) : (
                            <div className="relative overflow-hidden rounded-lg border border-border bg-border/40">
                                <video
                                    ref={videoRef}
                                    src={item?.src}
                                    poster={item?.src ? videoPoster(item.src) : undefined}
                                    loop
                                    playsInline
                                    className="aspect-video w-full object-cover"
                                    onPlay={() => setIsPlaying(true)}
                                    onPause={() => setIsPlaying(false)}
                                />
                                <VideoControls
                                    isPlaying={isPlaying}
                                    onTogglePlay={togglePlayback}
                                    isMuted={isMuted}
                                    volume={volume}
                                    onToggleMute={toggleMute}
                                    onVolumeChange={handleVolumeChange}
                                />
                            </div>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );
}