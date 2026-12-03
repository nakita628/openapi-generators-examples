import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getGetcitymatch: oc
    .route({
      method: 'GET',
      path: '/getcitymatch',
      tags: ['City Name Similarity Key'],
      summary: 'Gets a similarity key for matching purposes for city name data',
      description: 'Gets a similarity key for matching purposes for city name data.',
      successDescription: 'Generated similarity key for city name data',
    })
    .input(type({ license: type('string'), city: type('string') }))
    .output(type({ 'Code?': 'string', 'Credits?': 'string', 'Simkey?': 'string' })),
}
