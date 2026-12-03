import { os } from '@orpc/server'
import { RenewDomainRequestSchema, RenewDomainResponseSchema } from '../components'

export const postXAmzTargetRoute53DomainsV20140515RenewDomain = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.RenewDomain',
    description:
      '<p>This operation renews a domain for the specified number of years. The cost of renewing your domain is billed to your Amazon Web Services account.</p> <p>We recommend that you renew your domain several weeks before the expiration date. Some TLD registries delete domains before the expiration date if you haven\'t renewed far enough in advance. For more information about renewing domain registration, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/domain-renew.html">Renewing Registration for a Domain</a> in the <i>Amazon Route 53 Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(RenewDomainRequestSchema)
  .output(RenewDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
