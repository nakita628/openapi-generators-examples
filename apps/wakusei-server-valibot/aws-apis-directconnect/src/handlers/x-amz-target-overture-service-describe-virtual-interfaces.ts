import { os } from '@orpc/server'
import { DescribeVirtualInterfacesRequestSchema, VirtualInterfacesSchema } from '../components'

export const postXAmzTargetOvertureServiceDescribeVirtualInterfaces = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.DescribeVirtualInterfaces',
    description:
      '<p>Displays all virtual interfaces for an Amazon Web Services account. Virtual interfaces deleted fewer than 15 minutes before you make the request are also returned. If you specify a connection ID, only the virtual interfaces associated with the connection are returned. If you specify a virtual interface ID, then only a single virtual interface is returned.</p> <p>A virtual interface (VLAN) transmits the traffic between the Direct Connect location and the customer network.</p>',
    successDescription: 'Success',
  })
  .input(DescribeVirtualInterfacesRequestSchema)
  .output(VirtualInterfacesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
