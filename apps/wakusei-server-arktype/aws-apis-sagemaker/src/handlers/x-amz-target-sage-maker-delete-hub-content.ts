import { os } from '@orpc/server'
import { DeleteHubContentRequestSchema } from '../components'

export const postXAmzTargetSageMakerDeleteHubContent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteHubContent',
    description:
      '<p>Delete the contents of a hub.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
    successDescription: 'Success',
  })
  .input(DeleteHubContentRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
