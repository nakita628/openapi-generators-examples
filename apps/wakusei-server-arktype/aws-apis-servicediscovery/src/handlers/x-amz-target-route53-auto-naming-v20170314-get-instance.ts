import { os } from '@orpc/server'
import { GetInstanceRequestSchema, GetInstanceResponseSchema } from '../components'

export const postXAmzTargetRoute53AutoNamingV20170314GetInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance',
    description: 'Gets information about a specified instance.',
    successDescription: 'Success',
  })
  .input(GetInstanceRequestSchema)
  .output(GetInstanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
