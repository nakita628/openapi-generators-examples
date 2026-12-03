import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetcountrymatch = os
  .route({
    method: 'GET',
    path: '/getcountrymatch',
    tags: ['Country Match Similarity Key'],
    summary: 'Gets a similarity key for matching purposes for country name data',
    description: 'Gets a similarity key to use for matching purposes for country name data',
    successDescription: 'Generated similarity key for country name data',
  })
  .input(type({ license: type('string'), country: type('string') }))
  .output(type({ 'Code?': 'string', 'Credits?': 'string', 'Simkey?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
