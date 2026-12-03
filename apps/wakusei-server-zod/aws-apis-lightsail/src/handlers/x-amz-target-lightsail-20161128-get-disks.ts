import { os } from '@orpc/server'
import { GetDisksRequestSchema, GetDisksResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetDisks = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetDisks',
    description:
      'Returns information about all block storage disks in your AWS account and region.',
    successDescription: 'Success',
  })
  .input(GetDisksRequestSchema)
  .output(GetDisksResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
