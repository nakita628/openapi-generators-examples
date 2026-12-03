import { os } from '@orpc/server'
import { type } from 'arktype'
import { SpeakerInfoSchema } from '../components'

export const getSingerInfo = os
  .route({
    method: 'GET',
    path: '/singer_info',
    tags: ['話者情報'],
    summary:
      'AivisSpeech Engine ではサポートされていない API です (常に 501 Not Implemented を返します)',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      speaker_uuid: type('string'),
      'resource_format?': type("'base64' | 'url'"),
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    }),
  )
  .output(SpeakerInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
