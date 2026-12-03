import { os } from '@orpc/server'
import { AllocatePrivateVirtualInterfaceRequestSchema, VirtualInterfaceSchema } from '../components'

export const postXAmzTargetOvertureServiceAllocatePrivateVirtualInterface = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.AllocatePrivateVirtualInterface',
    description:
      '<p>Provisions a private virtual interface to be owned by the specified Amazon Web Services account.</p> <p>Virtual interfaces created using this action must be confirmed by the owner using <a>ConfirmPrivateVirtualInterface</a>. Until then, the virtual interface is in the <code>Confirming</code> state and is not available to handle traffic.</p>',
    successDescription: 'Success',
  })
  .input(AllocatePrivateVirtualInterfaceRequestSchema)
  .output(VirtualInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
