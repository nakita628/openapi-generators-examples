import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetSamplingStatisticSummariesResultSchema } from '../components'

export const postSamplingStatisticSummaries = os
  .route({
    method: 'POST',
    path: '/SamplingStatisticSummaries',
    description: 'Retrieves information about recent sampling results for all sampling rules.',
    successDescription: 'Success',
  })
  .input(v.object({ NextToken: v.optional(v.string()) }))
  .output(GetSamplingStatisticSummariesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
