import { os } from '@orpc/server'
import { DeletePredictorRequestSchema } from '../components'

export const postXAmzTargetAmazonForecastDeletePredictor = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.DeletePredictor',
    description:
      'Deletes a predictor created using the <a>DescribePredictor</a> or <a>CreatePredictor</a> operations. You can delete only predictor that have a status of <code>ACTIVE</code> or <code>CREATE_FAILED</code>. To get the status, use the <a>DescribePredictor</a> operation.',
    successDescription: 'Success',
  })
  .input(DeletePredictorRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
