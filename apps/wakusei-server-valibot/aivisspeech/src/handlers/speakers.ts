import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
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
  .output(v.array(SpeakerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
