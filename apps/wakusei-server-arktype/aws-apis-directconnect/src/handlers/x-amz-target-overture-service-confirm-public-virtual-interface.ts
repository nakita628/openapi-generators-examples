import { os } from '@orpc/server'
import {
  ConfirmPublicVirtualInterfaceRequestSchema,
  ConfirmPublicVirtualInterfaceResponseSchema,
} from '../components'

export const postXAmzTargetOvertureServiceConfirmPublicVirtualInterface = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.ConfirmPublicVirtualInterface',
    description:
      '<p>Accepts ownership of a public virtual interface created by another Amazon Web Services account.</p> <p>After the virtual interface owner makes this call, the specified virtual interface is created and made available to handle traffic.</p>',
    successDescription: 'Success',
  })
  .input(ConfirmPublicVirtualInterfaceRequestSchema)
  .output(ConfirmPublicVirtualInterfaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
