import { os } from '@orpc/server'
import { DeleteHubRequestSchema } from '../components'

export const postXAmzTargetSageMakerDeleteHub = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteHub',
    description:
      '<p>Delete a hub.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
    successDescription: 'Success',
  })
  .input(DeleteHubRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
