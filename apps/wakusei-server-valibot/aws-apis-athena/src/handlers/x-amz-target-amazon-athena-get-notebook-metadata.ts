import { os } from '@orpc/server'
import { GetNotebookMetadataInputSchema, GetNotebookMetadataOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaGetNotebookMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.GetNotebookMetadata',
    description: 'Retrieves notebook metadata for the specified notebook ID.',
    successDescription: 'Success',
  })
  .input(GetNotebookMetadataInputSchema)
  .output(GetNotebookMetadataOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
