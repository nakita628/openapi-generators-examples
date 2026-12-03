import { os } from '@orpc/server'
import {
  DisableApplicationLayerAutomaticResponseRequestSchema,
  DisableApplicationLayerAutomaticResponseResponseSchema,
} from '../components'

export const postXAmzTargetAWSShield20160616DisableApplicationLayerAutomaticResponse = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.DisableApplicationLayerAutomaticResponse',
    description:
      'Disable the Shield Advanced automatic application layer DDoS mitigation feature for the protected resource. This stops Shield Advanced from creating, verifying, and applying WAF rules for attacks that it detects for the resource. ',
    successDescription: 'Success',
  })
  .input(DisableApplicationLayerAutomaticResponseRequestSchema)
  .output(DisableApplicationLayerAutomaticResponseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
