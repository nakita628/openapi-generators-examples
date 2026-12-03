import { os } from '@orpc/server'
import { type } from 'arktype'

export const getInterference = os
  .route({
    method: 'GET',
    path: '/interference',
    tags: ['Analyse'],
    summary: 'Find the best server for overlapping coverage',
    description:
      'Merge and analyse sites within a network channel to determine the best server at a given location. Each site will be dynamically allocated a monochrome colour from a palette and the strongest signal promoted at a given location.',
    successDescription: 'Request OK',
  })
  .input(type({ network: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
