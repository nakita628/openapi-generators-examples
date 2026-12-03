import { os } from '@orpc/server'
import { DeleteTableVersionRequestSchema, DeleteTableVersionResponseSchema } from '../components'

export const postXAmzTargetAWSGlueDeleteTableVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.DeleteTableVersion',
    description: 'Deletes a specified version of a table.',
    successDescription: 'Success',
  })
  .input(DeleteTableVersionRequestSchema)
  .output(DeleteTableVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
