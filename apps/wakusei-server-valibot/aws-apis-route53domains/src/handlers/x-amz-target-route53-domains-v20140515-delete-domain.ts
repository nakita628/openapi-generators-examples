import { os } from '@orpc/server'
import { DeleteDomainRequestSchema, DeleteDomainResponseSchema } from '../components'

export const postXAmzTargetRoute53DomainsV20140515DeleteDomain = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.DeleteDomain',
    description:
      '<p>This operation deletes the specified domain. This action is permanent. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/domain-delete.html">Deleting a domain name registration</a>.</p> <p>To transfer the domain registration to another registrar, use the transfer process that’s provided by the registrar to which you want to transfer the registration. Otherwise, the following apply:</p> <ol> <li> <p>You can’t get a refund for the cost of a deleted domain registration.</p> </li> <li> <p>The registry for the top-level domain might hold the domain name for a brief time before releasing it for other users to register (varies by registry). </p> </li> <li> <p>When the registration has been deleted, we\'ll send you a confirmation to the registrant contact. The email will come from <code>noreply@domainnameverification.net</code> or <code>noreply@registrar.amazon.com</code>.</p> </li> </ol>',
    successDescription: 'Success',
  })
  .input(DeleteDomainRequestSchema)
  .output(DeleteDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
