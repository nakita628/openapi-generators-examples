import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetfullnamematch = os
  .route({
    method: 'GET',
    path: '/getfullnamematch',
    tags: ['Full Name Match Similarity Key'],
    summary: 'Gets a similarity key for matching purposes for full name data',
    description:
      'Gets a similarity key for matching purposes for full name data, where first and last name are part of the same field.',
    successDescription: 'Generated similarity key for full name data',
  })
  .input(type({ license: type('string'), fullname: type('string') }))
  .output(type({ 'Code?': 'string', 'Credits?': 'string', 'Simkey?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
