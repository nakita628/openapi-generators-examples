import { os } from '@orpc/server'
import { CreateRegistryInputSchema, CreateRegistryResponseSchema } from '../components'

export const postXAmzTargetAWSGlueCreateRegistry = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.CreateRegistry',
    description: 'Creates a new registry which may be used to hold a collection of schemas.',
    successDescription: 'Success',
  })
  .input(CreateRegistryInputSchema)
  .output(CreateRegistryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
