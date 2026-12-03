import { os } from '@orpc/server'
import {
  UpdateContributorInsightsInputSchema,
  UpdateContributorInsightsOutputSchema,
} from '../components'

export const postXAmzTargetDynamoDB20120810UpdateContributorInsights = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.UpdateContributorInsights',
    description:
      'Updates the status for contributor insights for a specific table or index. CloudWatch Contributor Insights for DynamoDB graphs display the partition key and (if applicable) sort key of frequently accessed items and frequently throttled items in plaintext. If you require the use of Amazon Web Services Key Management Service (KMS) to encrypt this table’s partition key and sort key data with an Amazon Web Services managed key or customer managed key, you should not enable CloudWatch Contributor Insights for DynamoDB for this table.',
    successDescription: 'Success',
  })
  .input(UpdateContributorInsightsInputSchema)
  .output(UpdateContributorInsightsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
