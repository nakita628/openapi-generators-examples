import { os } from '@orpc/server'
import {
  CreateCapacityProviderRequestSchema,
  CreateCapacityProviderResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113CreateCapacityProvider = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.CreateCapacityProvider',
    description:
      '<p>Creates a new capacity provider. Capacity providers are associated with an Amazon ECS cluster and are used in capacity provider strategies to facilitate cluster auto scaling.</p> <p>Only capacity providers that use an Auto Scaling group can be created. Amazon ECS tasks on Fargate use the <code>FARGATE</code> and <code>FARGATE_SPOT</code> capacity providers. These providers are available to all accounts in the Amazon Web Services Regions that Fargate supports.</p>',
    successDescription: 'Success',
  })
  .input(CreateCapacityProviderRequestSchema)
  .output(CreateCapacityProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
