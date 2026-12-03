import { os } from '@orpc/server'
import { type } from 'arktype'

export const getLmFamily = os
  .route({
    method: 'GET',
    path: '/lm/family',
    tags: ['Language Model Direct Access'],
    summary: 'Get family details',
    description: 'Fetches and outputs metadata for a family from the Tisane language models.',
    successDescription: "Details of the family for 'plot twist'",
  })
  .input(type({ 'id?': type('string') }))
  .output(
    type({
      'definition?': 'string',
      'description?': 'string',
      'hypernyms?': 'number[][]',
      'permId?': 'string',
      'requestId?': 'string',
      'wikidata?': 'string',
      'wordnet30?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
