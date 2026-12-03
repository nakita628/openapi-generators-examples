import { os } from '@orpc/server'
import { DeleteServiceRequestSchema, DeleteServiceResponseSchema } from '../components'

export const postXAmzTargetRoute53AutoNamingV20170314DeleteService = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53AutoNaming_v20170314.DeleteService',
    description:
      'Deletes a specified service. If the service still contains one or more registered instances, the request fails.',
    successDescription: 'Success',
  })
  .input(DeleteServiceRequestSchema)
  .output(DeleteServiceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
