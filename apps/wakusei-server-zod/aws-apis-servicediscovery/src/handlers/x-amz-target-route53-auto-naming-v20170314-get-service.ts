import { os } from '@orpc/server'
import { GetServiceRequestSchema, GetServiceResponseSchema } from '../components'

export const postXAmzTargetRoute53AutoNamingV20170314GetService = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53AutoNaming_v20170314.GetService',
    description: 'Gets the settings for a specified service.',
    successDescription: 'Success',
  })
  .input(GetServiceRequestSchema)
  .output(GetServiceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
