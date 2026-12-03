import { os } from '@orpc/server'
import {
  QuerySchemaVersionMetadataInputSchema,
  QuerySchemaVersionMetadataResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueQuerySchemaVersionMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.QuerySchemaVersionMetadata',
    description: 'Queries for the schema version metadata information. ',
    successDescription: 'Success',
  })
  .input(QuerySchemaVersionMetadataInputSchema)
  .output(QuerySchemaVersionMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
