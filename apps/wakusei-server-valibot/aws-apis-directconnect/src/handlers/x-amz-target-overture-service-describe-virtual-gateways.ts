import { os } from '@orpc/server'
import { VirtualGatewaysSchema } from '../components'

export const postXAmzTargetOvertureServiceDescribeVirtualGateways = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.DescribeVirtualGateways',
    description:
      '<p>Lists the virtual private gateways owned by the Amazon Web Services account.</p> <p>You can create one or more Direct Connect private virtual interfaces linked to a virtual private gateway.</p>',
    successDescription: 'Success',
  })
  .output(VirtualGatewaysSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
