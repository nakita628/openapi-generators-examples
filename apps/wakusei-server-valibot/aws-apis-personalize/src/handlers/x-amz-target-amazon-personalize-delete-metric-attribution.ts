import { os } from '@orpc/server'
import { DeleteMetricAttributionRequestSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeDeleteMetricAttribution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.DeleteMetricAttribution',
    description: 'Deletes a metric attribution.',
    successDescription: 'Success',
  })
  .input(DeleteMetricAttributionRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
