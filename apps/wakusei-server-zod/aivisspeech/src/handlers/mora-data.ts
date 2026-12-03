import { os } from '@orpc/server'
import * as z from 'zod'
import { AccentPhraseSchema } from '../components'

export const postMoraData = os
  .route({
    method: 'POST',
    path: '/mora_data',
    tags: ['クエリ編集'],
    summary:
      'アクセント句から音高・音素長を得る (AivisSpeech Engine では常にダミーの値が返されます)',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      speaker: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      core_version: z
        .string()
        .meta({
          description:
            'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        })
        .exactOptional(),
    }),
  )
  .output(z.array(AccentPhraseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
