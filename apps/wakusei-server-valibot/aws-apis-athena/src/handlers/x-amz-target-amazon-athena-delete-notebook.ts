import { os } from '@orpc/server'
import { DeleteNotebookInputSchema, DeleteNotebookOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaDeleteNotebook = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.DeleteNotebook',
    description: 'Deletes the specified notebook.',
    successDescription: 'Success',
  })
  .input(DeleteNotebookInputSchema)
  .output(DeleteNotebookOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
