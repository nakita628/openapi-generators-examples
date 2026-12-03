import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      speaker: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
      score: ScoreSchema,
      frame_audio_query: FrameAudioQuerySchema,
    }),
  )
  .output(type('number[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
