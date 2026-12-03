import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionRejectVpcPeeringConnection = os
  .route({
    method: 'GET',
    path: '/#Action=RejectVpcPeeringConnection',
    description:
      'Rejects a VPC peering connection request. The VPC peering connection must be in the <code>pending-acceptance</code> state. Use the <a>DescribeVpcPeeringConnections</a> request to view your outstanding VPC peering connection requests. To delete an active VPC peering connection, or to delete a VPC peering connection request that you initiated, use <a>DeleteVpcPeeringConnection</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      VpcPeeringConnectionId: z.string(),
      Action: z.literal('RejectVpcPeeringConnection'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRejectVpcPeeringConnection = os
  .route({
    method: 'POST',
    path: '/#Action=RejectVpcPeeringConnection',
    description:
      'Rejects a VPC peering connection request. The VPC peering connection must be in the <code>pending-acceptance</code> state. Use the <a>DescribeVpcPeeringConnections</a> request to view your outstanding VPC peering connection requests. To delete an active VPC peering connection, or to delete a VPC peering connection request that you initiated, use <a>DeleteVpcPeeringConnection</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('RejectVpcPeeringConnection'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
