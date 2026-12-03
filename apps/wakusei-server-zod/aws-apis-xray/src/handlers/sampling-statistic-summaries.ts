import { os } from '@orpc/server'
import * as z from 'zod'
import { GetSamplingStatisticSummariesResultSchema } from '../components'

export const postSamplingStatisticSummaries = os
  .route({
    method: 'POST',
    path: '/SamplingStatisticSummaries',
    description: 'Retrieves information about recent sampling results for all sampling rules.',
    successDescription: 'Success',
  })
  .input(z.object({ NextToken: z.string().exactOptional() }))
  .output(GetSamplingStatisticSummariesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
