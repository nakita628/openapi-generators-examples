import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(ComplianceStringFilterListSchema).and(
        type('unknown').describe(
          'One or more compliance or inventory filters. Use a filter to return a more specific list of results.',
        ),
      ),
    }),
  )
  .output(ListComplianceSummariesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
