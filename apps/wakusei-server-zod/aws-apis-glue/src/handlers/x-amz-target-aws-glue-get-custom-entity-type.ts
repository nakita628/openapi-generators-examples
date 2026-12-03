import { os } from '@orpc/server'
import { GetCustomEntityTypeRequestSchema, GetCustomEntityTypeResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetCustomEntityType = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetCustomEntityType',
    description: 'Retrieves the details of a custom pattern by specifying its name.',
    successDescription: 'Success',
  })
  .input(GetCustomEntityTypeRequestSchema)
  .output(GetCustomEntityTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
