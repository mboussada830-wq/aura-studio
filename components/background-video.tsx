'use client';

import { useState } from 'react';

/**
 * Full-bleed, full-screen background video. Expects the animation file
 * at /public/video/coming-soon.mp4 (with an optional .webm alternate for
 * better compression/browser support, and a poster image shown before
 * the video loads or if it fails to play).
 *
 * If no video file has been added yet, this silently falls back to a
 * solid background (the page's own bg-ink) so the layout never breaks
 * while you're still producing the animation in After Effects.
 */
export function BackgroundVideo() {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return <div className="fixed inset-0 z-0 bg-ink" />;
  }

  return (
    <video
      className="fixed inset-0 z-0 h-full w-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      poster="/video/poster.jpg"
      onError={() => setHasError(true)}
    >
      <source src="/video/coming-soon.webm" type="video/webm" />
      <source src="/video/poster.jpg" type="video/mp4" />
    </video>
  );
}
