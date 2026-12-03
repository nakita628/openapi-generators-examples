import { os } from '@orpc/server'
import { type } from 'arktype'

export const getValues = os
  .route({
    method: 'GET',
    path: '/values',
    tags: ['Language Model Direct Access'],
    summary: 'List feature values',
    description:
      'Lists feature values for a particular category of features. This allows obtaining all the values such as entity types, subtypes, abuse types and tags, and more.\n\nReturns the values as a JSON array of strings.',
    successDescription: 'List entity subtypes',
  })
  .input(
    type({ 'language?': type('string'), 'type?': type('string'), 'description?': type('string') }),
  )
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
