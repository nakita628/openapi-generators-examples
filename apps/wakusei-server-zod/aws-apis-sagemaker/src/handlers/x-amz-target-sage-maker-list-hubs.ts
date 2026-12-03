import { os } from '@orpc/server'
import { ListHubsRequestSchema, ListHubsResponseSchema } from '../components'

export const postXAmzTargetSageMakerListHubs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListHubs',
    description:
      '<p>List all existing hubs.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
    successDescription: 'Success',
  })
  .input(ListHubsRequestSchema)
  .output(ListHubsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
