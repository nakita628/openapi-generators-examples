import { os } from '@orpc/server'
import { GetSolutionMetricsRequestSchema, GetSolutionMetricsResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeGetSolutionMetrics = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.GetSolutionMetrics',
    description: 'Gets the metrics for the specified solution version.',
    successDescription: 'Success',
  })
  .input(GetSolutionMetricsRequestSchema)
  .output(GetSolutionMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
