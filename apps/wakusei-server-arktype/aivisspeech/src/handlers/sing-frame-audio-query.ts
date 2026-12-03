import { os } from '@orpc/server'
import { type } from 'arktype'
import { FrameAudioQuerySchema, NoteSchema } from '../components'

export const postSingFrameAudioQuery = os
  .route({
    method: 'POST',
    path: '/sing_frame_audio_query',
    tags: ['クエリ作成'],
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
      notes: type(NoteSchema).array().describe('音符のリスト'),
    }),
  )
  .output(FrameAudioQuerySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
