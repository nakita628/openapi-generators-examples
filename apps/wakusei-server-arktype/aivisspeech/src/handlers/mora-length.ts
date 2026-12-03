import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      speaker: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'core_version?': type('string').describe(
        'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
      ),
    }),
  )
  .output(type(AccentPhraseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
