import { os } from '@orpc/server'
import { DeleteConnectionRequestSchema, DeleteConnectionResponseSchema } from '../components'

export const postXAmzTargetAWSGlueDeleteConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.DeleteConnection',
    description: 'Deletes a connection from the Data Catalog.',
    successDescription: 'Success',
  })
  .input(DeleteConnectionRequestSchema)
  .output(DeleteConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
