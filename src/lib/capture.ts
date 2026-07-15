// Snapshot helper for the AR view. The scene is really two stacked layers — the
// live camera <video> underneath and the transparent WebGL <canvas> on top — so
// there is no single element the browser can hand us as an image. Instead we
// paint both layers onto one off-screen 2D canvas, in the same order and with
// the same "cover" cropping the user sees on screen, then export a PNG.
//
// For the WebGL layer to still hold pixels by the time we read it, the R3F
// <Canvas> must be created with `preserveDrawingBuffer: true` (see ARScene).

/** Draws a source frame onto `ctx` using object-fit: cover semantics. */
function drawCover(
  ctx: CanvasRenderingContext2D,
  source: CanvasImageSource,
  sourceWidth: number,
  sourceHeight: number,
  destWidth: number,
  destHeight: number,
) {
  const scale = Math.max(destWidth / sourceWidth, destHeight / sourceHeight);
  const drawnWidth = sourceWidth * scale;
  const drawnHeight = sourceHeight * scale;
  ctx.drawImage(
    source,
    (destWidth - drawnWidth) / 2,
    (destHeight - drawnHeight) / 2,
    drawnWidth,
    drawnHeight,
  );
}

/**
 * Composites the current camera feed and 3D overlay into a single PNG and
 * triggers a download. Resolves with the file name that was saved, or rejects
 * with a friendly Error the caller can surface via a toast.
 */
export async function captureArPhoto(): Promise<string> {
  const video = document.querySelector("video") as HTMLVideoElement | null;
  const glCanvas = document.querySelector("canvas") as HTMLCanvasElement | null;

  if (!glCanvas) {
    throw new Error("The AR scene isn't ready yet — give it a moment.");
  }

  // Match the on-screen viewport, but cap the pixel ratio so huge-DPR phones
  // don't produce needlessly enormous files.
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.round(window.innerWidth * dpr);
  const height = Math.round(window.innerHeight * dpr);

  const out = document.createElement("canvas");
  out.width = width;
  out.height = height;
  const ctx = out.getContext("2d");
  if (!ctx) {
    throw new Error("Your browser wouldn't give us a canvas to draw on.");
  }

  // 1) Camera feed first (bottom layer). If the camera hasn't reported a frame
  // size yet we fall back to a plain black backdrop so the overlay still saves.
  if (video && video.videoWidth > 0 && video.videoHeight > 0) {
    drawCover(ctx, video, video.videoWidth, video.videoHeight, width, height);
  } else {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, width, height);
  }

  // 2) WebGL overlay on top, stretched to fill exactly like its CSS does.
  ctx.drawImage(glCanvas, 0, 0, width, height);

  const blob = await new Promise<Blob | null>((resolve) =>
    out.toBlob(resolve, "image/png"),
  );
  if (!blob) {
    throw new Error("Couldn't encode the photo — please try again.");
  }

  const fileName = `ar-encounters-${Date.now()}.png`;
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  // Give the download a tick to start before we release the blob URL.
  setTimeout(() => URL.revokeObjectURL(url), 1000);

  return fileName;
}
