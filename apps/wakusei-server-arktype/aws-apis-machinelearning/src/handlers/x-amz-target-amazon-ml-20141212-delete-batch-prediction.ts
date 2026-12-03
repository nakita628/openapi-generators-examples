import { os } from '@orpc/server'
import { DeleteBatchPredictionInputSchema, DeleteBatchPredictionOutputSchema } from '../components'

export const postXAmzTargetAmazonML20141212DeleteBatchPrediction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonML_20141212.DeleteBatchPrediction',
    description:
      '<p>Assigns the DELETED status to a <code>BatchPrediction</code>, rendering it unusable.</p> <p>After using the <code>DeleteBatchPrediction</code> operation, you can use the <a>GetBatchPrediction</a> operation to verify that the status of the <code>BatchPrediction</code> changed to DELETED.</p> <p> <b>Caution:</b> The result of the <code>DeleteBatchPrediction</code> operation is irreversible.</p>',
    successDescription: 'Success',
  })
  .input(DeleteBatchPredictionInputSchema)
  .output(DeleteBatchPredictionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
