import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MorphableTargetInfoSchema } from '../components'

const t = initTRPC.create()

export const morphableTargetsRouter = t.router({
  postMorphableTargets: t.procedure
    .input(
      v.object({
        core_version: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
            ),
          ),
        ),
        body: v.array(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(v.record(v.string(), MorphableTargetInfoSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
