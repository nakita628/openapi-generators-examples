import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ComplianceStringFilterListSchema,
  ListComplianceSummariesResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMListComplianceSummaries = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.ListComplianceSummaries',
    description:
      'Returns a summary count of compliant and non-compliant resources for a compliance type. For example, this call can return State Manager associations, patches, or custom compliance types according to the filter criteria that you specify.',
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
                'One or more compliance or inventory filters. Use a filter to return a more specific list of results.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListComplianceSummariesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
