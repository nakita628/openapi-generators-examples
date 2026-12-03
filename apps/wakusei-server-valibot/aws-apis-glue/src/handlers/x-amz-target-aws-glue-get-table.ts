import { os } from '@orpc/server'
import { GetTableRequestSchema, GetTableResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetTable = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetTable',
    description:
      'Retrieves the <code>Table</code> definition in a Data Catalog for a specified table.',
    successDescription: 'Success',
  })
  .input(GetTableRequestSchema)
  .output(GetTableResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
