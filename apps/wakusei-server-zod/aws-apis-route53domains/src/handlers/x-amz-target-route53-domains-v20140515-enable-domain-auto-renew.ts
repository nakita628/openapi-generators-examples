import { os } from '@orpc/server'
import {
  EnableDomainAutoRenewRequestSchema,
  EnableDomainAutoRenewResponseSchema,
} from '../components'

export const postXAmzTargetRoute53DomainsV20140515EnableDomainAutoRenew = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.EnableDomainAutoRenew',
    description:
      '<p>This operation configures Amazon Route 53 to automatically renew the specified domain before the domain registration expires. The cost of renewing your domain registration is billed to your Amazon Web Services account.</p> <p>The period during which you can renew a domain name varies by TLD. For a list of TLDs and their renewal policies, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains That You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>. Route 53 requires that you renew before the end of the renewal period so we can complete processing before the deadline.</p>',
    successDescription: 'Success',
  })
  .input(EnableDomainAutoRenewRequestSchema)
  .output(EnableDomainAutoRenewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
