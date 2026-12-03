import { os } from '@orpc/server'
import {
  UpdateDomainNameserversRequestSchema,
  UpdateDomainNameserversResponseSchema,
} from '../components'

export const postXAmzTargetRoute53DomainsV20140515UpdateDomainNameservers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.UpdateDomainNameservers',
    description:
      '<p>This operation replaces the current set of name servers for the domain with the specified set of name servers. If you use Amazon Route 53 as your DNS service, specify the four name servers in the delegation set for the hosted zone for the domain.</p> <p>If successful, this operation returns an operation ID that you can use to track the progress and completion of the action. If the request is not completed successfully, the domain registrant will be notified by email.</p>',
    successDescription: 'Success',
  })
  .input(UpdateDomainNameserversRequestSchema)
  .output(UpdateDomainNameserversResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
