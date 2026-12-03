import { os } from '@orpc/server'
import * as v from 'valibot'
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
