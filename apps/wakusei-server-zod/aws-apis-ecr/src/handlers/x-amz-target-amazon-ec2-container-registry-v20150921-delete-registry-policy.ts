import { os } from '@orpc/server'
import {
  DeleteRegistryPolicyRequestSchema,
  DeleteRegistryPolicyResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRegistryPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRegistryPolicy',
    description: 'Deletes the registry permissions policy.',
    successDescription: 'Success',
  })
  .input(DeleteRegistryPolicyRequestSchema)
  .output(DeleteRegistryPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
