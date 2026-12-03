import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v2Router = t.router({
  postV2Speak: t.procedure
    .input(
      v.object({
        callback: v.optional(v.string()),
        callback_method: v.optional(V2SpeakPostParametersCallbackMethodSchema, 'POST'),
        mip_opt_out: v.optional(v.boolean(), false),
        tag: v.optional(V2SpeakPostParametersTagSchema),
        bit_rate: v.optional(V2SpeakPostParametersBitRateSchema, 48000),
        container: v.optional(V2SpeakPostParametersContainerSchema, 'wav'),
        encoding: v.optional(V2SpeakPostParametersEncodingSchema, 'mp3'),
        expressivity: v.optional(V2SpeakPostParametersExpressivitySchema, 0),
        model: v.string(),
        normalize_volume: v.optional(v.boolean(), true),
        sample_rate: v.optional(V2SpeakPostParametersSampleRateSchema, 24000),
        speed: v.optional(
          v.pipe(v.number(), v.minValue(0.5), v.maxValue(1.5), v.multipleOf(0.05)),
          1,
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
