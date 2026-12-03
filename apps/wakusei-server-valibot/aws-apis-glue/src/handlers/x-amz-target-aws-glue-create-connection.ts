import { os } from '@orpc/server'
import { CreateConnectionRequestSchema, CreateConnectionResponseSchema } from '../components'

export const postXAmzTargetAWSGlueCreateConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.CreateConnection',
    description: 'Creates a connection definition in the Data Catalog.',
    successDescription: 'Success',
  })
  .input(CreateConnectionRequestSchema)
  .output(CreateConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
