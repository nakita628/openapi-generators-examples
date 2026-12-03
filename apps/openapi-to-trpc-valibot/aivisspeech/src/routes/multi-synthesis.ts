import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AudioQuerySchema } from '../components'

const t = initTRPC.create()

export const multiSynthesisRouter = t.router({
  postMultiSynthesis: t.procedure
    .input(
      v.object({
        speaker: v.pipe(v.number(), v.integer()),
        enable_interrogative_upspeak: v.pipe(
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
        body: v.array(AudioQuerySchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
