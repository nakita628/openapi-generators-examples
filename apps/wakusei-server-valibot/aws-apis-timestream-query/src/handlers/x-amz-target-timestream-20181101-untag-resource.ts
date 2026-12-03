import { os } from '@orpc/server'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

export const postXAmzTargetTimestream20181101UntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Timestream_20181101.UntagResource',
    description: 'Removes the association of tags from a Timestream query resource.',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
