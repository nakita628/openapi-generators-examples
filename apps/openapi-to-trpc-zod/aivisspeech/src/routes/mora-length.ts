import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccentPhraseSchema } from '../components'

const t = initTRPC.create()

export const moraLengthRouter = t.router({
  postMoraLength: t.procedure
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
        body: z.array(AccentPhraseSchema),
      }),
    )
    .output(z.array(AccentPhraseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
