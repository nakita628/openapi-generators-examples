import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetSamplingStatisticSummariesResultSchema } from '../components'

export const postSamplingStatisticSummaries = os
  .route({
    method: 'POST',
    path: '/SamplingStatisticSummaries',
    description: 'Retrieves information about recent sampling results for all sampling rules.',
    successDescription: 'Success',
  })
  .input(type({ 'NextToken?': type('string') }))
  .output(GetSamplingStatisticSummariesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
