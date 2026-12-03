import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      speaker_uuid: z.string(),
      resource_format: z.enum(['base64', 'url']).default('base64').exactOptional(),
      core_version: z
        .string()
        .meta({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        })
        .exactOptional(),
    }),
  )
  .output(SpeakerInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
