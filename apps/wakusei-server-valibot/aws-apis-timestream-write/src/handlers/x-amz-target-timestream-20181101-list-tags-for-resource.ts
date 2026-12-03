import { os } from '@orpc/server'
import { ListTagsForResourceRequestSchema, ListTagsForResourceResponseSchema } from '../components'

export const postXAmzTargetTimestream20181101ListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Timestream_20181101.ListTagsForResource',
    description: ' Lists all tags on a Timestream resource. ',
    successDescription: 'Success',
  })
  .input(ListTagsForResourceRequestSchema)
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
