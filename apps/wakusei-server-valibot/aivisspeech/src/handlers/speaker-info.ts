import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      speaker_uuid: v.string(),
      resource_format: v.optional(v.optional(v.picklist(['base64', 'url']), 'base64')),
      core_version: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
          ),
        ),
      ),
    }),
  )
  .output(SpeakerInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
