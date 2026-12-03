import { os } from '@orpc/server'
import {
  DeleteVirtualInterfaceRequestSchema,
  DeleteVirtualInterfaceResponseSchema,
} from '../components'

export const postXAmzTargetOvertureServiceDeleteVirtualInterface = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.DeleteVirtualInterface',
    description: 'Deletes a virtual interface.',
    successDescription: 'Success',
  })
  .input(DeleteVirtualInterfaceRequestSchema)
  .output(DeleteVirtualInterfaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
