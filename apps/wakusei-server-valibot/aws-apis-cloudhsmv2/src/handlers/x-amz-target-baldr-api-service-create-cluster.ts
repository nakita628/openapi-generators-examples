import { os } from '@orpc/server'
import { CreateClusterRequestSchema, CreateClusterResponseSchema } from '../components'

export const postXAmzTargetBaldrApiServiceCreateCluster = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=BaldrApiService.CreateCluster',
    description: 'Creates a new AWS CloudHSM cluster.',
    successDescription: 'Success',
  })
  .input(CreateClusterRequestSchema)
  .output(CreateClusterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
