import { os } from '@orpc/server'
import {
  DescribeContributorInsightsInputSchema,
  DescribeContributorInsightsOutputSchema,
} from '../components'

export const postXAmzTargetDynamoDB20120810DescribeContributorInsights = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.DescribeContributorInsights',
    description:
      'Returns information about contributor insights for a given table or global secondary index.',
    successDescription: 'Success',
  })
  .input(DescribeContributorInsightsInputSchema)
  .output(DescribeContributorInsightsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
