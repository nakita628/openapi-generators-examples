import { os } from '@orpc/server'
import { GetSchemaVersionInputSchema, GetSchemaVersionResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetSchemaVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetSchemaVersion',
    description:
      'Get the specified schema by its unique ID assigned when a version of the schema is created or registered. Schema versions in Deleted status will not be included in the results.',
    successDescription: 'Success',
  })
  .input(GetSchemaVersionInputSchema)
  .output(GetSchemaVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
