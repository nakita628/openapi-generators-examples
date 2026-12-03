import { os } from '@orpc/server'
import { PutRegistryPolicyRequestSchema, PutRegistryPolicyResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921PutRegistryPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutRegistryPolicy',
    description:
      '<p>Creates or updates the permissions policy for your registry.</p> <p>A registry policy is used to specify permissions for another Amazon Web Services account and is used when configuring cross-account replication. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/registry-permissions.html">Registry permissions</a> in the <i>Amazon Elastic Container Registry User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(PutRegistryPolicyRequestSchema)
  .output(PutRegistryPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
