import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filters: v.optional(
        v.intersect([
          ComplianceStringFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'One or more filters. Use a filter to return a more specific list of results.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListResourceComplianceSummariesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
