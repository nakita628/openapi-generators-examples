import { os } from '@orpc/server'
import { ListTagsForResourceRequestSchema, ListTagsForResourceResponseSchema } from '../components'

export const postXAmzTargetLogs20140328ListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.ListTagsForResource',
    description:
      'Displays the tags associated with a CloudWatch Logs resource. Currently, log groups and destinations support tagging.',
    successDescription: 'Success',
  })
  .input(ListTagsForResourceRequestSchema)
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
