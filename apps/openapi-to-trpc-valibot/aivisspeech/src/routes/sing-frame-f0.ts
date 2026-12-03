import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FrameAudioQuerySchema, ScoreSchema } from '../components'

const t = initTRPC.create()

export const singFrameF0Router = t.router({
  postSingFrameF0: t.procedure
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
        score: ScoreSchema,
        frame_audio_query: FrameAudioQuerySchema,
      }),
    )
    .output(v.array(v.number()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
