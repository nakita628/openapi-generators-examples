import { os } from '@orpc/server'
import { GetDatabaseRequestSchema, GetDatabaseResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetDatabase = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetDatabase',
    description: 'Retrieves the definition of a specified database.',
    successDescription: 'Success',
  })
  .input(GetDatabaseRequestSchema)
  .output(GetDatabaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
