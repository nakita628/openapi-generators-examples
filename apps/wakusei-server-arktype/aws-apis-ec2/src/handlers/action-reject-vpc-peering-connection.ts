import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionRejectVpcPeeringConnection = os
  .route({
    method: 'GET',
    path: '/#Action=RejectVpcPeeringConnection',
    description:
      'Rejects a VPC peering connection request. The VPC peering connection must be in the <code>pending-acceptance</code> state. Use the <a>DescribeVpcPeeringConnections</a> request to view your outstanding VPC peering connection requests. To delete an active VPC peering connection, or to delete a VPC peering connection request that you initiated, use <a>DeleteVpcPeeringConnection</a>.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      VpcPeeringConnectionId: type('string'),
      Action: type("'RejectVpcPeeringConnection'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'RejectVpcPeeringConnection'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
