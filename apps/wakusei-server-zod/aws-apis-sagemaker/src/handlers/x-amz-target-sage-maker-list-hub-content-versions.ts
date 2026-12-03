import { os } from '@orpc/server'
import {
  ListHubContentVersionsRequestSchema,
  ListHubContentVersionsResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerListHubContentVersions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListHubContentVersions',
    description:
      '<p>List hub content versions.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
    successDescription: 'Success',
  })
  .input(ListHubContentVersionsRequestSchema)
  .output(ListHubContentVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
