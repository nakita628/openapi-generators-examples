import { os } from '@orpc/server'
import { DeleteFilterRequestSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeDeleteFilter = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.DeleteFilter',
    description: 'Deletes a filter.',
    successDescription: 'Success',
  })
  .input(DeleteFilterRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
