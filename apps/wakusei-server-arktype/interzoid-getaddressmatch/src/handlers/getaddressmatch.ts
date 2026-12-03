import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetaddressmatch = os
  .route({
    method: 'GET',
    path: '/getaddressmatch',
    tags: ['Street Address Similarity Key'],
    summary: 'Gets a similarity key for matching purposes for address data',
    description: 'Gets a similarity key for matching purposes for street address data\n',
    successDescription: 'Generated similarity key for address data',
  })
  .input(type({ license: type('string'), address: type('string') }))
  .output(type({ 'Code?': 'string', 'Credits?': 'string', 'Simkey?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
