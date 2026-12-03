import { os } from '@orpc/server'
import { type } from 'arktype'
import { SpeakerInfoSchema } from '../components'

export const getSpeakerInfo = os
  .route({
    method: 'GET',
    path: '/speaker_info',
    tags: ['話者情報'],
    summary: 'UUID で指定された話者の情報を取得する',
    description:
      'UUID で指定された話者の情報を返します。\n画像や音声は resource_format で指定した形式で返されます。',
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
