import { os } from '@orpc/server'
import {
  UpdateNotebookMetadataInputSchema,
  UpdateNotebookMetadataOutputSchema,
} from '../components'

export const postXAmzTargetAmazonAthenaUpdateNotebookMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata',
    description: 'Updates the metadata for a notebook.',
    successDescription: 'Success',
  })
  .input(UpdateNotebookMetadataInputSchema)
  .output(UpdateNotebookMetadataOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
