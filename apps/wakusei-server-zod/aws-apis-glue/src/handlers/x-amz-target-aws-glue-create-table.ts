import { os } from '@orpc/server'
import { CreateTableRequestSchema, CreateTableResponseSchema } from '../components'

export const postXAmzTargetAWSGlueCreateTable = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.CreateTable',
    description: 'Creates a new table definition in the Data Catalog.',
    successDescription: 'Success',
  })
  .input(CreateTableRequestSchema)
  .output(CreateTableResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
