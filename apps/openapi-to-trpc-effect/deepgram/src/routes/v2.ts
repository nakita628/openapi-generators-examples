import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callback: Schema.optionalKey(Schema.String),
          callback_method: V2SpeakPostParametersCallbackMethodSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('POST')),
          ),
          mip_opt_out: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          tag: Schema.optionalKey(V2SpeakPostParametersTagSchema),
          bit_rate: V2SpeakPostParametersBitRateSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed(48000)),
          ),
          container: V2SpeakPostParametersContainerSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('wav')),
          ),
          encoding: V2SpeakPostParametersEncodingSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('mp3')),
          ),
          expressivity: V2SpeakPostParametersExpressivitySchema.pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          model: Schema.String,
          normalize_volume: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          sample_rate: V2SpeakPostParametersSampleRateSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed(24000)),
          ),
          speed: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0.5),
            Schema.isLessThanOrEqualTo(1.5),
            Schema.isMultipleOf(0.05),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          priority: Schema.optionalKey(V2SpeakPostParametersPrioritySchema),
          text: Schema.String.annotate({
            description:
              'The text content to be converted to speech. For English, German, Dutch, French, Hindi, Italian, Japanese, Portuguese, Russian and Spanish, the server normalizes the text (numbers, dates, abbreviations) before synthesis; the other languages are in Early Access without text normalization, so write numbers and dates out in words. May contain inline pause controls (`\\{pause:500ms\\}`, 500-3000 ms in 100 ms steps, at most 8 per request) and inline pronunciation controls (`\\{"word": "...", "pronounce": "<IPA>"\\}`, Early Access). Pronunciation cannot be combined with pause or with a `speed` other than `1.0`, and `speed` is capped at `1.15` when a pause is present. See [Speed, Pause, Pronunciation](/docs/tts-voice-controls).',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpeakV2AcceptedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
