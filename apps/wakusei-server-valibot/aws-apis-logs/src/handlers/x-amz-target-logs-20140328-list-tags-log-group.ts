import { os } from '@orpc/server'
import { ListTagsLogGroupRequestSchema, ListTagsLogGroupResponseSchema } from '../components'

export const postXAmzTargetLogs20140328ListTagsLogGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.ListTagsLogGroup',
    description:
      '<important> <p>The ListTagsLogGroup operation is on the path to deprecation. We recommend that you use <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_ListTagsForResource.html">ListTagsForResource</a> instead.</p> </important> <p>Lists the tags for the specified log group.</p>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(ListTagsLogGroupRequestSchema)
  .output(ListTagsLogGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
