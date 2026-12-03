import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApiV1Suggest = os
  .route({
    method: 'GET',
    path: '/api/v1/suggest',
    summary: 'Get .at domain name suggestions',
    description:
      'Provides a list of available .at domain names related to the given input term or domain',
    successDescription: 'List of domain suggestions',
  })
  .input(type({ term: type('string') }))
  .output(type({ '?': 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
