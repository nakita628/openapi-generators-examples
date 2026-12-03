import { os } from '@orpc/server'
import { DescribeCacheInputSchema, DescribeCacheOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630DescribeCache = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DescribeCache',
    description:
      '<p>Returns information about the cache of a gateway. This operation is only supported in the cached volume, tape, and file gateway types.</p> <p>The response includes disk IDs that are configured as cache, and it includes the amount of cache allocated and used.</p>',
    successDescription: 'Success',
  })
  .input(DescribeCacheInputSchema)
  .output(DescribeCacheOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
