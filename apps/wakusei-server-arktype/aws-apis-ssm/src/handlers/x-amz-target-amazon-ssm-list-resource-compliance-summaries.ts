import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(ComplianceStringFilterListSchema).and(
        type('unknown').describe(
          'One or more filters. Use a filter to return a more specific list of results.',
        ),
      ),
    }),
  )
  .output(ListResourceComplianceSummariesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
