import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filters: v.optional(
        v.intersect([
          ComplianceStringFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'One or more compliance or inventory filters. Use a filter to return a more specific list of results.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListComplianceSummariesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
