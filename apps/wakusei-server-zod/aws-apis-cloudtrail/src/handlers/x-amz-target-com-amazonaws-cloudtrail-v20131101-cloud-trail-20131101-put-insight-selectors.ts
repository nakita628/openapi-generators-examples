import { os } from '@orpc/server'
import { PutInsightSelectorsRequestSchema, PutInsightSelectorsResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101PutInsightSelectors = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.PutInsightSelectors',
    description:
      'Lets you enable Insights event logging by specifying the Insights selectors that you want to enable on an existing trail. You also use <code>PutInsightSelectors</code> to turn off Insights event logging, by passing an empty list of insight types. The valid Insights event types in this release are <code>ApiErrorRateInsight</code> and <code>ApiCallRateInsight</code>.',
    successDescription: 'Success',
  })
  .input(PutInsightSelectorsRequestSchema)
  .output(PutInsightSelectorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
