import { os } from '@orpc/server'
import {
  DisableDomainTransferLockRequestSchema,
  DisableDomainTransferLockResponseSchema,
} from '../components'

export const postXAmzTargetRoute53DomainsV20140515DisableDomainTransferLock = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.DisableDomainTransferLock',
    description:
      'This operation removes the transfer lock on the domain (specifically the <code>clientTransferProhibited</code> status) to allow domain transfers. We recommend you refrain from performing this action unless you intend to transfer the domain to a different registrar. Successful submission returns an operation ID that you can use to track the progress and completion of the action. If the request is not completed successfully, the domain registrant will be notified by email.',
    successDescription: 'Success',
  })
  .input(DisableDomainTransferLockRequestSchema)
  .output(DisableDomainTransferLockResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
