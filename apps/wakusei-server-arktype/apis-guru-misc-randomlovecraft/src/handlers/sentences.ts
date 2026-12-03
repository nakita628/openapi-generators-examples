import { os } from '@orpc/server'
import { type } from 'arktype'
import { SentenceSchema } from '../components'

export const getSentences = os
  .route({ method: 'GET', path: '/sentences', tags: ['Sentences'], summary: 'A random sentence' })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
    }),
  )
  .output(type({ 'data?': type(SentenceSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSentencesId = os
  .route({
    method: 'GET',
    path: '/sentences/{id}',
    tags: ['Sentences'],
    summary: 'A specific sentence',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': SentenceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
