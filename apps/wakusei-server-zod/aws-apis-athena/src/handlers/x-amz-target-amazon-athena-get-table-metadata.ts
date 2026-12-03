import { os } from '@orpc/server'
import { GetTableMetadataInputSchema, GetTableMetadataOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaGetTableMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.GetTableMetadata',
    description: 'Returns table metadata for the specified catalog, database, and table.',
    successDescription: 'Success',
  })
  .input(GetTableMetadataInputSchema)
  .output(GetTableMetadataOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
