import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getGetcountrystandard: oc
    .route({
      method: 'GET',
      path: '/getcountrystandard',
      tags: ['Country Name Standardization'],
      summary: 'Gets country name standard',
      description:
        'Gets a pre-selected country name standard for various permutations of a given country name.',
      successDescription: 'Standardized country name data',
    })
    .input(type({ license: type('string'), country: type('string') }))
    .output(type({ 'Code?': 'string', 'CountryStandard?': 'string', 'Credits?': 'string' })),
}
