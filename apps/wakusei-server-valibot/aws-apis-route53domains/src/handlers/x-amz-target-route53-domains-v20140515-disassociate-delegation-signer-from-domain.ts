import { os } from '@orpc/server'
import {
  DisassociateDelegationSignerFromDomainRequestSchema,
  DisassociateDelegationSignerFromDomainResponseSchema,
} from '../components'

export const postXAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomain = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.DisassociateDelegationSignerFromDomain',
    description:
      'Deletes a delegation signer (DS) record in the registry zone for this domain name.',
    successDescription: 'Success',
  })
  .input(DisassociateDelegationSignerFromDomainRequestSchema)
  .output(DisassociateDelegationSignerFromDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
