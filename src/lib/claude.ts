import Anthropic from '@anthropic-ai/sdk';
import type { Moment, TranscriptSegment } from './types';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

const MODEL = 'claude-haiku-4-5-20251001';

/**
 * Analyze transcript and identify 3-5 strongest moments for a Reel.
 * Returns partial Moment objects (without id, project_id, approved, created_at).
 */
export async function detectMoments(
  transcript: TranscriptSegment[]
): Promise<Pick<Moment, 'start_ts' | 'end_ts' | 'label'>[]> {
  const response = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 1024,
    system:
      'You are a video editor AI. Analyze this transcript and identify the 3-5 strongest moments for a Reel. For each moment, provide start_ts, end_ts, and label (hook/twist/cta/highlight). Return JSON array only, no markdown.',
    messages: [
      {
        role: 'user',
        content: `Transcript:\n${JSON.stringify(transcript)}`,
      },
    ],
  });

  const text =
    response.content[0].type === 'text' ? response.content[0].text : '';

  const moments: Pick<Moment, 'start_ts' | 'end_ts' | 'label'>[] =
    JSON.parse(text);

  return moments;
}

/**
 * Generate a caption and hashtags for a Reel in the specified language.
 */
export async function generateCaption(
  transcript: TranscriptSegment[],
  language: string
): Promise<{ caption: string; hashtags: string[] }> {
  const response = await anthropic.messages.create({
    model: MODEL,
    max_tokens: 1024,
    system: `You are a social media copywriter. Generate an engaging Instagram Reel caption and 5-10 relevant hashtags in ${language}. Return JSON object with "caption" (string) and "hashtags" (string array, without # prefix). No markdown.`,
    messages: [
      {
        role: 'user',
        content: `Transcript:\n${JSON.stringify(transcript)}`,
      },
    ],
  });

  const text =
    response.content[0].type === 'text' ? response.content[0].text : '';

  const result: { caption: string; hashtags: string[] } = JSON.parse(text);

  return result;
}
