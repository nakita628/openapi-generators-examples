import { os } from '@orpc/server'
import {
  PutSchemaVersionMetadataInputSchema,
  PutSchemaVersionMetadataResponseSchema,
} from '../components'

export const postXAmzTargetAWSGluePutSchemaVersionMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.PutSchemaVersionMetadata',
    description:
      'Puts the metadata key value pair for a specified schema version ID. A maximum of 10 key value pairs will be allowed per schema version. They can be added over one or more calls.',
    successDescription: 'Success',
  })
  .input(PutSchemaVersionMetadataInputSchema)
  .output(PutSchemaVersionMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
