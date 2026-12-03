import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSenses = os
  .route({
    method: 'GET',
    path: '/senses',
    tags: ['Language Model Direct Access'],
    summary: 'List word senses',
    description: 'Fetches and outputs all senses related to a word.',
    successDescription: 'Interpretations of "couscous"',
  })
  .input(type({ 'language?': type('string'), 'word?': type('string') }))
  .output(
    type(
      type({
        'families?': type(
          type({ 'Key?': 'number', 'Value?': type({}), 'definition?': 'string' }),
        ).array(),
        'features?': type(
          type({ 'index?': 'number', 'type?': 'string', 'value?': 'string' }),
        ).array(),
        'frequency?': 'number',
        'isLemma?': 'boolean',
        'legacyMapId?': 'number',
        'lemma?': 'string',
        'lexemeId?': 'number',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
