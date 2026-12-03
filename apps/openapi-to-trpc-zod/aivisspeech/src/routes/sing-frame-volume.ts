import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FrameAudioQuerySchema, ScoreSchema } from '../components'

const t = initTRPC.create()

export const singFrameVolumeRouter = t.router({
  postSingFrameVolume: t.procedure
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
        score: ScoreSchema,
        frame_audio_query: FrameAudioQuerySchema,
      }),
    )
    .output(z.array(z.number()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
