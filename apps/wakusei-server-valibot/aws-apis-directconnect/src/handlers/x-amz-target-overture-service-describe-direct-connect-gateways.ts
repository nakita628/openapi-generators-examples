import { os } from '@orpc/server'
import {
  DescribeDirectConnectGatewaysRequestSchema,
  DescribeDirectConnectGatewaysResultSchema,
} from '../components'

export const postXAmzTargetOvertureServiceDescribeDirectConnectGateways = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.DescribeDirectConnectGateways',
    description:
      'Lists all your Direct Connect gateways or only the specified Direct Connect gateway. Deleted Direct Connect gateways are not returned.',
    successDescription: 'Success',
  })
  .input(DescribeDirectConnectGatewaysRequestSchema)
  .output(DescribeDirectConnectGatewaysResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
