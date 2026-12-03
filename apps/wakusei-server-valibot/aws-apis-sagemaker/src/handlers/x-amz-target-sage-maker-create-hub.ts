import { os } from '@orpc/server'
import { CreateHubRequestSchema, CreateHubResponseSchema } from '../components'

export const postXAmzTargetSageMakerCreateHub = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateHub',
    description:
      '<p>Create a hub.</p> <note> <p>Hub APIs are only callable through SageMaker Studio.</p> </note>',
    successDescription: 'Success',
  })
  .input(CreateHubRequestSchema)
  .output(CreateHubResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
