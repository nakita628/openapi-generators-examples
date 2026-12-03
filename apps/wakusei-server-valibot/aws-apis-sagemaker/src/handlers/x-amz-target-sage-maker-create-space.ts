import { os } from '@orpc/server'
import { CreateSpaceRequestSchema, CreateSpaceResponseSchema } from '../components'

export const postXAmzTargetSageMakerCreateSpace = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateSpace',
    description: 'Creates a space used for real time collaboration in a Domain.',
    successDescription: 'Success',
  })
  .input(CreateSpaceRequestSchema)
  .output(CreateSpaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
