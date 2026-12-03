import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const isInitializedSpeakerRouter = t.router({
  getIsInitializedSpeaker: t.procedure
    .input(
      z.object({
        speaker: z.int(),
        core_version: z
          .string()
          .meta({
            description:
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          })
          .exactOptional(),
      }),
    )
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
