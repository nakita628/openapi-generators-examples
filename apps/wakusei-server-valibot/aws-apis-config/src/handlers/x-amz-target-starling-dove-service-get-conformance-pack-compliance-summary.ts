import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ConformancePackNames: v.intersect([
        ConformancePackNamesToSummarizeListSchema,
        v.pipe(v.any(), v.description('Names of conformance packs.')),
      ]),
    }),
  )
  .output(GetConformancePackComplianceSummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
