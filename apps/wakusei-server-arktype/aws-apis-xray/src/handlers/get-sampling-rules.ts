import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetSamplingRulesResultSchema } from '../components'

export const postGetSamplingRules = os
  .route({
    method: 'POST',
    path: '/GetSamplingRules',
    description: 'Retrieves all sampling rules.',
    successDescription: 'Success',
  })
  .input(type({ 'NextToken?': type('string') }))
  .output(GetSamplingRulesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
