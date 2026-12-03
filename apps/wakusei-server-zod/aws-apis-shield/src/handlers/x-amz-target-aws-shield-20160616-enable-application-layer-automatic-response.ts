import { os } from '@orpc/server'
import {
  EnableApplicationLayerAutomaticResponseRequestSchema,
  EnableApplicationLayerAutomaticResponseResponseSchema,
} from '../components'

export const postXAmzTargetAWSShield20160616EnableApplicationLayerAutomaticResponse = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.EnableApplicationLayerAutomaticResponse',
    description:
      '<p>Enable the Shield Advanced automatic application layer DDoS mitigation for the protected resource. </p> <note> <p>This feature is available for Amazon CloudFront distributions and Application Load Balancers only.</p> </note> <p>This causes Shield Advanced to create, verify, and apply WAF rules for DDoS attacks that it detects for the resource. Shield Advanced applies the rules in a Shield rule group inside the web ACL that you\'ve associated with the resource. For information about how automatic mitigation works and the requirements for using it, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/ddos-advanced-automatic-app-layer-response.html">Shield Advanced automatic application layer DDoS mitigation</a>.</p> <note> <p>Don\'t use this action to make changes to automatic mitigation settings when it\'s already enabled for a resource. Instead, use <a>UpdateApplicationLayerAutomaticResponse</a>.</p> </note> <p>To use this feature, you must associate a web ACL with the protected resource. The web ACL must be created using the latest version of WAF (v2). You can associate the web ACL through the Shield Advanced console at <a href="https://console.aws.amazon.com/wafv2/shieldv2#/">https://console.aws.amazon.com/wafv2/shieldv2#/</a>. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/getting-started-ddos.html">Getting Started with Shield Advanced</a>. You can also associate the web ACL to the resource through the WAF console or the WAF API, but you must manage Shield Advanced automatic mitigation through Shield Advanced. For information about WAF, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/">WAF Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(EnableApplicationLayerAutomaticResponseRequestSchema)
  .output(EnableApplicationLayerAutomaticResponseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
