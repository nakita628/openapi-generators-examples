import { os } from '@orpc/server'
import { ListNotebookMetadataInputSchema, ListNotebookMetadataOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaListNotebookMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListNotebookMetadata',
    description: 'Displays the notebook files for the specified workgroup in paginated format.',
    successDescription: 'Success',
  })
  .input(ListNotebookMetadataInputSchema)
  .output(ListNotebookMetadataOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
