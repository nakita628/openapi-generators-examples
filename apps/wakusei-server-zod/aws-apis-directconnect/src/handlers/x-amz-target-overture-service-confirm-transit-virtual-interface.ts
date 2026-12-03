import { os } from '@orpc/server'
import {
  ConfirmTransitVirtualInterfaceRequestSchema,
  ConfirmTransitVirtualInterfaceResponseSchema,
} from '../components'

export const postXAmzTargetOvertureServiceConfirmTransitVirtualInterface = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.ConfirmTransitVirtualInterface',
    description:
      '<p>Accepts ownership of a transit virtual interface created by another Amazon Web Services account.</p> <p> After the owner of the transit virtual interface makes this call, the specified transit virtual interface is created and made available to handle traffic.</p>',
    successDescription: 'Success',
  })
  .input(ConfirmTransitVirtualInterfaceRequestSchema)
  .output(ConfirmTransitVirtualInterfaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
