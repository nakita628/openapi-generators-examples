import { os } from '@orpc/server'
import {
  CheckDomainAvailabilityRequestSchema,
  CheckDomainAvailabilityResponseSchema,
} from '../components'

export const postXAmzTargetRoute53DomainsV20140515CheckDomainAvailability = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.CheckDomainAvailability',
    description:
      'This operation checks the availability of one domain name. Note that if the availability status of a domain is pending, you must submit another request to determine the availability of the domain name.',
    successDescription: 'Success',
  })
  .input(CheckDomainAvailabilityRequestSchema)
  .output(CheckDomainAvailabilityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
