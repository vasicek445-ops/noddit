import OpenAI from 'openai';
import type { TranscriptSegment } from './types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

/**
 * Transcribe audio/video using OpenAI Whisper with word-level timestamps.
 * Expects a publicly accessible URL to an audio file.
 */
export async function transcribeVideo(
  audioUrl: string
): Promise<TranscriptSegment[]> {
  // Fetch the audio file as a blob
  const audioResponse = await fetch(audioUrl);
  const audioBlob = await audioResponse.blob();
  const audioFile = new File([audioBlob], 'audio.mp4', {
    type: audioBlob.type,
  });

  const transcription = await openai.audio.transcriptions.create({
    model: 'whisper-1',
    file: audioFile,
    response_format: 'verbose_json',
    timestamp_granularities: ['word'],
  });

  // Map Whisper word-level response to our TranscriptSegment format
  const words = (transcription as unknown as { words: { word: string; start: number; end: number }[] }).words ?? [];

  return words.map((w) => ({
    word: w.word,
    start: w.start,
    end: w.end,
  }));
}
