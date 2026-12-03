import { os } from '@orpc/server'
import * as z from 'zod'
import { FrameAudioQuerySchema, ScoreSchema } from '../components'

export const postSingFrameVolume = os
  .route({
    method: 'POST',
    path: '/sing_frame_volume',
    tags: ['クエリ編集'],
    summary:
      'AivisSpeech Engine ではサポートされていない API です (常に 501 Not Implemented を返します)',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      speaker: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
