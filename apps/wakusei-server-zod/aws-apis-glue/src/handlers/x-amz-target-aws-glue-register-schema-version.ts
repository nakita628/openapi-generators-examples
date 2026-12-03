import { os } from '@orpc/server'
import {
  RegisterSchemaVersionInputSchema,
  RegisterSchemaVersionResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueRegisterSchemaVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.RegisterSchemaVersion',
    description:
      '<p>Adds a new version to the existing schema. Returns an error if new version of schema does not meet the compatibility requirements of the schema set. This API will not create a new schema set and will return a 404 error if the schema set is not already present in the Schema Registry.</p> <p>If this is the first schema definition to be registered in the Schema Registry, this API will store the schema version and return immediately. Otherwise, this call has the potential to run longer than other operations due to compatibility modes. You can call the <code>GetSchemaVersion</code> API with the <code>SchemaVersionId</code> to check compatibility modes.</p> <p>If the same schema definition is already stored in Schema Registry as a version, the schema ID of the existing schema is returned to the caller.</p>',
    successDescription: 'Success',
  })
  .input(RegisterSchemaVersionInputSchema)
  .output(RegisterSchemaVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
