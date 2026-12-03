import { os } from '@orpc/server'
import { type } from 'arktype'
import { SpeakerSchema } from '../components'

export const getSpeakers = os
  .route({
    method: 'GET',
    path: '/speakers',
    tags: ['話者情報'],
    summary: '話者情報の一覧を取得する',
    description: '話者情報の一覧を返します。',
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
