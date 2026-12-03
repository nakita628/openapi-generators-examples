import { os } from '@orpc/server'
import {
  DeleteBandwidthRateLimitInputSchema,
  DeleteBandwidthRateLimitOutputSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630DeleteBandwidthRateLimit = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DeleteBandwidthRateLimit',
    description:
      'Deletes the bandwidth rate limits of a gateway. You can delete either the upload and download bandwidth rate limit, or you can delete both. If you delete only one of the limits, the other limit remains unchanged. To specify which gateway to work with, use the Amazon Resource Name (ARN) of the gateway in your request. This operation is supported only for the stored volume, cached volume, and tape gateway types.',
    successDescription: 'Success',
  })
  .input(DeleteBandwidthRateLimitInputSchema)
  .output(DeleteBandwidthRateLimitOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
