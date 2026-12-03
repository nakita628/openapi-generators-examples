import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SpeakerSchema } from '../components'

const t = initTRPC.create()

export const speakersRouter = t.router({
  getSpeakers: t.procedure
    .input(
      z.object({
        core_version: z
          .string()
          .meta({
            description:
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(SpeakerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
