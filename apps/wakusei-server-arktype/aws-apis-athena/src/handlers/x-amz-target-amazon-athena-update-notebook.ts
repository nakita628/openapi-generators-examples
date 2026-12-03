import { os } from '@orpc/server'
import { UpdateNotebookInputSchema, UpdateNotebookOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaUpdateNotebook = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.UpdateNotebook',
    description: 'Updates the contents of a Spark notebook.',
    successDescription: 'Success',
  })
  .input(UpdateNotebookInputSchema)
  .output(UpdateNotebookOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
