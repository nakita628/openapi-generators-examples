import { os } from '@orpc/server'
import {
  GenerateMobileSdkReleaseUrlRequestSchema,
  GenerateMobileSdkReleaseUrlResponseSchema,
} from '../components'

export const postXAmzTargetAWSWAF20190729GenerateMobileSdkReleaseUrl = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl',
    description:
      '<p>Generates a presigned download URL for the specified release of the mobile SDK.</p> <p>The mobile SDK is not generally available. Customers who have access to the mobile SDK can use it to establish and manage WAF tokens for use in HTTP(S) requests from a mobile device to WAF. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(GenerateMobileSdkReleaseUrlRequestSchema)
  .output(GenerateMobileSdkReleaseUrlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
