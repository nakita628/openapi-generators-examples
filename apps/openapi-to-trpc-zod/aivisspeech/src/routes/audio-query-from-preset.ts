import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AudioQuerySchema } from '../components'

const t = initTRPC.create()

export const audioQueryFromPresetRouter = t.router({
  postAudioQueryFromPreset: t.procedure
    .input(
      z.object({
        text: z.string(),
        preset_id: z.int(),
        enable_katakana_english: z
          .boolean()
          .default(true)
          .meta({
            description:
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          })
          .exactOptional(),
        core_version: z
          .string()
          .meta({
            description:
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          })
          .exactOptional(),
      }),
    )
    .output(AudioQuerySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
