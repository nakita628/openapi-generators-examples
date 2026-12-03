import { os } from '@orpc/server'
import { PredictInputSchema, PredictOutputSchema } from '../components'

export const postXAmzTargetAmazonML20141212Predict = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonML_20141212.Predict',
    description:
      '<p>Generates a prediction for the observation using the specified <code>ML Model</code>.</p> <p> <b>Note:</b> Not all response parameters will be populated. Whether a response parameter is populated depends on the type of model requested.</p>',
    successDescription: 'Success',
  })
  .input(PredictInputSchema)
  .output(PredictOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
