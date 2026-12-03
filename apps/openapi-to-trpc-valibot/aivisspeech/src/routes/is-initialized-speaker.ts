import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const isInitializedSpeakerRouter = t.router({
  getIsInitializedSpeaker: t.procedure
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
      }),
    )
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
