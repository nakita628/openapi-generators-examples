import { os } from '@orpc/server'
import {
  DisassociateHealthCheckRequestSchema,
  DisassociateHealthCheckResponseSchema,
} from '../components'

export const postXAmzTargetAWSShield20160616DisassociateHealthCheck = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.DisassociateHealthCheck',
    description:
      '<p>Removes health-based detection from the Shield Advanced protection for a resource. Shield Advanced health-based detection uses the health of your Amazon Web Services resource to improve responsiveness and accuracy in attack detection and response. </p> <p>You define the health check in Route 53 and then associate or disassociate it with your Shield Advanced protection. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/ddos-overview.html#ddos-advanced-health-check-option">Shield Advanced Health-Based Detection</a> in the <i>WAF Developer Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(DisassociateHealthCheckRequestSchema)
  .output(DisassociateHealthCheckResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
