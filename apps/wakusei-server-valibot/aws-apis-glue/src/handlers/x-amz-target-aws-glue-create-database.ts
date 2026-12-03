import { os } from '@orpc/server'
import { CreateDatabaseRequestSchema, CreateDatabaseResponseSchema } from '../components'

export const postXAmzTargetAWSGlueCreateDatabase = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.CreateDatabase',
    description: 'Creates a new database in a Data Catalog.',
    successDescription: 'Success',
  })
  .input(CreateDatabaseRequestSchema)
  .output(CreateDatabaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
