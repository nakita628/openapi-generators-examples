import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetfullnameparsedmatch = os
  .route({
    method: 'GET',
    path: '/getfullnameparsedmatch',
    tags: ['Full Name Parsed Similarity Key'],
    summary: 'Gets a similarity key for matching purposes for parsed full name data',
    description:
      'Gets a similarity key for matching purposes for parsed full name data, where the first name and last name are split into separate fields in the source data rather than combined.',
    successDescription: 'Generated similarity key for parsed full name data',
  })
  .input(type({ license: type('string'), firstname: type('string'), lastname: type('string') }))
  .output(type({ 'Code?': 'string', 'Credits?': 'string', 'Simkey?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
