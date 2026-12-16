import ffmpeg from "ffmpeg-static";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import {
  mkdir,
  writeFile,
  access,
  rm,
} from "node:fs/promises";
import path from "node:path";

import { videos } from "../data/videos";

const execute = promisify(execFile);

const output = path.resolve("public/media");
const temporary = path.join(output, ".render");

async function run(args: string[]) {
  if (!ffmpeg) {
    throw new Error(
      "FFmpeg is unavailable for the current operating system."
    );
  }

  await execute(
    ffmpeg,
    ["-hide_banner", "-loglevel", "error", "-y", ...args],
    {
      maxBuffer: 20 * 1024 * 1024,
    }
  );
}

async function exists(file: string) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

async function downloadPoster(url: string, target: string) {
  if (await exists(target)) return;

  let lastError: unknown;

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const source = new URL(url);

      source.searchParams.set("fm", "jpg");
      source.searchParams.delete("auto");

      const response = await fetch(source, {
        signal: AbortSignal.timeout(30000),
      });

      if (!response.ok) {
        throw new Error(`Image response: ${response.status}`);
      }

      const buffer = Buffer.from(await response.arrayBuffer());

      if (buffer.length < 1000) {
        throw new Error("Downloaded image is too small.");
      }

      await writeFile(target, buffer);
      return;
    } catch (error) {
      lastError = error;

      await new Promise((resolve) =>
        setTimeout(resolve, attempt * 1000)
      );
    }
  }

  throw lastError;
}

async function renderClip(
  image: string,
  destination: string,
  width: number,
  height: number,
  duration: number,
  index: number
) {
  const fps = 24;
  const frames = duration * fps;

  const zoom =
    index % 2 === 0
      ? `1+0.18*on/${frames}`
      : `1.18-0.18*on/${frames}`;

  const filter = [
    `scale=${width * 2}:${height * 2}:force_original_aspect_ratio=increase`,
    `crop=${width * 2}:${height * 2}`,
    "setsar=1",
    `zoompan=z='${zoom}':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=${frames}:s=${width}x${height}:fps=${fps}`,
    "eq=contrast=1.08:saturation=1.12:brightness=-0.035",
    "fade=t=in:st=0:d=0.25",
    `fade=t=out:st=${duration - 0.35}:d=0.35`,
    "format=yuv420p",
  ].join(",");

  const frequency = [110, 146.83, 164.81, 130.81][index % 4];

  await run([
    "-i",
    image,
    "-f",
    "lavfi",
    "-i",
    `sine=frequency=${frequency}:sample_rate=44100:duration=${duration}`,
    "-vf",
    filter,
    "-af",
    `volume=0.22,afade=t=in:st=0:d=0.4,afade=t=out:st=${duration - 0.5}:d=0.5`,
    "-t",
    String(duration),
    "-c:v",
    "libx264",
    "-preset",
    "veryfast",
    "-crf",
    "21",
    "-c:a",
    "aac",
    "-b:a",
    "96k",
    "-movflags",
    "+faststart",
    destination,
  ]);
}

async function renderShowreel(
  name: string,
  width: number,
  height: number
) {
  const clips: string[] = [];

  for (const [index, video] of videos.entries()) {
    const image = path.join(output, `${video.id}.jpg`);
    const clipName = `${name}-${index}.mp4`;
    const clip = path.join(temporary, clipName);

    await renderClip(image, clip, width, height, 4, index);

    clips.push(`file '${clipName}'`);
  }

  const list = path.join(temporary, `${name}.txt`);

  await writeFile(list, clips.join("\n"));

  await run([
    "-f",
    "concat",
    "-safe",
    "0",
    "-i",
    list,
    "-c",
    "copy",
    "-movflags",
    "+faststart",
    path.join(output, `${name}.mp4`),
  ]);
}

async function main() {
  await mkdir(output, { recursive: true });
  await mkdir(temporary, { recursive: true });

  for (const [index, video] of videos.entries()) {
    console.log(`Rendering ${video.client}`);

    const poster = path.join(output, `${video.id}.jpg`);

    await downloadPoster(video.posterUrl, poster);

    await renderClip(
      poster,
      path.join(output, `${video.id}.mp4`),
      720,
      1280,
      8,
      index
    );
  }

  console.log("Rendering vertical showreel");

  await renderShowreel("showreel-vertical", 720, 1280);

  console.log("Rendering widescreen showreel");

  await renderShowreel("showreel-wide", 1280, 720);

  await rm(temporary, {
    recursive: true,
    force: true,
  });

  console.log("All demo media generated successfully.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
