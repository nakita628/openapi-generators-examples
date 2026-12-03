import { os } from '@orpc/server'
import * as z from 'zod'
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
