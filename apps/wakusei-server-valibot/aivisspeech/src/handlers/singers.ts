import { os } from '@orpc/server'
import * as v from 'valibot'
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
