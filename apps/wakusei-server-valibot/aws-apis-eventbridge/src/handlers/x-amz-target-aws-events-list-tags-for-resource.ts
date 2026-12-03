import { os } from '@orpc/server'
import { ListTagsForResourceRequestSchema, ListTagsForResourceResponseSchema } from '../components'

export const postXAmzTargetAWSEventsListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.ListTagsForResource',
    description:
      'Displays the tags associated with an EventBridge resource. In EventBridge, rules and event buses can be tagged.',
    successDescription: 'Success',
  })
  .input(ListTagsForResourceRequestSchema)
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
