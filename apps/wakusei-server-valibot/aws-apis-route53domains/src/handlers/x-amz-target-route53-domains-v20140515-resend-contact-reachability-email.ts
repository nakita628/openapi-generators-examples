import { os } from '@orpc/server'
import {
  ResendContactReachabilityEmailRequestSchema,
  ResendContactReachabilityEmailResponseSchema,
} from '../components'

export const postXAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmail = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.ResendContactReachabilityEmail',
    description:
      'For operations that require confirmation that the email address for the registrant contact is valid, such as registering a new domain, this operation resends the confirmation email to the current email address for the registrant contact.',
    successDescription: 'Success',
  })
  .input(ResendContactReachabilityEmailRequestSchema)
  .output(ResendContactReachabilityEmailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
