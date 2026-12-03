import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetcitystandard = os
  .route({
    method: 'GET',
    path: '/getcitystandard',
    tags: ['City Data Standardization'],
    summary: 'Gets a city name standard for US and international cities',
    description:
      'Gets a pre-selected city name standard for US and international cities for various permutations of a given city name.',
    successDescription: 'Standardized city name data',
  })
  .input(type({ license: type('string'), city: type('string') }))
  .output(type({ 'CityStandard?': 'string', 'Code?': 'string', 'Credits?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
