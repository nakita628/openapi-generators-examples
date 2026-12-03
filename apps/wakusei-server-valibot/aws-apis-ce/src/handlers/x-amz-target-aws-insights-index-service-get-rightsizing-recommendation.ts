import { os } from '@orpc/server'
import {
  GetRightsizingRecommendationRequestSchema,
  GetRightsizingRecommendationResponseSchema,
} from '../components'

export const postXAmzTargetAWSInsightsIndexServiceGetRightsizingRecommendation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation',
    description:
      '<p>Creates recommendations that help you save cost by identifying idle and underutilized Amazon EC2 instances.</p> <p>Recommendations are generated to either downsize or terminate instances, along with providing savings detail and metrics. For more information about calculation and function, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/ce-rightsizing.html">Optimizing Your Cost with Rightsizing Recommendations</a> in the <i>Billing and Cost Management User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(GetRightsizingRecommendationRequestSchema)
  .output(GetRightsizingRecommendationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
