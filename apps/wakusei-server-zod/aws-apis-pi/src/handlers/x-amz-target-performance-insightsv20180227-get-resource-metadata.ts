import { os } from '@orpc/server'
import { GetResourceMetadataRequestSchema, GetResourceMetadataResponseSchema } from '../components'

export const postXAmzTargetPerformanceInsightsv20180227GetResourceMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata',
    description:
      'Retrieve the metadata for different features. For example, the metadata might indicate that a feature is turned on or off on a specific DB instance. ',
    successDescription: 'Success',
  })
  .input(GetResourceMetadataRequestSchema)
  .output(GetResourceMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
