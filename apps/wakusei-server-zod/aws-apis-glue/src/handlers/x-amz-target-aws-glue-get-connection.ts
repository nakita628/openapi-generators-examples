import { os } from '@orpc/server'
import { GetConnectionRequestSchema, GetConnectionResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetConnection',
    description: 'Retrieves a connection definition from the Data Catalog.',
    successDescription: 'Success',
  })
  .input(GetConnectionRequestSchema)
  .output(GetConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
