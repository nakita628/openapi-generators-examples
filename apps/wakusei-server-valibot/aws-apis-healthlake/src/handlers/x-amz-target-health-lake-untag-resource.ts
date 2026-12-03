import { os } from '@orpc/server'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

export const postXAmzTargetHealthLakeUntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=HealthLake.UntagResource',
    description: ' Removes tags from a Data Store. ',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
