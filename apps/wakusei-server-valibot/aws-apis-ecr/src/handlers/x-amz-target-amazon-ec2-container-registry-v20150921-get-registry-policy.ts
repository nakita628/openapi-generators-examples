import { os } from '@orpc/server'
import { GetRegistryPolicyRequestSchema, GetRegistryPolicyResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921GetRegistryPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRegistryPolicy',
    description: 'Retrieves the permissions policy for a registry.',
    successDescription: 'Success',
  })
  .input(GetRegistryPolicyRequestSchema)
  .output(GetRegistryPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
