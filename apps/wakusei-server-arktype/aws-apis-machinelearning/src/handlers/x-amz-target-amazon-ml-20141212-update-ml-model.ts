import { os } from '@orpc/server'
import { UpdateMLModelInputSchema, UpdateMLModelOutputSchema } from '../components'

export const postXAmzTargetAmazonML20141212UpdateMLModel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonML_20141212.UpdateMLModel',
    description:
      '<p>Updates the <code>MLModelName</code> and the <code>ScoreThreshold</code> of an <code>MLModel</code>.</p> <p>You can use the <code>GetMLModel</code> operation to view the contents of the updated data element.</p>',
    successDescription: 'Success',
  })
  .input(UpdateMLModelInputSchema)
  .output(UpdateMLModelOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
