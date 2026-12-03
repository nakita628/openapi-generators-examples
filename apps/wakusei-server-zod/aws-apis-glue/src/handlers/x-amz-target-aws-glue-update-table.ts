import { os } from '@orpc/server'
import { UpdateTableRequestSchema, UpdateTableResponseSchema } from '../components'

export const postXAmzTargetAWSGlueUpdateTable = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.UpdateTable',
    description: 'Updates a metadata table in the Data Catalog.',
    successDescription: 'Success',
  })
  .input(UpdateTableRequestSchema)
  .output(UpdateTableResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
