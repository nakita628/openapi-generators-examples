import { os } from '@orpc/server'
import { UpdateDomainContactRequestSchema, UpdateDomainContactResponseSchema } from '../components'

export const postXAmzTargetRoute53DomainsV20140515UpdateDomainContact = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.UpdateDomainContact',
    description:
      '<p>This operation updates the contact information for a particular domain. You must specify information for at least one contact: registrant, administrator, or technical.</p> <p>If the update is successful, this method returns an operation ID that you can use to track the progress and completion of the operation. If the request is not completed successfully, the domain registrant will be notified by email.</p>',
    successDescription: 'Success',
  })
  .input(UpdateDomainContactRequestSchema)
  .output(UpdateDomainContactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
