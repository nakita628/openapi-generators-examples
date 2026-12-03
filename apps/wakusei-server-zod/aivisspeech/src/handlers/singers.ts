import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      core_version: z
        .string()
        .meta({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        })
        .exactOptional(),
    }),
  )
  .output(z.array(SpeakerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
