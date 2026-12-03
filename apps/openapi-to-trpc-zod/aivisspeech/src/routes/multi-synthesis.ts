import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AudioQuerySchema } from '../components'

const t = initTRPC.create()

export const multiSynthesisRouter = t.router({
  postMultiSynthesis: t.procedure
    .input(
      z.object({
        speaker: z.int(),
        enable_interrogative_upspeak: z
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
        body: z.array(AudioQuerySchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
