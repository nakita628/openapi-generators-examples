import { os } from '@orpc/server'
import {
  UpdateVirtualInterfaceAttributesRequestSchema,
  VirtualInterfaceSchema,
} from '../components'

export const postXAmzTargetOvertureServiceUpdateVirtualInterfaceAttributes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.UpdateVirtualInterfaceAttributes',
    description:
      "<p>Updates the specified attributes of the specified virtual private interface.</p> <p>Setting the MTU of a virtual interface to 9001 (jumbo frames) can cause an update to the underlying physical connection if it wasn't updated to support jumbo frames. Updating the connection disrupts network connectivity for all virtual interfaces associated with the connection for up to 30 seconds. To check whether your connection supports jumbo frames, call <a>DescribeConnections</a>. To check whether your virtual q interface supports jumbo frames, call <a>DescribeVirtualInterfaces</a>.</p>",
    successDescription: 'Success',
  })
  .input(UpdateVirtualInterfaceAttributesRequestSchema)
  .output(VirtualInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
