import { os } from '@orpc/server'
import {
  RemoveSchemaVersionMetadataInputSchema,
  RemoveSchemaVersionMetadataResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueRemoveSchemaVersionMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.RemoveSchemaVersionMetadata',
    description:
      'Removes a key value pair from the schema version metadata for the specified schema version ID.',
    successDescription: 'Success',
  })
  .input(RemoveSchemaVersionMetadataInputSchema)
  .output(RemoveSchemaVersionMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
