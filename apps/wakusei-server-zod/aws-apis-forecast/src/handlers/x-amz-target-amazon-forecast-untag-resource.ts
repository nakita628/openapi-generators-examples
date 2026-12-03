import { os } from '@orpc/server'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

export const postXAmzTargetAmazonForecastUntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.UntagResource',
    description: 'Deletes the specified tags from a resource.',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
