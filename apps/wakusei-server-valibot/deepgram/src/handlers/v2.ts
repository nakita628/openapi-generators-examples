import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      callback: v.optional(v.string()),
      callback_method: v.optional(v.optional(V2SpeakPostParametersCallbackMethodSchema, 'POST')),
      mip_opt_out: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      tag: v.optional(V2SpeakPostParametersTagSchema),
      bit_rate: v.optional(
        v.pipe(
          v.optional(V2SpeakPostParametersBitRateSchema, '48000'),
          v.metadata({ default: 48000 }),
        ),
      ),
      container: v.optional(v.optional(V2SpeakPostParametersContainerSchema, 'wav')),
      encoding: v.optional(v.optional(V2SpeakPostParametersEncodingSchema, 'mp3')),
      expressivity: v.optional(
        v.pipe(
          v.optional(V2SpeakPostParametersExpressivitySchema, '0'),
          v.metadata({ default: 0 }),
        ),
      ),
      model: v.string(),
      normalize_volume: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      sample_rate: v.optional(
        v.pipe(
          v.optional(V2SpeakPostParametersSampleRateSchema, '24000'),
          v.metadata({ default: 24000 }),
        ),
      ),
      speed: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0.5, maximum: 1.5, multipleOf: 0.05 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0.5),
              v.maxValue(1.5),
              v.multipleOf(0.05),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      priority: v.optional(V2SpeakPostParametersPrioritySchema),
      text: v.pipe(
        v.string(),
        v.description(
          'The text content to be converted to speech. For English, German, Dutch, French, Hindi, Italian, Japanese, Portuguese, Russian and Spanish, the server normalizes the text (numbers, dates, abbreviations) before synthesis; the other languages are in Early Access without text normalization, so write numbers and dates out in words. May contain inline pause controls (`\\{pause:500ms\\}`, 500-3000 ms in 100 ms steps, at most 8 per request) and inline pronunciation controls (`\\{"word": "...", "pronounce": "<IPA>"\\}`, Early Access). Pronunciation cannot be combined with pause or with a `speed` other than `1.0`, and `speed` is capped at `1.15` when a pause is present. See [Speed, Pause, Pronunciation](/docs/tts-voice-controls).',
        ),
      ),
    }),
  )
  .output(SpeakV2AcceptedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
