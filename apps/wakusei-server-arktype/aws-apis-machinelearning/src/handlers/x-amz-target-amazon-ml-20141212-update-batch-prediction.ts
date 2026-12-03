import { os } from '@orpc/server'
import { UpdateBatchPredictionInputSchema, UpdateBatchPredictionOutputSchema } from '../components'

export const postXAmzTargetAmazonML20141212UpdateBatchPrediction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction',
    description:
      '<p>Updates the <code>BatchPredictionName</code> of a <code>BatchPrediction</code>.</p> <p>You can use the <code>GetBatchPrediction</code> operation to view the contents of the updated data element.</p>',
    successDescription: 'Success',
  })
  .input(UpdateBatchPredictionInputSchema)
  .output(UpdateBatchPredictionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
