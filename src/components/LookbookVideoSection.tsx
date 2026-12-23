import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { Link } from 'react-router-dom';
import { APP_ROUTES } from './Navbar';

const LOOKBOOK_VIDEO_SRC = '/assets/aistudio/school-of-denim-lookbook_75733c1d.mp4';

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function LookbookVideoSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.volume = volume;
    video.muted = isMuted;
  }, [volume, isMuted]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      const promise = video.play();
      if (promise !== undefined) {
        promise.catch(() => {
          setIsPlaying(false);
        });
      }
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    if (isMuted || volume === 0) {
      const nextVol = volume === 0 ? 0.85 : volume;
      setVolume(nextVol);
      setIsMuted(false);
      video.volume = nextVol;
      video.muted = false;
    } else {
      setIsMuted(true);
      video.muted = true;
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = parseFloat(e.target.value);
    const video = videoRef.current;
    setVolume(next);
    const nextMuted = next === 0;
    setIsMuted(nextMuted);
    if (video) {
      video.volume = next;
      video.muted = nextMuted;
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = parseFloat(e.target.value);
    const video = videoRef.current;
    setCurrentTime(nextTime);
    if (video) {
      video.currentTime = nextTime;
    }
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section
      aria-labelledby="lookbook-video-heading"
      className="w-full bg-surface-subtle border-b border-hairline"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Editorial copy column */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-6 h-0.5 bg-seafoam" aria-hidden="true" />
              <p className="text-xs font-medium tracking-[0.04em] text-seafoam-ink">
                Featured video
              </p>
            </div>

            <h2
              id="lookbook-video-heading"
              className="font-display text-3xl sm:text-5xl font-semibold leading-[1.02] tracking-[0.02em] text-soft-black [text-wrap:balance]"
            >
              The School of Denim Lookbook
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-ink-body max-w-md">
              Denim made to be seen. Style made to stand out.
            </p>

            <div className="mt-7 pt-6 border-t border-hairline w-full max-w-md flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={togglePlay}
                disabled={hasError}
                className="inline-flex items-center justify-center gap-2 h-11 px-6 text-sm font-semibold text-soft-black bg-seafoam hover:bg-seafoam-hover disabled:opacity-50 rounded-sm transition-colors whitespace-nowrap cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4" aria-hidden="true" />
                    <span>Pause Video</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                    <span>Play Lookbook</span>
                  </>
                )}
              </button>

              <Link
                to={APP_ROUTES.catalogue}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-soft-black hover:text-seafoam-ink transition-colors whitespace-nowrap"
              >
                <span>Explore catalogue</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Square 1:1 Video Player column */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end">
            <div className="w-full max-w-[540px] bg-canvas border border-hairline shadow-[0_14px_40px_rgba(23,28,27,0.08)]">
              {/* Native 1:1 square frame preserving original 720x720 proportions */}
              <div className="relative w-full aspect-square bg-soft-black overflow-hidden touch-pan-y">
                {hasError ? (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-canvas/85">
                    <p className="text-sm font-medium mb-2">
                      The lookbook video could not be loaded right now.
                    </p>
                    <p className="text-xs text-canvas/65">
                      Please refresh the page or check your connection to watch.
                    </p>
                  </div>
                ) : (
                  <>
                    <video
                      ref={videoRef}
                      width={720}
                      height={720}
                      playsInline
                      preload="metadata"
                      aria-label="The School of Denim Lookbook video"
                      onClick={togglePlay}
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      onEnded={() => {
                        setIsPlaying(false);
                        setCurrentTime(0);
                      }}
                      onLoadedMetadata={(e) => {
                        const target = e.currentTarget;
                        if (Number.isFinite(target.duration)) {
                          setDuration(target.duration);
                        }
                      }}
                      onTimeUpdate={(e) => {
                        setCurrentTime(e.currentTarget.currentTime);
                      }}
                      onError={() => setHasError(true)}
                      className="w-full h-full object-contain bg-soft-black cursor-pointer"
                    >
                      <source src={`${LOOKBOOK_VIDEO_SRC}#t=0.01`} type="video/mp4" />
                      Your browser does not support embedded video playback.
                    </video>

                    {/* Centered play button shown only while paused */}
                    {!isPlaying && (
                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label="Play The School of Denim Lookbook"
                        className="absolute inset-0 flex items-center justify-center bg-soft-black/25 hover:bg-soft-black/35 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-seafoam"
                      >
                        <span className="inline-flex items-center justify-center w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-seafoam hover:bg-seafoam-hover text-soft-black shadow-lg transition-transform duration-200 hover:scale-105">
                          <Play className="w-7 h-7 fill-current translate-x-0.5" aria-hidden="true" />
                        </span>
                      </button>
                    )}
                  </>
                )}
              </div>

              {/* Clean integrated controls bar: Play/Pause, scrub timeline, Volume/Mute */}
              {!hasError && (
                <div className="px-4 py-3 bg-canvas border-t border-hairline flex items-center gap-3">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause video' : 'Play video'}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-seafoam hover:bg-seafoam-hover text-soft-black transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-seafoam-ink"
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Play className="w-4 h-4 fill-current translate-x-[1px]" aria-hidden="true" />
                    )}
                  </button>

                  {/* Timeline scrubber */}
                  <div className="flex-1 flex items-center gap-2.5 min-w-0">
                    <span className="font-mono text-[11px] tabular-nums text-ink-muted shrink-0">
                      {formatTime(currentTime)}
                    </span>
                    <div className="relative flex-1 flex items-center h-5">
                      <div className="w-full h-1 bg-hairline rounded-full overflow-hidden">
                        <div
                          className="h-full bg-seafoam"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={duration || 100}
                        step={0.1}
                        value={currentTime}
                        onChange={handleSeek}
                        aria-label="Seek video position"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                    </div>
                    <span className="font-mono text-[11px] tabular-nums text-ink-muted shrink-0">
                      {formatTime(duration)}
                    </span>
                  </div>

                  {/* Mute + volume slider */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted || volume === 0 ? 'Unmute video' : 'Mute video'}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-sm text-soft-black hover:bg-seafoam-tint transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-seafoam-ink"
                    >
                      {isMuted || volume === 0 ? (
                        <VolumeX className="w-4 h-4 text-ink-muted" aria-hidden="true" />
                      ) : (
                        <Volume2 className="w-4 h-4 text-seafoam-ink" aria-hidden="true" />
                      )}
                    </button>

                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={isMuted ? 0 : volume}
                      onChange={handleVolumeChange}
                      aria-label="Video volume"
                      className="hidden sm:block w-16 accent-[#73C9A5] cursor-pointer"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
