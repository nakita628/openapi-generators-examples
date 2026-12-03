import { os } from '@orpc/server'
import { type } from 'arktype'
import { CriticSchema } from '../components'

export const getCriticsResourceTypeJson = os
  .route({
    method: 'GET',
    path: '/critics/{resource-type}.json',
    successDescription: 'An array of Movie Critics',
  })
  .input(type({ 'resource-type': type('string') }))
  .output(
    type({
      'copyright?': 'string',
      'num_results?': 'number.integer',
      'results?': type(CriticSchema).array(),
      'status?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
