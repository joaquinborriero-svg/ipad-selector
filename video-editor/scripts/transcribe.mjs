// Uso: npm run transcribe -- raw-footage/clip.mp4
// Genera clip.json con timestamps por palabra, para cortar silencios y subtitular.
import path from "node:path";
import {execFileSync} from "node:child_process";
import {writeFileSync} from "node:fs";
import {transcribe, toCaptions} from "@remotion/install-whisper-cpp";

const input = process.argv[2];
if (!input) throw new Error("Falta el video: npm run transcribe -- raw-footage/clip.mp4");

const base = input.replace(/\.[^.]+$/, "");
const wav = `${base}.16k.wav`;
execFileSync("ffmpeg", ["-y", "-i", input, "-ar", "16000", "-ac", "1", wav], {stdio: "inherit"});

const whisperPath = path.join(process.cwd(), "whisper.cpp");
const output = await transcribe({
  inputPath: wav,
  whisperPath,
  whisperCppVersion: "1.5.5",
  model: "medium",
  tokenLevelTimestamps: true,
  language: "es",
});
const {captions} = toCaptions({whisperCppOutput: output});
writeFileSync(`${base}.json`, JSON.stringify(captions, null, 2));
console.log(`Subtítulos: ${base}.json (${captions.length} tokens)`);
