import { os } from '@orpc/server'
import {
  DescribeDirectConnectGatewayAssociationsRequestSchema,
  DescribeDirectConnectGatewayAssociationsResultSchema,
} from '../components'

export const postXAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociations',
    description:
      '<p>Lists the associations between your Direct Connect gateways and virtual private gateways and transit gateways. You must specify one of the following:</p> <ul> <li> <p>A Direct Connect gateway</p> <p>The response contains all virtual private gateways and transit gateways associated with the Direct Connect gateway.</p> </li> <li> <p>A virtual private gateway</p> <p>The response contains the Direct Connect gateway.</p> </li> <li> <p>A transit gateway</p> <p>The response contains the Direct Connect gateway.</p> </li> <li> <p>A Direct Connect gateway and a virtual private gateway</p> <p>The response contains the association between the Direct Connect gateway and virtual private gateway.</p> </li> <li> <p>A Direct Connect gateway and a transit gateway</p> <p>The response contains the association between the Direct Connect gateway and transit gateway.</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(DescribeDirectConnectGatewayAssociationsRequestSchema)
  .output(DescribeDirectConnectGatewayAssociationsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
