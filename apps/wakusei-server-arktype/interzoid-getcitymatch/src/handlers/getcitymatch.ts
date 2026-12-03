import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetcitymatch = os
  .route({
    method: 'GET',
    path: '/getcitymatch',
    tags: ['City Name Similarity Key'],
    summary: 'Gets a similarity key for matching purposes for city name data',
    description: 'Gets a similarity key for matching purposes for city name data.',
    successDescription: 'Generated similarity key for city name data',
  })
  .input(type({ license: type('string'), city: type('string') }))
  .output(type({ 'Code?': 'string', 'Credits?': 'string', 'Simkey?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
