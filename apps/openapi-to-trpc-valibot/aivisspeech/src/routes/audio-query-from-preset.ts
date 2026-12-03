import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AudioQuerySchema } from '../components'

const t = initTRPC.create()

export const audioQueryFromPresetRouter = t.router({
  postAudioQueryFromPreset: t.procedure
    .input(
      v.object({
        text: v.string(),
        preset_id: v.pipe(v.number(), v.integer()),
        enable_katakana_english: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          ),
        ),
        core_version: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
            ),
          ),
        ),
      }),
    )
    .output(AudioQuerySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
