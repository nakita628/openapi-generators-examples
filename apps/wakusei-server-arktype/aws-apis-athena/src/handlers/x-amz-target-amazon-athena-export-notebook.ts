import { os } from '@orpc/server'
import { ExportNotebookInputSchema, ExportNotebookOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaExportNotebook = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ExportNotebook',
    description: 'Exports the specified notebook and its metadata.',
    successDescription: 'Success',
  })
  .input(ExportNotebookInputSchema)
  .output(ExportNotebookOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
