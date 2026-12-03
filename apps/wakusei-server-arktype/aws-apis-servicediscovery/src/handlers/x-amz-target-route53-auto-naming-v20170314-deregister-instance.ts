import { os } from '@orpc/server'
import { DeregisterInstanceRequestSchema, DeregisterInstanceResponseSchema } from '../components'

export const postXAmzTargetRoute53AutoNamingV20170314DeregisterInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance',
    description:
      'Deletes the Amazon Route 53 DNS records and health check, if any, that Cloud Map created for the specified instance.',
    successDescription: 'Success',
  })
  .input(DeregisterInstanceRequestSchema)
  .output(DeregisterInstanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
