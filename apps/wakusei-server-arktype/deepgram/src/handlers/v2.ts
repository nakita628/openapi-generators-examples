import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'callback?': type('string'),
      'callback_method?': V2SpeakPostParametersCallbackMethodSchema,
      'mip_opt_out?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tag?': V2SpeakPostParametersTagSchema,
      'bit_rate?': V2SpeakPostParametersBitRateSchema,
      'container?': V2SpeakPostParametersContainerSchema,
      'encoding?': V2SpeakPostParametersEncodingSchema,
      'expressivity?': V2SpeakPostParametersExpressivitySchema,
      model: type('string'),
      'normalize_volume?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sample_rate?': V2SpeakPostParametersSampleRateSchema,
      'speed?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0.5 & number <= 1.5 & number % 0.05'),
      'priority?': V2SpeakPostParametersPrioritySchema,
      text: type('string').describe(
        'The text content to be converted to speech. For English, German, Dutch, French, Hindi, Italian, Japanese, Portuguese, Russian and Spanish, the server normalizes the text (numbers, dates, abbreviations) before synthesis; the other languages are in Early Access without text normalization, so write numbers and dates out in words. May contain inline pause controls (`\\{pause:500ms\\}`, 500-3000 ms in 100 ms steps, at most 8 per request) and inline pronunciation controls (`\\{"word": "...", "pronounce": "<IPA>"\\}`, Early Access). Pronunciation cannot be combined with pause or with a `speed` other than `1.0`, and `speed` is capped at `1.15` when a pause is present. See [Speed, Pause, Pronunciation](/docs/tts-voice-controls).',
      ),
    }),
  )
  .output(SpeakV2AcceptedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
