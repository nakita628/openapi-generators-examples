import { os } from '@orpc/server'
import { GetRegistryInputSchema, GetRegistryResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetRegistry = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetRegistry',
    description: 'Describes the specified registry in detail.',
    successDescription: 'Success',
  })
  .input(GetRegistryInputSchema)
  .output(GetRegistryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
