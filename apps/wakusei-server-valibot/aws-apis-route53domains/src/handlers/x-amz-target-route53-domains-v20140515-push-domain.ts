import { os } from '@orpc/server'
import { PushDomainRequestSchema } from '../components'

export const postXAmzTargetRoute53DomainsV20140515PushDomain = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.PushDomain',
    description:
      '<p> Moves a domain from Amazon Web Services to another registrar. </p> <p>Supported actions:</p> <ul> <li> <p>Changes the IPS tags of a .uk domain, and pushes it to transit. Transit means that the domain is ready to be transferred to another registrar.</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(PushDomainRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
