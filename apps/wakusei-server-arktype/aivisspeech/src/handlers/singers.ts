import { os } from '@orpc/server'
import { type } from 'arktype'
import { SpeakerSchema } from '../components'

export const getSingers = os
  .route({
    method: 'GET',
    path: '/singers',
    tags: ['話者情報'],
    summary:
      'AivisSpeech Engine ではサポートされていない API です (常に 501 Not Implemented を返します)',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    }),
  )
  .output(type(SpeakerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
