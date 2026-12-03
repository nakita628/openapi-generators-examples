import { os } from '@orpc/server'
import { GetDomainDetailRequestSchema, GetDomainDetailResponseSchema } from '../components'

export const postXAmzTargetRoute53DomainsV20140515GetDomainDetail = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.GetDomainDetail',
    description:
      'This operation returns detailed information about a specified domain that is associated with the current Amazon Web Services account. Contact information for the domain is also returned as part of the output.',
    successDescription: 'Success',
  })
  .input(GetDomainDetailRequestSchema)
  .output(GetDomainDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
