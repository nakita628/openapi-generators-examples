import { os } from '@orpc/server'
import { GetBatchPredictionInputSchema, GetBatchPredictionOutputSchema } from '../components'

export const postXAmzTargetAmazonML20141212GetBatchPrediction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonML_20141212.GetBatchPrediction',
    description:
      'Returns a <code>BatchPrediction</code> that includes detailed metadata, status, and data file information for a <code>Batch Prediction</code> request.',
    successDescription: 'Success',
  })
  .input(GetBatchPredictionInputSchema)
  .output(GetBatchPredictionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
