import { os } from '@orpc/server'
import { UpdateHubRequestSchema, UpdateHubResponseSchema } from '../components'

export const postXAmzTargetSageMakerUpdateHub = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateHub',
    description:
      '<p>Update a hub.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
    successDescription: 'Success',
  })
  .input(UpdateHubRequestSchema)
  .output(UpdateHubResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
