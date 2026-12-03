import { os } from '@orpc/server'
import {
  AssociateDelegationSignerToDomainRequestSchema,
  AssociateDelegationSignerToDomainResponseSchema,
} from '../components'

export const postXAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomain = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.AssociateDelegationSignerToDomain',
    description:
      '<p> Creates a delegation signer (DS) record in the registry zone for this domain name.</p> <p>Note that creating DS record at the registry impacts DNSSEC validation of your DNS records. This action may render your domain name unavailable on the internet if the steps are completed in the wrong order, or with incorrect timing. For more information about DNSSEC signing, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-configuring-dnssec.html">Configuring DNSSEC signing</a> in the <i>Route 53 developer guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(AssociateDelegationSignerToDomainRequestSchema)
  .output(AssociateDelegationSignerToDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
