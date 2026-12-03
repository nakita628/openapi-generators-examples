import { os } from '@orpc/server'
import { GetTableVersionRequestSchema, GetTableVersionResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetTableVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetTableVersion',
    description: 'Retrieves a specified version of a table.',
    successDescription: 'Success',
  })
  .input(GetTableVersionRequestSchema)
  .output(GetTableVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
