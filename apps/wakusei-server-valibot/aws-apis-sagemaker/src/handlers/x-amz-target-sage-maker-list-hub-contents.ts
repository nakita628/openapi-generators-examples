import { os } from '@orpc/server'
import { ListHubContentsRequestSchema, ListHubContentsResponseSchema } from '../components'

export const postXAmzTargetSageMakerListHubContents = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListHubContents',
    description:
      '<p>List the contents of a hub.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
    successDescription: 'Success',
  })
  .input(ListHubContentsRequestSchema)
  .output(ListHubContentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
