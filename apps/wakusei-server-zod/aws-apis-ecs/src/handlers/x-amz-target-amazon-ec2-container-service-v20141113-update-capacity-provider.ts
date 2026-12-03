import { os } from '@orpc/server'
import {
  UpdateCapacityProviderRequestSchema,
  UpdateCapacityProviderResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateCapacityProvider = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateCapacityProvider',
    description: 'Modifies the parameters for a capacity provider.',
    successDescription: 'Success',
  })
  .input(UpdateCapacityProviderRequestSchema)
  .output(UpdateCapacityProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
