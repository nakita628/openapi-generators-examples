import { os } from '@orpc/server'
import { ResetCacheInputSchema, ResetCacheOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630ResetCache = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.ResetCache',
    description:
      '<p>Resets all cache disks that have encountered an error and makes the disks available for reconfiguration as cache storage. If your cache disk encounters an error, the gateway prevents read and write operations on virtual tapes in the gateway. For example, an error can occur when a disk is corrupted or removed from the gateway. When a cache is reset, the gateway loses its cache storage. At this point, you can reconfigure the disks as cache disks. This operation is only supported in the cached volume and tape types.</p> <important> <p>If the cache disk you are resetting contains data that has not been uploaded to Amazon S3 yet, that data can be lost. After you reset cache disks, there will be no configured cache disks left in the gateway, so you must configure at least one new cache disk for your gateway to function properly.</p> </important>',
    successDescription: 'Success',
  })
  .input(ResetCacheInputSchema)
  .output(ResetCacheOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
