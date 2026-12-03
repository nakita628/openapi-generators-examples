import { os } from '@orpc/server'
import {
  RegisterContainerInstanceRequestSchema,
  RegisterContainerInstanceResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113RegisterContainerInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.RegisterContainerInstance',
    description:
      '<note> <p>This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent.</p> </note> <p>Registers an EC2 instance into the specified cluster. This instance becomes available to place containers on.</p>',
    successDescription: 'Success',
  })
  .input(RegisterContainerInstanceRequestSchema)
  .output(RegisterContainerInstanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
