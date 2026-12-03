import { os } from '@orpc/server'
import { GetDiskRequestSchema, GetDiskResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetDisk = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetDisk',
    description: 'Returns information about a specific block storage disk.',
    successDescription: 'Success',
  })
  .input(GetDiskRequestSchema)
  .output(GetDiskResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
