import { os } from '@orpc/server'
import { UpdateDatabaseRequestSchema, UpdateDatabaseResponseSchema } from '../components'

export const postXAmzTargetAWSGlueUpdateDatabase = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.UpdateDatabase',
    description: 'Updates an existing database definition in a Data Catalog.',
    successDescription: 'Success',
  })
  .input(UpdateDatabaseRequestSchema)
  .output(UpdateDatabaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
