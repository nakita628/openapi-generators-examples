import { os } from '@orpc/server'
import {
  DescribeAutoPredictorRequestSchema,
  DescribeAutoPredictorResponseSchema,
} from '../components'

export const postXAmzTargetAmazonForecastDescribeAutoPredictor = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.DescribeAutoPredictor',
    description: 'Describes a predictor created using the CreateAutoPredictor operation.',
    successDescription: 'Success',
  })
  .input(DescribeAutoPredictorRequestSchema)
  .output(DescribeAutoPredictorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
