import { os } from '@orpc/server'
import { TagResourceRequestSchema, TagResourceResponseSchema } from '../components'

export const postXAmzTargetAWSFMS20180101TagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.TagResource',
    description: 'Adds one or more tags to an Amazon Web Services resource.',
    successDescription: 'Success',
  })
  .input(TagResourceRequestSchema)
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
