import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ConformancePackNames: z.intersection(
        ConformancePackNamesToSummarizeListSchema,
        z.any().meta({ description: 'Names of conformance packs.' }),
      ),
    }),
  )
  .output(GetConformancePackComplianceSummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
