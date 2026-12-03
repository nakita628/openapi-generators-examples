import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MorphableTargetInfoSchema } from '../components'

const t = initTRPC.create()

export const morphableTargetsRouter = t.router({
  postMorphableTargets: t.procedure
    .input(
      z.object({
        core_version: z
          .string()
          .meta({
            description:
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          })
          .exactOptional(),
        body: z.array(z.int()),
      }),
    )
    .output(z.array(z.record(z.string(), MorphableTargetInfoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
