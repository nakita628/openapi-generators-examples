import { os } from '@orpc/server'
import {
  GetSchemaVersionsDiffInputSchema,
  GetSchemaVersionsDiffResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueGetSchemaVersionsDiff = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetSchemaVersionsDiff',
    description:
      '<p>Fetches the schema version difference in the specified difference type between two stored schema versions in the Schema Registry.</p> <p>This API allows you to compare two schema versions between two schema definitions under the same schema.</p>',
    successDescription: 'Success',
  })
  .input(GetSchemaVersionsDiffInputSchema)
  .output(GetSchemaVersionsDiffResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
