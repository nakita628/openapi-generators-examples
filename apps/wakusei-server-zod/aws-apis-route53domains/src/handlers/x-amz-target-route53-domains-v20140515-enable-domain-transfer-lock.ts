import { os } from '@orpc/server'
import {
  EnableDomainTransferLockRequestSchema,
  EnableDomainTransferLockResponseSchema,
} from '../components'

export const postXAmzTargetRoute53DomainsV20140515EnableDomainTransferLock = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.EnableDomainTransferLock',
    description:
      'This operation sets the transfer lock on the domain (specifically the <code>clientTransferProhibited</code> status) to prevent domain transfers. Successful submission returns an operation ID that you can use to track the progress and completion of the action. If the request is not completed successfully, the domain registrant will be notified by email.',
    successDescription: 'Success',
  })
  .input(EnableDomainTransferLockRequestSchema)
  .output(EnableDomainTransferLockResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
