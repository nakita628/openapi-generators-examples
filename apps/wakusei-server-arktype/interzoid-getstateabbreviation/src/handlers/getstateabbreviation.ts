import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetstateabbreviation = os
  .route({
    method: 'GET',
    path: '/getstateabbreviation',
    tags: ['State Data Standardization'],
    summary: 'Gets a two-letter abbreviation for a state or province name data',
    description:
      'Gets a two-letter abbreviation for a state or province given a permutation of state or province data.',
    successDescription: 'State (or province) standardized two-letter abbreviation',
  })
  .input(type({ license: type('string'), state: type('string') }))
  .output(
    type({
      'Abbreviation?': 'string',
      'Code?': 'string',
      'Credits?': 'string',
      'State?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
