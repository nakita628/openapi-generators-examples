import { os } from '@orpc/server'
import {
  UpdateMetricAttributionRequestSchema,
  UpdateMetricAttributionResponseSchema,
} from '../components'

export const postXAmzTargetAmazonPersonalizeUpdateMetricAttribution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.UpdateMetricAttribution',
    description: 'Updates a metric attribution.',
    successDescription: 'Success',
  })
  .input(UpdateMetricAttributionRequestSchema)
  .output(UpdateMetricAttributionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
