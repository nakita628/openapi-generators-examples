import { os } from '@orpc/server'
import { TagResourceRequestSchema, TagResourceResponseSchema } from '../components'

export const postXAmzTargetAWSShield20160616TagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.TagResource',
    description: 'Adds or updates tags for a resource in Shield.',
    successDescription: 'Success',
  })
  .input(TagResourceRequestSchema)
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
