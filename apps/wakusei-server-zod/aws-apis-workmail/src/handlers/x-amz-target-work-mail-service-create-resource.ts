import { os } from '@orpc/server'
import { CreateResourceRequestSchema, CreateResourceResponseSchema } from '../components'

export const postXAmzTargetWorkMailServiceCreateResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.CreateResource',
    description: 'Creates a new WorkMail resource.',
    successDescription: 'Success',
  })
  .input(CreateResourceRequestSchema)
  .output(CreateResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
