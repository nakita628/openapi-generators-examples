import { os } from '@orpc/server'
import * as v from 'valibot'
import { AccentPhraseSchema } from '../components'

export const postMoraLength = os
  .route({
    method: 'POST',
    path: '/mora_length',
    tags: ['クエリ編集'],
    summary: 'アクセント句から音素長を得る (AivisSpeech Engine では常にダミーの値が返されます)',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      speaker: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
  .output(v.array(AccentPhraseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
