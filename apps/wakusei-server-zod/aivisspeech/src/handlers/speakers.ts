import { os } from '@orpc/server'
import * as z from 'zod'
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
