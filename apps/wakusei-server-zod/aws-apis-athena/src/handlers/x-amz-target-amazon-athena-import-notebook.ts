import { os } from '@orpc/server'
import { ImportNotebookInputSchema, ImportNotebookOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaImportNotebook = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ImportNotebook',
    description:
      'Imports a single <code>ipynb</code> file to a Spark enabled workgroup. The maximum file size that can be imported is 10 megabytes. If an <code>ipynb</code> file with the same name already exists in the workgroup, throws an error.',
    successDescription: 'Success',
  })
  .input(ImportNotebookInputSchema)
  .output(ImportNotebookOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
