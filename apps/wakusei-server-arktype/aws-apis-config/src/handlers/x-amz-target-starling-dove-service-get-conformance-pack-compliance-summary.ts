import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ConformancePackNamesToSummarizeListSchema,
  GetConformancePackComplianceSummaryResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceGetConformancePackComplianceSummary = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceSummary',
    description:
      'Returns compliance details for the conformance pack based on the cumulative compliance results of all the rules in that conformance pack.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      ConformancePackNames: type(ConformancePackNamesToSummarizeListSchema).and(
        type('unknown').describe('Names of conformance packs.'),
      ),
    }),
  )
  .output(GetConformancePackComplianceSummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
