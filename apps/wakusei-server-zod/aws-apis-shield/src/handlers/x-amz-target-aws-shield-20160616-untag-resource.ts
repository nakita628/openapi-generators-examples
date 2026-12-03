import { os } from '@orpc/server'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

export const postXAmzTargetAWSShield20160616UntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.UntagResource',
    description: 'Removes tags from a resource in Shield.',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
