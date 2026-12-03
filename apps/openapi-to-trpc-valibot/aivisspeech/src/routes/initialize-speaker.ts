import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const initializeSpeakerRouter = t.router({
  postInitializeSpeaker: t.procedure
    .input(
      v.object({
        speaker: v.pipe(v.number(), v.integer()),
        skip_reinit: v.pipe(
          v.optional(v.boolean(), false),
          v.description('既にロード済みの音声合成モデルの再ロードをスキップするかどうか'),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
