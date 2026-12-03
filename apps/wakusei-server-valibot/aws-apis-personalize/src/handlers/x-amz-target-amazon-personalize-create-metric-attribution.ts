import { os } from '@orpc/server'
import {
  CreateMetricAttributionRequestSchema,
  CreateMetricAttributionResponseSchema,
} from '../components'

export const postXAmzTargetAmazonPersonalizeCreateMetricAttribution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.CreateMetricAttribution',
    description:
      'Creates a metric attribution. A metric attribution creates reports on the data that you import into Amazon Personalize. Depending on how you imported the data, you can view reports in Amazon CloudWatch or Amazon S3. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>.',
    successDescription: 'Success',
  })
  .input(CreateMetricAttributionRequestSchema)
  .output(CreateMetricAttributionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
