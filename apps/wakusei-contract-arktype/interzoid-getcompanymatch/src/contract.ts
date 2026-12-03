import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getGetcompanymatch: oc
    .route({
      method: 'GET',
      path: '/getcompanymatch',
      tags: ['Company Name Similarity Key'],
      summary: 'Gets a similarity key for matching purposes for company name data',
      description: 'Gets a similarity key for matching purposes for company name data',
      successDescription: 'Generated similarity key for company name data',
    })
    .input(type({ license: type('string'), company: type('string') }))
    .output(type({ 'Code?': 'string', 'Credits?': 'string', 'Simkey?': 'string' })),
}
