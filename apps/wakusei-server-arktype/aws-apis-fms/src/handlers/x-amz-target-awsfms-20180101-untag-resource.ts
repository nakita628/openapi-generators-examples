import { os } from '@orpc/server'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

export const postXAmzTargetAWSFMS20180101UntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.UntagResource',
    description: 'Removes one or more tags from an Amazon Web Services resource.',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
