import { os } from '@orpc/server'
import { UpdateConnectionRequestSchema, UpdateConnectionResponseSchema } from '../components'

export const postXAmzTargetAWSGlueUpdateConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.UpdateConnection',
    description: 'Updates a connection definition in the Data Catalog.',
    successDescription: 'Success',
  })
  .input(UpdateConnectionRequestSchema)
  .output(UpdateConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
