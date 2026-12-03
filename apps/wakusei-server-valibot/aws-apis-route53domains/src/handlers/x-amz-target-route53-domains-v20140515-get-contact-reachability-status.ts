import { os } from '@orpc/server'
import {
  GetContactReachabilityStatusRequestSchema,
  GetContactReachabilityStatusResponseSchema,
} from '../components'

export const postXAmzTargetRoute53DomainsV20140515GetContactReachabilityStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.GetContactReachabilityStatus',
    description:
      '<p>For operations that require confirmation that the email address for the registrant contact is valid, such as registering a new domain, this operation returns information about whether the registrant contact has responded.</p> <p>If you want us to resend the email, use the <code>ResendContactReachabilityEmail</code> operation.</p>',
    successDescription: 'Success',
  })
  .input(GetContactReachabilityStatusRequestSchema)
  .output(GetContactReachabilityStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
