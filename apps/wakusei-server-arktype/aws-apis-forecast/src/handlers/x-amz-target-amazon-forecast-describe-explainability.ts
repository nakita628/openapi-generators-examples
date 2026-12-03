import { os } from '@orpc/server'
import {
  DescribeExplainabilityRequestSchema,
  DescribeExplainabilityResponseSchema,
} from '../components'

export const postXAmzTargetAmazonForecastDescribeExplainability = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonForecast.DescribeExplainability',
    description:
      'Describes an Explainability resource created using the <a>CreateExplainability</a> operation.',
    successDescription: 'Success',
  })
  .input(DescribeExplainabilityRequestSchema)
  .output(DescribeExplainabilityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
