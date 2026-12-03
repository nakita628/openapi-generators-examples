import { os } from '@orpc/server'
import {
  CheckDomainTransferabilityRequestSchema,
  CheckDomainTransferabilityResponseSchema,
} from '../components'

export const postXAmzTargetRoute53DomainsV20140515CheckDomainTransferability = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.CheckDomainTransferability',
    description: 'Checks whether a domain name can be transferred to Amazon Route 53. ',
    successDescription: 'Success',
  })
  .input(CheckDomainTransferabilityRequestSchema)
  .output(CheckDomainTransferabilityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
