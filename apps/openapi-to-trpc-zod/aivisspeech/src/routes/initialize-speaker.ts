import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const initializeSpeakerRouter = t.router({
  postInitializeSpeaker: t.procedure
    .input(
      z.object({
        speaker: z.int(),
        skip_reinit: z
          .boolean()
          .default(false)
          .meta({ description: '既にロード済みの音声合成モデルの再ロードをスキップするかどうか' })
          .exactOptional(),
        core_version: z
          .string()
          .meta({
            description:
              'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
