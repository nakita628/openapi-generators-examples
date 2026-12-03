import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      speaker: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
