import { os } from '@orpc/server'
import { AllocatePublicVirtualInterfaceRequestSchema, VirtualInterfaceSchema } from '../components'

export const postXAmzTargetOvertureServiceAllocatePublicVirtualInterface = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.AllocatePublicVirtualInterface',
    description:
      '<p>Provisions a public virtual interface to be owned by the specified Amazon Web Services account.</p> <p>The owner of a connection calls this function to provision a public virtual interface to be owned by the specified Amazon Web Services account.</p> <p>Virtual interfaces created using this function must be confirmed by the owner using <a>ConfirmPublicVirtualInterface</a>. Until this step has been completed, the virtual interface is in the <code>confirming</code> state and is not available to handle traffic.</p> <p>When creating an IPv6 public virtual interface, omit the Amazon address and customer address. IPv6 addresses are automatically assigned from the Amazon pool of IPv6 addresses; you cannot specify custom IPv6 addresses.</p>',
    successDescription: 'Success',
  })
  .input(AllocatePublicVirtualInterfaceRequestSchema)
  .output(VirtualInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
