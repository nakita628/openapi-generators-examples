import { os } from '@orpc/server'
import {
  ConfirmPrivateVirtualInterfaceRequestSchema,
  ConfirmPrivateVirtualInterfaceResponseSchema,
} from '../components'

export const postXAmzTargetOvertureServiceConfirmPrivateVirtualInterface = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.ConfirmPrivateVirtualInterface',
    description:
      '<p>Accepts ownership of a private virtual interface created by another Amazon Web Services account.</p> <p>After the virtual interface owner makes this call, the virtual interface is created and attached to the specified virtual private gateway or Direct Connect gateway, and is made available to handle traffic.</p>',
    successDescription: 'Success',
  })
  .input(ConfirmPrivateVirtualInterfaceRequestSchema)
  .output(ConfirmPrivateVirtualInterfaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
