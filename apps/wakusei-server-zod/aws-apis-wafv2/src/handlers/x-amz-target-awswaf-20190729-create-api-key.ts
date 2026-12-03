import { os } from '@orpc/server'
import { CreateAPIKeyRequestSchema, CreateAPIKeyResponseSchema } from '../components'

export const postXAmzTargetAWSWAF20190729CreateAPIKey = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.CreateAPIKey',
    description:
      '<p>Creates an API key for use in the integration of the CAPTCHA API in your JavaScript client applications. The integration lets you customize the placement and characteristics of the CAPTCHA puzzle for your end users. For more information about the CAPTCHA JavaScript integration, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html">WAF client application integration</a> in the <i>WAF Developer Guide</i>.</p> <p>The CAPTCHA API requires a key that authorizes CAPTCHA use from the client application domain. You can use a single key for up to 5 domains. After you generate a key, you can copy it for use in your JavaScript integration. </p>',
    successDescription: 'Success',
  })
  .input(CreateAPIKeyRequestSchema)
  .output(CreateAPIKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
