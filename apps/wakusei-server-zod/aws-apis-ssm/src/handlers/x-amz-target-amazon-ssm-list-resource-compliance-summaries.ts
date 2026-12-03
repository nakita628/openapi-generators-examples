import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ComplianceStringFilterListSchema,
  ListResourceComplianceSummariesResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMListResourceComplianceSummaries = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.ListResourceComplianceSummaries',
    description:
      'Returns a resource-level summary count. The summary includes information about compliant and non-compliant statuses and detailed compliance-item severity counts, according to the filter criteria you specify.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filters: z
        .intersection(
          ComplianceStringFilterListSchema,
          z
            .any()
            .meta({
              description:
                'One or more filters. Use a filter to return a more specific list of results.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListResourceComplianceSummariesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
