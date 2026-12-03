import { os } from '@orpc/server'
import * as z from 'zod'
import {
  SpeakV2AcceptedResponseSchema,
  V2SpeakPostParametersBitRateSchema,
  V2SpeakPostParametersCallbackMethodSchema,
  V2SpeakPostParametersContainerSchema,
  V2SpeakPostParametersEncodingSchema,
  V2SpeakPostParametersExpressivitySchema,
  V2SpeakPostParametersPrioritySchema,
  V2SpeakPostParametersSampleRateSchema,
  V2SpeakPostParametersTagSchema,
} from '../components'

export const postV2Speak = os
  .route({
    method: 'POST',
    path: '/v2/speak',
    tags: ['audio'],
    summary: 'Flux Text to Speech (batch)',
    description:
      "Synthesize a complete block of text into a single audio response using Deepgram's Flux TTS batch (REST) API. Use this for pre-rendering fixed audio (IVR prompts, notifications, narration) where the whole text is known up front and you don't need incremental playback or interruption.",
    successDescription:
      'Returns the synthesized audio in the requested encoding as a binary stream. When a `callback` URL is supplied, the request is processed asynchronously and the response body is instead a JSON acknowledgement (Content-Type `application/json`) of the form {"request_id": "..."}, with the audio delivered to the callback URL. Because this endpoint is typed as a binary audio stream, SDK callers that set `callback` receive this JSON acknowledgement through the audio byte iterator as raw bytes and must join the chunks and parse `request_id` themselves.',
  })
  .input(
    z.object({
      callback: z.string().exactOptional(),
      callback_method: V2SpeakPostParametersCallbackMethodSchema.default('POST').exactOptional(),
      mip_opt_out: z.stringbool().default(false).exactOptional(),
      tag: V2SpeakPostParametersTagSchema.exactOptional(),
      bit_rate: V2SpeakPostParametersBitRateSchema.default(48000).exactOptional(),
      container: V2SpeakPostParametersContainerSchema.default('wav').exactOptional(),
      encoding: V2SpeakPostParametersEncodingSchema.default('mp3').exactOptional(),
      expressivity: V2SpeakPostParametersExpressivitySchema.default(0).exactOptional(),
      model: z.string(),
      normalize_volume: z.stringbool().default(true).exactOptional(),
      sample_rate: V2SpeakPostParametersSampleRateSchema.default(24000).exactOptional(),
      speed: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0.5).max(1.5).multipleOf(0.05),
        )
        .default(1)
        .exactOptional(),
      priority: V2SpeakPostParametersPrioritySchema.exactOptional(),
      text: z
        .string()
        .meta({
          description:
            'The text content to be converted to speech. For English, German, Dutch, French, Hindi, Italian, Japanese, Portuguese, Russian and Spanish, the server normalizes the text (numbers, dates, abbreviations) before synthesis; the other languages are in Early Access without text normalization, so write numbers and dates out in words. May contain inline pause controls (`\\{pause:500ms\\}`, 500-3000 ms in 100 ms steps, at most 8 per request) and inline pronunciation controls (`\\{"word": "...", "pronounce": "<IPA>"\\}`, Early Access). Pronunciation cannot be combined with pause or with a `speed` other than `1.0`, and `speed` is capped at `1.15` when a pause is present. See [Speed, Pause, Pronunciation](/docs/tts-voice-controls).',
        }),
    }),
  )
  .output(SpeakV2AcceptedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
