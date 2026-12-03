import { os } from '@orpc/server'
import { type } from 'arktype'

export const getInflections = os
  .route({
    method: 'GET',
    path: '/inflections',
    tags: ['Language Model Direct Access'],
    summary: 'List inflected forms',
    description: 'List inflected forms',
    successDescription: 'Inflected forms of "United States" in Russian',
  })
  .input(
    type({ 'language?': type('string'), 'lexeme?': type('string'), 'family?': type('string') }),
  )
  .output(
    type(
      type({
        'features?': type(type({ 'index?': 'number', 'value?': 'string' })).array(),
        'isLemma?': 'boolean',
        'text?': 'string',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
