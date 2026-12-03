import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccentPhraseSchema } from '../components'

const t = initTRPC.create()

export const moraLengthRouter = t.router({
  postMoraLength: t.procedure
    .input(
      v.object({
        speaker: v.pipe(v.number(), v.integer()),
        core_version: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
            ),
          ),
        ),
        body: v.array(AccentPhraseSchema),
      }),
    )
    .output(v.array(AccentPhraseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
