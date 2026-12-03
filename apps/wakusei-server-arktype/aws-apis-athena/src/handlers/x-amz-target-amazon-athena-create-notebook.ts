import { os } from '@orpc/server'
import { CreateNotebookInputSchema, CreateNotebookOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaCreateNotebook = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.CreateNotebook',
    description:
      'Creates an empty <code>ipynb</code> file in the specified Apache Spark enabled workgroup. Throws an error if a file in the workgroup with the same name already exists.',
    successDescription: 'Success',
  })
  .input(CreateNotebookInputSchema)
  .output(CreateNotebookOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
